import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import type { CurrentAdmin } from "./admin-auth.types";

@Injectable()
export class AdminIdentityService {
  constructor(private readonly prisma: PrismaService) {}

  async resolve(adminUserId: string): Promise<CurrentAdmin> {
    const adminUser = await this.prisma.adminUser.findUnique({
      where: { id: adminUserId },
      include: {
        roles: {
          where: {
            role: {
              status: "active"
            }
          },
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!adminUser || adminUser.status !== "active") {
      throw new UnauthorizedException("后台账号不存在或已禁用");
    }

    const roles = adminUser.roles.map((item) => item.role.code);
    const permissions = new Set(
      adminUser.roles.flatMap((item) =>
        item.role.permissions.map((rolePermission) => rolePermission.permission.code)
      )
    );

    // 兼容已经存在但尚未执行 RBAC seed 的超级管理员账号。
    if (adminUser.role === "super_admin" || roles.includes("super_admin")) {
      permissions.add("*:*:*");
    }

    return {
      id: adminUser.id,
      username: adminUser.username,
      displayName: adminUser.displayName,
      status: adminUser.status,
      legacyRole: adminUser.role,
      roles: roles.length > 0 ? roles : [adminUser.role],
      permissions: [...permissions].sort()
    };
  }
}
