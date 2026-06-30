import "dotenv/config";
import { randomBytes, scryptSync } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, UserRole } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to seed the database");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString })
});

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

async function seed() {
  const user = await prisma.user.upsert({
    where: { openid: "dev-user-openid" },
    update: {},
    create: {
      openid: "dev-user-openid",
      nickname: "开发测试用户",
      role: UserRole.user
    }
  });

  await prisma.player.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      displayName: "星伴测试陪玩师",
      bio: "仅用于本地开发环境",
      auditStatus: "approved"
    }
  });

  const adminUser = await prisma.adminUser.upsert({
    where: { email: "admin@play.local" },
    update: {},
    create: {
      email: "admin@play.local",
      username: "admin",
      displayName: "星伴超级管理员",
      passwordHash: hashPassword("Admin@123456"),
      role: "super_admin",
      status: "active"
    }
  });

  const permissionSeeds = [
    ["dashboard.read", "查看工作台", "dashboard"],
    ["player.read", "查看陪玩师与玩家", "player"],
    ["player.audit", "审核陪玩师入驻", "player"],
    ["user.read", "查看推荐官", "user"],
    ["admin.read", "查看后台员工", "admin"],
    ["game.read", "查看游戏与服务", "game"],
    ["game.manage", "管理游戏与服务", "game"],
    ["order.read", "查看订单", "order"],
    ["order.remark", "添加订单内部备注", "order"],
    ["settlement.read", "查看结算", "settlement"],
    ["finance.read", "查看充值与余额", "finance"],
    ["gift.read", "查看礼品", "operation"],
    ["club.read", "查看俱乐部", "operation"],
    ["content.read", "查看运营内容", "content"],
    ["system.user.read", "查看后台用户", "system"],
    ["system.role.read", "查看角色权限", "system"],
    ["system.role.manage", "管理角色权限", "system"],
    ["audit.read", "查看操作审计", "audit"]
  ] as const;
  const permissions = new Map<string, string>();

  for (const [code, name, module] of permissionSeeds) {
    const permission = await prisma.adminPermission.upsert({
      where: { code },
      update: { name, module },
      create: { code, name, module }
    });
    permissions.set(code, permission.id);
  }

  const roleSeeds = [
    {
      code: "super_admin",
      name: "超级管理员",
      description: "拥有后台全部菜单与操作权限",
      permissions: permissionSeeds.map(([code]) => code)
    },
    {
      code: "operator",
      name: "运营",
      description: "负责陪玩师、游戏、订单及内容运营",
      permissions: [
        "dashboard.read",
        "player.read",
        "player.audit",
        "user.read",
        "game.read",
        "game.manage",
        "order.read",
        "order.remark",
        "gift.read",
        "club.read",
        "content.read"
      ]
    },
    {
      code: "customer_service",
      name: "客服",
      description: "负责玩家、陪玩师和订单查询",
      permissions: ["dashboard.read", "player.read", "order.read", "order.remark"]
    },
    {
      code: "finance",
      name: "财务",
      description: "负责订单、结算、充值及余额查询",
      permissions: [
        "dashboard.read",
        "order.read",
        "settlement.read",
        "finance.read",
        "audit.read"
      ]
    }
  ];
  const roles = new Map<string, string>();

  for (const roleSeed of roleSeeds) {
    const role = await prisma.adminRole.upsert({
      where: { code: roleSeed.code },
      update: {
        name: roleSeed.name,
        description: roleSeed.description,
        status: "active",
        isSystem: true
      },
      create: {
        code: roleSeed.code,
        name: roleSeed.name,
        description: roleSeed.description,
        status: "active",
        isSystem: true
      }
    });
    roles.set(role.code, role.id);

    await prisma.adminRolePermission.deleteMany({
      where: { roleId: role.id }
    });
    await prisma.adminRolePermission.createMany({
      data: roleSeed.permissions.map((permissionCode) => ({
        roleId: role.id,
        permissionId: requiredMapValue(permissions, permissionCode)
      })),
      skipDuplicates: true
    });
  }

  await prisma.adminUserRole.upsert({
    where: {
      adminUserId_roleId: {
        adminUserId: adminUser.id,
        roleId: requiredMapValue(roles, "super_admin")
      }
    },
    update: {},
    create: {
      adminUserId: adminUser.id,
      roleId: requiredMapValue(roles, "super_admin")
    }
  });

  const menuSeeds = [
    {
      name: "Dashboard",
      title: "工作台",
      path: "/dashboard",
      component: "dashboard/index",
      icon: "DataBoard",
      sort: 10,
      permission: "dashboard.read"
    },
    { name: "UserRoot", title: "用户管理", path: "/user", icon: "UserFilled", sort: 20 },
    {
      name: "Players",
      title: "玩家管理",
      path: "/user/players",
      component: "user/players",
      parent: "/user",
      sort: 10,
      permission: "player.read"
    },
    {
      name: "EsportsElites",
      title: "电竞精英",
      path: "/user/esports-elites",
      component: "user/esports-elites",
      parent: "/user",
      sort: 20,
      permission: "player.read"
    },
    {
      name: "Referrers",
      title: "推荐官管理",
      path: "/user/referrers",
      component: "user/referrers",
      parent: "/user",
      sort: 30,
      permission: "user.read"
    },
    {
      name: "Employees",
      title: "员工管理",
      path: "/user/employees",
      component: "user/employees",
      parent: "/user",
      sort: 40,
      permission: "admin.read"
    },
    { name: "GameRoot", title: "游戏管理", path: "/game", icon: "Monitor", sort: 30 },
    {
      name: "GameCategories",
      title: "游戏分类",
      path: "/game/categories",
      component: "game/categories",
      parent: "/game",
      sort: 10,
      permission: "game.read"
    },
    {
      name: "GameList",
      title: "游戏列表",
      path: "/game/list",
      component: "game/list",
      parent: "/game",
      sort: 20,
      permission: "game.read"
    },
    {
      name: "GameServices",
      title: "服务配置",
      path: "/game/services",
      component: "game/services",
      parent: "/game",
      sort: 30,
      permission: "game.manage"
    },
    { name: "TradeRoot", title: "交易中心", path: "/trade", icon: "WalletFilled", sort: 40 },
    {
      name: "Orders",
      title: "订单管理",
      path: "/trade/orders",
      component: "trade/orders",
      parent: "/trade",
      sort: 10,
      permission: "order.read"
    },
    {
      name: "Settlement",
      title: "结算管理",
      path: "/trade/settlement",
      component: "trade/settlement",
      parent: "/trade",
      sort: 20,
      permission: "settlement.read"
    },
    {
      name: "Recharge",
      title: "玩家充值",
      path: "/trade/recharge",
      component: "trade/recharge",
      parent: "/trade",
      sort: 30,
      permission: "finance.read"
    },
    {
      name: "BalanceRecords",
      title: "余额变动记录",
      path: "/trade/balance-records",
      component: "trade/balance-records",
      parent: "/trade",
      sort: 40,
      permission: "finance.read"
    },
    { name: "OperationRoot", title: "运营内容", path: "/operation", icon: "Promotion", sort: 50 },
    {
      name: "Gifts",
      title: "礼品管理",
      path: "/operation/gifts",
      component: "operation/gifts",
      parent: "/operation",
      sort: 10,
      permission: "gift.read"
    },
    {
      name: "Clubs",
      title: "俱乐部管理",
      path: "/operation/clubs",
      component: "operation/clubs",
      parent: "/operation",
      sort: 20,
      permission: "club.read"
    },
    {
      name: "Banners",
      title: "轮播图管理",
      path: "/operation/banners",
      component: "operation/banners",
      parent: "/operation",
      sort: 30,
      permission: "content.read"
    },
    {
      name: "Articles",
      title: "文章管理",
      path: "/operation/articles",
      component: "operation/articles",
      parent: "/operation",
      sort: 40,
      permission: "content.read"
    },
    { name: "SystemRoot", title: "系统管理", path: "/system", icon: "Tools", sort: 60 },
    {
      name: "AdminUsers",
      title: "后台用户",
      path: "/system/admin-users",
      component: "system/admin-users",
      parent: "/system",
      sort: 10,
      permission: "system.user.read"
    },
    {
      name: "Roles",
      title: "角色权限",
      path: "/system/roles",
      component: "system/roles",
      parent: "/system",
      sort: 20,
      permission: "system.role.read"
    },
    {
      name: "AuditLogs",
      title: "操作日志",
      path: "/system/audit-logs",
      component: "system/audit-logs",
      parent: "/system",
      sort: 30,
      permission: "audit.read"
    }
  ] as const;
  const menus = new Map<string, string>();

  for (const menuSeed of menuSeeds) {
    const parentId = "parent" in menuSeed
      ? requiredMapValue(menus, menuSeed.parent)
      : null;
    const permissionId = "permission" in menuSeed
      ? requiredMapValue(permissions, menuSeed.permission)
      : null;
    const menu = await prisma.adminMenu.upsert({
      where: { path: menuSeed.path },
      update: {
        name: menuSeed.name,
        title: menuSeed.title,
        component: "component" in menuSeed ? menuSeed.component : null,
        icon: "icon" in menuSeed ? menuSeed.icon : null,
        parentId,
        sort: menuSeed.sort,
        visible: true,
        status: "active",
        permissionId
      },
      create: {
        name: menuSeed.name,
        title: menuSeed.title,
        path: menuSeed.path,
        component: "component" in menuSeed ? menuSeed.component : null,
        icon: "icon" in menuSeed ? menuSeed.icon : null,
        parentId,
        sort: menuSeed.sort,
        visible: true,
        status: "active",
        permissionId
      }
    });
    menus.set(menu.path, menu.id);
  }
}

function requiredMapValue(values: Map<string, string>, key: string) {
  const value = values.get(key);
  if (!value) {
    throw new Error(`Missing seed dependency: ${key}`);
  }
  return value;
}

seed()
  .then(() => prisma.$disconnect())
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exitCode = 1;
  });
