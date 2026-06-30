import { createRouter, createWebHistory } from "vue-router";

const AdminLayout = () => import("@/layouts/AdminLayout.vue");
const LoginView = () => import("@/views/LoginView.vue");
const EsportsEliteView = () => import("@/views/admin/EsportsEliteView.vue");
const EmployeeView = () => import("@/views/admin/EmployeeView.vue");
const GameManagementView = () => import("@/views/admin/GameManagementView.vue");
const PlaceholderView = () => import("@/views/admin/PlaceholderView.vue");
const PlayerView = () => import("@/views/admin/PlayerView.vue");
const ReferrerView = () => import("@/views/admin/ReferrerView.vue");
const ComponentDemoView = () => import("@/views/admin/ComponentDemoView.vue");

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      name: "login",
      component: LoginView
    },
    {
      path: "/",
      component: AdminLayout,
      redirect: "/user/players",
      children: [
        {
          path: "home",
          name: "home",
          component: PlaceholderView,
          meta: { title: "首页", parent: "首页" }
        },
        {
          path: "players",
          redirect: "/user/players"
        },
        {
          path: "user/players",
          name: "players",
          component: PlayerView,
          meta: { title: "玩家管理", parent: "用户管理" }
        },
        {
          path: "user/esports-elites",
          name: "esportsElites",
          component: EsportsEliteView,
          meta: { title: "电竞精英管理", parent: "用户管理" }
        },
        {
          path: "user/referrers",
          name: "referrers",
          component: ReferrerView,
          meta: { title: "推荐官管理", parent: "用户管理" }
        },
        {
          path: "user/employees",
          name: "employees",
          component: EmployeeView,
          meta: { title: "员工管理", parent: "用户管理" }
        },
        {
          path: "games",
          redirect: "/game/categories"
        },
        {
          path: "game/categories",
          name: "gameCategories",
          component: GameManagementView,
          meta: { title: "游戏分类管理", parent: "游戏管理" }
        },
        {
          path: "game/list",
          name: "gameList",
          component: GameManagementView,
          meta: { title: "游戏管理", parent: "游戏管理" }
        },
        {
          path: "game/purchase-links",
          name: "gamePurchaseLinks",
          component: GameManagementView,
          meta: { title: "购买链接管理", parent: "游戏管理" }
        },
        {
          path: "game/temp-services",
          name: "gameTempServices",
          component: GameManagementView,
          meta: { title: "游戏临时服务管理", parent: "游戏管理" }
        },
        {
          path: "game/tasks",
          name: "gameTasks",
          component: GameManagementView,
          meta: { title: "游戏任务管理", parent: "游戏管理" }
        },
        {
          path: "game/elite-workload",
          name: "gameEliteWorkload",
          component: GameManagementView,
          meta: { title: "电竞精英工作量统计", parent: "游戏管理" }
        },
        {
          path: "gift",
          name: "gift",
          component: PlaceholderView,
          meta: { title: "礼品管理", parent: "礼品管理" }
        },
        {
          path: "settlement",
          name: "settlement",
          component: PlaceholderView,
          meta: { title: "结算", parent: "结算" }
        },
        {
          path: "club",
          name: "club",
          component: PlaceholderView,
          meta: { title: "俱乐部管理", parent: "俱乐部管理" }
        },
        {
          path: "recharge",
          name: "recharge",
          component: PlaceholderView,
          meta: { title: "玩家充值", parent: "玩家充值" }
        },
        {
          path: "balance-records",
          name: "balanceRecords",
          component: PlaceholderView,
          meta: { title: "玩家账户余额变动记录", parent: "玩家账户余额变动记录" }
        },
        {
          path: "banners",
          name: "banners",
          component: PlaceholderView,
          meta: { title: "首页轮播图", parent: "首页轮播图" }
        },
        {
          path: "articles",
          name: "articles",
          component: PlaceholderView,
          meta: { title: "文章管理", parent: "文章管理" }
        },
        {
          path: "service-seats",
          name: "serviceSeats",
          component: PlaceholderView,
          meta: { title: "客服坐席", parent: "客服坐席" }
        },
        {
          path: "excel",
          name: "excel",
          component: PlaceholderView,
          meta: { title: "Excel数据中心", parent: "Excel数据中心" }
        },
        {
          path: "system",
          name: "system",
          redirect: "/system/component-demo",
          meta: { title: "系统管理", parent: "系统管理" }
        },
        {
          path: "system/component-demo",
          name: "componentDemo",
          component: ComponentDemoView,
          meta: { title: "系统管理", parent: "系统管理" }
        }
      ]
    }
  ]
});
