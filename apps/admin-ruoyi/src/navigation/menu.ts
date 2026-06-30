import type { AppMenuItem } from "../types/navigation";

export const defaultMenuTree: AppMenuItem[] = [
  { path: "/dashboard", title: "工作台", icon: "DataBoard" },
  {
    path: "/user",
    title: "用户管理",
    icon: "UserFilled",
    children: [
      { path: "/user/players", title: "玩家管理", permission: "player.read" },
      { path: "/user/esports-elites", title: "电竞精英", permission: "player.read" },
      { path: "/user/referrers", title: "推荐官管理", permission: "user.read" },
      { path: "/user/employees", title: "员工管理", permission: "admin.read" }
    ]
  },
  {
    path: "/game",
    title: "游戏管理",
    icon: "Monitor",
    children: [
      { path: "/game/categories", title: "游戏分类", permission: "game.read" },
      { path: "/game/list", title: "游戏列表", permission: "game.read" },
      { path: "/game/purchase-links", title: "购买链接", permission: "game.manage" },
      { path: "/game/temp-services", title: "临时服务", permission: "game.manage" },
      { path: "/game/tasks", title: "游戏任务", permission: "game.manage" },
      { path: "/game/elite-workload", title: "工作量统计", permission: "game.read" }
    ]
  },
  {
    path: "/trade",
    title: "交易中心",
    icon: "WalletFilled",
    children: [
      { path: "/trade/orders", title: "订单管理", permission: "order.read" },
      { path: "/trade/settlement", title: "结算管理", permission: "settlement.read" },
      { path: "/trade/recharge", title: "玩家充值", permission: "finance.read" },
      { path: "/trade/balance-records", title: "余额变动记录", permission: "finance.read" }
    ]
  },
  {
    path: "/operation",
    title: "运营内容",
    icon: "Promotion",
    children: [
      { path: "/operation/gifts", title: "礼品管理", permission: "gift.read" },
      { path: "/operation/clubs", title: "俱乐部管理", permission: "club.read" },
      { path: "/operation/banners", title: "轮播图管理", permission: "content.read" },
      { path: "/operation/articles", title: "文章管理", permission: "content.read" }
    ]
  },
  {
    path: "/system",
    title: "系统管理",
    icon: "Tools",
    children: [
      { path: "/system/admin-users", title: "后台用户", permission: "system.user.read" },
      { path: "/system/roles", title: "角色权限", permission: "system.role.read" },
      { path: "/system/audit-logs", title: "操作日志", permission: "audit.read" }
    ]
  }
];
