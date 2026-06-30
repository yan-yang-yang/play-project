import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import type { AdminRequest } from "./admin-auth.types";
import { REQUIRED_PERMISSIONS_KEY } from "./require-permissions.decorator";

@Injectable()
export class AdminPermissionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const required = this.reflector.getAllAndOverride<string[]>(REQUIRED_PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass()
    ]);

    if (!required?.length) {
      return true;
    }

    const currentAdmin = context.switchToHttp().getRequest<AdminRequest>().admin;
    const granted = new Set(currentAdmin?.permissions || []);
    const allowed = granted.has("*:*:*") || required.every((code) => granted.has(code));

    if (!allowed) {
      throw new ForbiddenException("当前账号没有执行该操作的权限");
    }

    return true;
  }
}
