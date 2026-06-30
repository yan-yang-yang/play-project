import { Module } from "@nestjs/common";
import { AdminAuthGuard } from "../../common/auth/admin-auth.guard";
import { AdminIdentityService } from "../../common/auth/admin-identity.service";
import { AdminPermissionGuard } from "../../common/auth/admin-permission.guard";
import { AuthModule } from "../auth/auth.module";
import { RbacController } from "./rbac.controller";
import { RbacService } from "./rbac.service";

@Module({
  imports: [AuthModule],
  controllers: [RbacController],
  providers: [AdminIdentityService, AdminAuthGuard, AdminPermissionGuard, RbacService],
  exports: [AdminIdentityService, AdminAuthGuard, AdminPermissionGuard]
})
export class RbacModule {}
