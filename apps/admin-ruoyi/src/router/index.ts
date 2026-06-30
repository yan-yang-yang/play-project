import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { usePermissionStore } from "../stores/permission";

const Layout = () => import("../layout/RuoYiLayout.vue");
const LoginView = () => import("../views/LoginView.vue");
const DashboardView = () => import("../views/DashboardView.vue");
const PlaceholderView = () => import("../views/PlaceholderView.vue");

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "login",
    component: LoginView,
    meta: { public: true, title: "登录" }
  },
  {
    path: "/",
    component: Layout,
    redirect: "/dashboard",
    children: [
      {
        path: "dashboard",
        name: "dashboard",
        component: DashboardView,
        meta: { title: "工作台", affix: true }
      },
      {
        path: "user/players",
        name: "players",
        component: () => import("@legacy/views/admin/PlayerView.vue"),
        meta: { title: "玩家管理", parent: "用户管理", permission: "player.read" }
      },
      {
        path: "user/esports-elites",
        name: "esportsElites",
        component: () => import("@legacy/views/admin/EsportsEliteView.vue"),
        meta: { title: "电竞精英", parent: "用户管理", permission: "player.read" }
      },
      {
        path: "user/referrers",
        name: "referrers",
        component: () => import("@legacy/views/admin/ReferrerView.vue"),
        meta: { title: "推荐官管理", parent: "用户管理", permission: "user.read" }
      },
      {
        path: "user/employees",
        name: "employees",
        component: () => import("@legacy/views/admin/EmployeeView.vue"),
        meta: { title: "员工管理", parent: "用户管理", permission: "admin.read" }
      },
      ...[
        ["game/categories", "gameCategories", "游戏分类"],
        ["game/list", "gameList", "游戏列表"],
        ["game/purchase-links", "gamePurchaseLinks", "购买链接"],
        ["game/temp-services", "gameTempServices", "临时服务"],
        ["game/tasks", "gameTasks", "游戏任务"],
        ["game/elite-workload", "gameEliteWorkload", "工作量统计"]
      ].map(([path, name, title]) => ({
        path,
        name,
        component: () => import("@legacy/views/admin/GameManagementView.vue"),
        meta: { title, parent: "游戏管理", permission: "game.read" }
      })),
      {
        path: ":pathMatch(.*)*",
        name: "placeholder",
        component: PlaceholderView,
        meta: { title: "功能建设中" }
      }
    ]
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (to.meta.public) {
    return authStore.isLoggedIn && to.path === "/login" ? "/dashboard" : true;
  }

  if (!authStore.isLoggedIn) {
    return {
      path: "/login",
      query: { redirect: to.fullPath }
    };
  }

  try {
    await authStore.restoreUser();
    const permissionStore = usePermissionStore();
    await permissionStore.load(authStore.role);

    const permission = typeof to.meta.permission === "string" ? to.meta.permission : undefined;
    return permissionStore.hasPermission(permission) ? true : "/dashboard";
  } catch {
    authStore.clearSession();
    return {
      path: "/login",
      query: { redirect: to.fullPath }
    };
  }
});

router.afterEach((to) => {
  document.title = `${String(to.meta.title || "管理后台")} - 星伴`;
});
