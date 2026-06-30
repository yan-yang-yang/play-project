import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "../../common/prisma/prisma.service";
import { PasswordService } from "./password.service";
import { TokenService } from "./token.service";
import type { AdminSessionUser, ClientRequestMeta } from "./auth.types";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService,
    private readonly tokenService: TokenService
  ) {}

  async login(username: string, password: string, meta: ClientRequestMeta) {
    const adminUser = await this.prisma.adminUser.findFirst({
      where: {
        OR: [{ username }, { email: username }]
      }
    });

    if (!adminUser) {
      await this.writeSecurityLog({
        email: username,
        action: "admin.auth.login",
        success: false,
        reason: "账号不存在",
        meta
      });
      throw new UnauthorizedException("账号或密码错误");
    }

    if (adminUser.status !== "active") {
      await this.writeSecurityLog({
        adminUserId: adminUser.id,
        email: adminUser.email,
        action: "admin.auth.login",
        success: false,
        reason: "账号已禁用",
        meta
      });
      throw new UnauthorizedException("账号已禁用");
    }

    if (adminUser.lockedUntil && adminUser.lockedUntil > new Date()) {
      throw new UnauthorizedException("账号已临时锁定，请稍后再试");
    }

    const passwordMatched = this.passwordService.verify(password, adminUser.passwordHash);

    if (!passwordMatched) {
      const failedLoginCount = adminUser.failedLoginCount + 1;
      await this.prisma.adminUser.update({
        where: { id: adminUser.id },
        data: {
          failedLoginCount,
          lockedUntil: failedLoginCount >= 5 ? new Date(Date.now() + 1000 * 60 * 15) : null
        }
      });
      await this.writeSecurityLog({
        adminUserId: adminUser.id,
        email: adminUser.email,
        action: "admin.auth.login",
        success: false,
        reason: "密码错误",
        meta
      });
      throw new UnauthorizedException("账号或密码错误");
    }

    await this.prisma.adminUser.update({
      where: { id: adminUser.id },
      data: {
        failedLoginCount: 0,
        lockedUntil: null,
        lastLoginAt: new Date()
      }
    });

    await this.writeSecurityLog({
      adminUserId: adminUser.id,
      email: adminUser.email,
      action: "admin.auth.login",
      success: true,
      meta
    });

    return this.createSession(this.toSessionUser(adminUser), meta);
  }

  async refresh(refreshToken: string, meta: ClientRequestMeta) {
    const tokenHash = this.tokenService.hashToken(refreshToken);
    const storedToken = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { adminUser: true }
    });

    if (!storedToken || storedToken.revokedAt || storedToken.expiresAt <= new Date()) {
      throw new UnauthorizedException("刷新凭证无效");
    }

    if (storedToken.adminUser.status !== "active") {
      throw new UnauthorizedException("账号已禁用");
    }

    await this.prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revokedAt: new Date() }
    });

    return this.createSession(this.toSessionUser(storedToken.adminUser), meta);
  }

  async logout(refreshToken: string | undefined, meta: ClientRequestMeta) {
    if (refreshToken) {
      await this.prisma.refreshToken.updateMany({
        where: {
          tokenHash: this.tokenService.hashToken(refreshToken),
          revokedAt: null
        },
        data: { revokedAt: new Date() }
      });
    }

    await this.writeSecurityLog({
      action: "admin.auth.logout",
      success: true,
      meta
    });

    return { success: true };
  }

  async getMe(accessToken: string) {
    const payload = this.tokenService.verifyAccessToken(accessToken);
    const adminUser = await this.prisma.adminUser.findUnique({
      where: { id: payload.sub }
    });

    if (!adminUser || adminUser.status !== "active") {
      throw new UnauthorizedException("账号不可用");
    }

    return this.toSessionUser(adminUser);
  }

  private async createSession(user: AdminSessionUser, meta: ClientRequestMeta) {
    const accessToken = this.tokenService.signAccessToken({
      sub: user.id,
      username: user.username,
      role: user.role
    });
    const refreshToken = this.tokenService.createRefreshToken();

    await this.prisma.refreshToken.create({
      data: {
        adminUserId: user.id,
        tokenHash: this.tokenService.hashToken(refreshToken),
        expiresAt: this.tokenService.refreshTokenExpiresAt,
        userAgent: this.getUserAgent(meta),
        ip: meta.ip
      }
    });

    return {
      accessToken,
      refreshToken,
      tokenType: "Bearer",
      expiresIn: 60 * 60 * 2,
      user
    };
  }

  private toSessionUser(adminUser: {
    id: string;
    email: string;
    username: string;
    displayName: string;
    role: string;
    avatarUrl: string | null;
    status: string;
  }): AdminSessionUser {
    return {
      id: adminUser.id,
      email: adminUser.email,
      username: adminUser.username,
      displayName: adminUser.displayName,
      role: adminUser.role,
      avatarUrl: adminUser.avatarUrl,
      status: adminUser.status
    };
  }

  private async writeSecurityLog(input: {
    adminUserId?: string;
    email?: string;
    action: string;
    success: boolean;
    reason?: string;
    meta: ClientRequestMeta;
  }) {
    await this.prisma.securityLog.create({
      data: {
        adminUserId: input.adminUserId,
        email: input.email,
        action: input.action,
        success: input.success,
        reason: input.reason,
        requestId: input.meta.requestId,
        ip: input.meta.ip,
        userAgent: this.getUserAgent(input.meta)
      }
    });
  }

  private getUserAgent(meta: ClientRequestMeta) {
    const userAgent = meta.headers["user-agent"];
    return Array.isArray(userAgent) ? userAgent.join(" ") : userAgent;
  }
}
