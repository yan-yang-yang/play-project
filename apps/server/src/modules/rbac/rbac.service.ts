import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../common/prisma/prisma.service";
import type { CurrentAdmin } from "../../common/auth/admin-auth.types";
import type { AdminMenuNode } from "./rbac.types";

@Injectable()
export class RbacService {
  constructor(private readonly prisma: PrismaService) {}

  async navigation(currentAdmin: CurrentAdmin) {
    const menus = await this.prisma.adminMenu.findMany({
      where: {
        status: "active",
        visible: true
      },
      include: {
        permission: true
      },
      orderBy: [{ sort: "asc" }, { createdAt: "asc" }]
    });

    const granted = new Set(currentAdmin.permissions);
    const canAccessAll = granted.has("*:*:*");
    const accessibleMenus = menus.filter(
      (menu) => !menu.permission || canAccessAll || granted.has(menu.permission.code)
    );
    const nodes = new Map<string, AdminMenuNode>();

    for (const menu of accessibleMenus) {
      nodes.set(menu.id, {
        name: menu.name,
        title: menu.title,
        path: menu.path,
        component: menu.component,
        icon: menu.icon,
        permission: menu.permission?.code || null,
        children: []
      });
    }

    const roots: AdminMenuNode[] = [];
    for (const menu of accessibleMenus) {
      const node = nodes.get(menu.id);
      if (!node) continue;

      const parent = menu.parentId ? nodes.get(menu.parentId) : undefined;
      if (parent) {
        parent.children.push(node);
      } else {
        roots.push(node);
      }
    }

    return {
      user: {
        id: currentAdmin.id,
        username: currentAdmin.username,
        displayName: currentAdmin.displayName
      },
      roles: currentAdmin.roles,
      permissions: currentAdmin.permissions,
      menus: roots
    };
  }

  listRoles() {
    return this.prisma.adminRole.findMany({
      orderBy: [{ isSystem: "desc" }, { createdAt: "asc" }],
      include: {
        _count: {
          select: {
            users: true,
            permissions: true
          }
        }
      }
    });
  }

  listPermissions() {
    return this.prisma.adminPermission.findMany({
      orderBy: [{ module: "asc" }, { code: "asc" }]
    });
  }
}
