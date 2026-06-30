import { Controller, Get, Req, UseGuards } from "@nestjs/common";
import { AdminAuthGuard } from "../../common/auth/admin-auth.guard";
import { AdminPermissionGuard } from "../../common/auth/admin-permission.guard";
import type { AdminRequest } from "../../common/auth/admin-auth.types";
import { RequirePermissions } from "../../common/auth/require-permissions.decorator";
import { RbacService } from "./rbac.service";

@Controller("admin/v1")
@UseGuards(AdminAuthGuard, AdminPermissionGuard)
export class RbacController {
  constructor(private readonly rbacService: RbacService) {}

  @Get("navigation")
  async navigation(@Req() request: AdminRequest) {
    return this.success(await this.rbacService.navigation(request.admin!));
  }

  @Get("rbac/roles")
  @RequirePermissions("system.role.read")
  async roles() {
    return this.success(await this.rbacService.listRoles());
  }

  @Get("rbac/permissions")
  @RequirePermissions("system.role.read")
  async permissions() {
    return this.success(await this.rbacService.listPermissions());
  }

  private success<T>(data: T) {
    return {
      code: 0,
      message: "ok",
      data
    };
  }
}
