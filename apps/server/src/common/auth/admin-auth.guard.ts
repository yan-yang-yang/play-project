import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { TokenService } from "../../modules/auth/token.service";
import type { AdminRequest } from "./admin-auth.types";
import { AdminIdentityService } from "./admin-identity.service";

@Injectable()
export class AdminAuthGuard implements CanActivate {
  constructor(
    private readonly tokenService: TokenService,
    private readonly identityService: AdminIdentityService
  ) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<AdminRequest>();
    const token = this.bearerToken(request);

    if (!token) {
      throw new UnauthorizedException("请先登录后台");
    }

    const payload = this.tokenService.verifyAccessToken(token);
    request.admin = await this.identityService.resolve(payload.sub);
    return true;
  }

  private bearerToken(request: AdminRequest) {
    const authorization = request.headers.authorization;
    const value = Array.isArray(authorization) ? authorization[0] : authorization;
    return value?.startsWith("Bearer ") ? value.slice(7).trim() : "";
  }
}
