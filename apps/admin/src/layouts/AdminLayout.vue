<template>
  <div class="admin-shell" :class="{ 'is-collapsed': sidebarCollapsed }">
    <aside class="sidebar">
      <div class="brand">
        <span class="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 64 64">
            <path
              d="M31.5 6.8c3.1 0 5.7 7.1 8.1 9.5 2.5 2.6 10 .5 12.1 3 2.2 2.7-2.2 8.8-1.6 12.4.6 3.5 7.2 7.3 6 10.5-1.2 3.1-8.8 2.4-12 4.2-3.1 1.8-4.5 9.4-8 10.1-3.3.7-7.5-5.7-11-6.3-3.6-.5-10 3.6-12.5 1.2-2.5-2.4 1.2-9.1-.1-12.4-1.4-3.3-8.8-5.1-8.9-8.5-.1-3.5 7.2-5.6 9.1-8.6 1.9-3 .2-10.5 3.2-12.2 3-1.7 8.8 3.2 12.2 2.6 3.4-.6 5.4-5.5 3.4-5.5Z"
            />
          </svg>
        </span>
        <span class="brand-name">星伴</span>
      </div>

      <el-menu
        class="menu"
        router
        :default-active="route.path"
        :default-openeds="defaultOpeneds"
      >
        <template v-for="item in menuItems" :key="item.label">
          <el-sub-menu v-if="item.children" :index="item.label">
            <template #title>
              <span class="menu-icon" :class="item.icon" />
              <span>{{ item.label }}</span>
            </template>
            <el-menu-item v-for="child in item.children" :key="child.path" :index="child.path">
              <span class="submenu-dot" />
              <span>{{ child.label }}</span>
            </el-menu-item>
          </el-sub-menu>

          <el-menu-item v-else :index="item.path">
            <span class="menu-icon" :class="item.icon" />
            <span>{{ item.label }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </aside>

    <section class="main-area">
      <header class="topbar">
        <button class="collapse-button" type="button" @click="sidebarCollapsed = !sidebarCollapsed">
          {{ sidebarCollapsed ? "↦" : "↤" }}
        </button>

        <div class="topbar-title">
          <span>星伴超级跟单系统</span>
        </div>

        <div class="topbar-spacer" />
        <div class="user-panel">
          <div class="hello">
            <span>你好，{{ displayName }}</span>
            <em>{{ roleLabel }}</em>
          </div>
          <span class="topbar-date">{{ todayText }}</span>
          <div class="avatar">{{ avatarText }}</div>
        </div>
      </header>

      <main class="content-wrap">
        <div class="watermark">星伴</div>
        <section class="system-summary">
          <div class="system-title">
            <h2>星伴超级跟单系统</h2>
          </div>
          <span class="date">{{ todayText }}</span>
        </section>
        <section class="page-heading">
          <h1>{{ pageTitle }}</h1>
          <p>{{ breadcrumbText }}</p>
        </section>

        <RouterView />
      </main>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterView, useRoute } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const route = useRoute();
const authStore = useAuthStore();
const sidebarCollapsed = ref(false);

const menuItems = [
  { label: "首页", path: "/home", icon: "icon-home" },
  {
    label: "用户管理",
    path: "/user/players",
    icon: "icon-users",
    children: [
      { label: "玩家管理", path: "/user/players" },
      { label: "电竞精英", path: "/user/esports-elites" },
      { label: "推荐官", path: "/user/referrers" },
      { label: "员工", path: "/user/employees" }
    ]
  },
  {
    label: "游戏管理",
    path: "/game/categories",
    icon: "icon-game",
    children: [
      { label: "游戏分类", path: "/game/categories" },
      { label: "游戏列表", path: "/game/list" },
      { label: "游戏购买链接", path: "/game/purchase-links" },
      { label: "游戏临时服务", path: "/game/temp-services" },
      { label: "游戏任务", path: "/game/tasks" },
      { label: "电竞精英工作量统计", path: "/game/elite-workload" }
    ]
  },
  { label: "礼品管理", path: "/gift", icon: "icon-gift" },
  { label: "结算", path: "/settlement", icon: "icon-money" },
  { label: "俱乐部管理", path: "/club", icon: "icon-club" },
  { label: "玩家充值", path: "/recharge", icon: "icon-coins" },
  { label: "玩家账户余额变动记录", path: "/balance-records", icon: "icon-record" },
  { label: "首页轮播图", path: "/banners", icon: "icon-banner" },
  { label: "文章管理", path: "/articles", icon: "icon-article" },
  { label: "客服坐席", path: "/service-seats", icon: "icon-service" }
];

const pageTitle = computed(() => String(route.meta.title || "玩家"));
const displayName = computed(() => authStore.displayName || authStore.username || "未登录用户");
const avatarText = computed(() => displayName.value.slice(0, 1));
const roleLabel = computed(() => {
  const roleMap: Record<string, string> = {
    super_admin: "超级管理员",
    operator: "运营",
    customer_service: "客服",
    finance: "财务"
  };

  return roleMap[authStore.role] || "后台账号";
});
const breadcrumbText = computed(() => {
  const parent = String(route.meta.parent || "");

  if (!parent || parent === pageTitle.value) {
    return `首页 - ${pageTitle.value}`;
  }

  return `首页 - ${parent} - ${pageTitle.value}`;
});
const defaultOpeneds = computed(() =>
  menuItems
    .filter((item) => "children" in item && item.children?.some((child) => child.path === route.path))
    .map((item) => item.label)
);
const todayText = computed(() =>
  new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(new Date())
);
</script>

<style scoped>
.admin-shell {
  display: flex;
  min-width: 1180px;
  min-height: 100vh;
  background: #fbfcff;
}

.sidebar {
  width: 230px;
  flex: 0 0 230px;
  border-right: 1px solid #edf0f6;
  background: rgba(255, 255, 255, 0.98);
  transition: width 0.2s ease, flex-basis 0.2s ease;
}

.admin-shell.is-collapsed .sidebar {
  width: 72px;
  flex-basis: 72px;
}

.brand {
  display: flex;
  height: 98px;
  align-items: center;
  gap: 14px;
  padding: 0 22px;
}

.brand-icon {
  display: grid;
  width: 58px;
  height: 58px;
  flex: 0 0 58px;
  place-items: center;
}

.brand-icon svg {
  width: 58px;
  height: 58px;
  fill: none;
  stroke: #6da6ff;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 4;
}

.brand-name {
  color: #6da6ff;
  font-size: 34px;
  font-weight: 800;
  letter-spacing: 4px;
}

.admin-shell.is-collapsed .brand {
  justify-content: center;
  padding: 0;
}

.admin-shell.is-collapsed .brand-name {
  display: none;
}

.admin-shell.is-collapsed .brand-icon,
.admin-shell.is-collapsed .brand-icon svg {
  width: 42px;
  height: 42px;
}

.menu {
  border: none;
  padding: 14px 18px 24px;
  background: transparent;
}

.menu-icon {
  display: inline-grid;
  position: relative;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  place-items: center;
  margin-right: 14px;
  color: #a7afc3;
}

.menu-icon::before,
.menu-icon::after {
  position: absolute;
  content: "";
}

.icon-home::before {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: currentcolor;
  box-shadow: 12px 0 currentcolor, 0 12px currentcolor, 12px 12px currentcolor;
}

.icon-users::before {
  width: 9px;
  height: 9px;
  top: 3px;
  left: 3px;
  border: 2px solid currentcolor;
  border-radius: 999px;
}

.icon-users::after {
  width: 18px;
  height: 9px;
  bottom: 2px;
  left: 1px;
  border: 2px solid currentcolor;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  border-bottom: 0;
  box-shadow: 10px -8px 0 -6px currentcolor;
}

.icon-game::before {
  width: 22px;
  height: 14px;
  border: 2px solid currentcolor;
  border-radius: 8px;
}

.icon-game::after {
  width: 4px;
  height: 4px;
  left: 6px;
  border-radius: 999px;
  background: currentcolor;
  box-shadow: 10px 0 currentcolor;
}

.icon-gift::before {
  width: 20px;
  height: 16px;
  border: 2px solid currentcolor;
  border-radius: 4px;
}

.icon-gift::after {
  width: 2px;
  height: 20px;
  background: currentcolor;
  box-shadow: 0 0 0 999px transparent, 9px -5px 0 -3px currentcolor, -9px -5px 0 -3px currentcolor;
}

.icon-money::before {
  width: 20px;
  height: 20px;
  border: 2px solid currentcolor;
  border-radius: 5px;
}

.icon-money::after {
  width: 10px;
  height: 2px;
  background: currentcolor;
  box-shadow: 0 6px currentcolor;
}

.icon-club::before {
  width: 21px;
  height: 12px;
  border: 2px solid currentcolor;
  border-radius: 8px;
  transform: rotate(-8deg);
}

.icon-club::after {
  content: "CLUB";
  color: currentcolor;
  font-size: 7px;
  font-weight: 800;
  transform: rotate(-8deg);
}

.icon-coins::before {
  width: 16px;
  height: 7px;
  top: 4px;
  border: 2px solid currentcolor;
  border-radius: 50%;
  box-shadow: 0 6px 0 -1px currentcolor, 0 12px 0 -1px currentcolor;
}

.icon-record::before {
  width: 17px;
  height: 20px;
  border: 2px solid currentcolor;
  border-radius: 4px;
}

.icon-record::after {
  width: 9px;
  height: 2px;
  background: currentcolor;
  box-shadow: 0 6px currentcolor;
}

.icon-banner::before {
  width: 22px;
  height: 16px;
  border: 2px solid currentcolor;
  border-radius: 3px;
}

.icon-banner::after {
  width: 14px;
  height: 2px;
  bottom: 5px;
  background: currentcolor;
}

.icon-article::before {
  width: 18px;
  height: 20px;
  border: 2px solid currentcolor;
  border-radius: 4px;
}

.icon-article::after {
  width: 10px;
  height: 2px;
  background: currentcolor;
  box-shadow: 0 5px currentcolor, 0 10px currentcolor;
}

.icon-service::before {
  width: 19px;
  height: 17px;
  border: 2px solid currentcolor;
  border-bottom: 0;
  border-radius: 12px 12px 0 0;
}

.icon-service::after {
  width: 4px;
  height: 8px;
  border-radius: 4px;
  background: currentcolor;
  box-shadow: 16px 0 currentcolor;
}

.submenu-dot {
  width: 4px;
  height: 4px;
  flex: 0 0 4px;
  margin-right: 14px;
  margin-left: 4px;
  border-radius: 999px;
  background: #a8b1c6;
}

:deep(.el-menu-item),
:deep(.el-sub-menu__title) {
  height: 42px;
  margin: 5px 0;
  padding: 0 8px !important;
  border-radius: 8px;
  color: #27324a;
  font-size: 14px;
  font-weight: 800;
  line-height: 42px;
  transition: all 0.2s ease;
}

:deep(.el-sub-menu .el-menu-item) {
  height: 40px;
  min-width: 0;
  margin: 2px 0 2px 0;
  padding-left: 20px !important;
  border-radius: 7px;
  color: #7c8498;
  font-size: 13px;
  font-weight: 700;
  line-height: 40px;
}

:deep(.el-menu-item.is-active) {
  background: #f4f6fb;
  box-shadow: none;
  color: #4b86ff;
  font-weight: 800;
}

:deep(.el-sub-menu.is-active > .el-sub-menu__title) {
  background: transparent;
  color: #27324a;
}

:deep(.el-menu-item.is-active .menu-icon),
:deep(.el-sub-menu.is-active > .el-sub-menu__title .menu-icon),
:deep(.el-menu-item:hover .menu-icon),
:deep(.el-sub-menu__title:hover .menu-icon) {
  color: #4b86ff;
}

:deep(.el-menu-item.is-active .submenu-dot) {
  background: #4b86ff;
}

:deep(.el-menu-item:hover),
:deep(.el-sub-menu__title:hover) {
  background: #f7f8fc;
  color: #4b86ff;
}

:deep(.el-sub-menu__icon-arrow) {
  color: #aab2c5;
  font-weight: 800;
}

.admin-shell.is-collapsed .menu {
  padding: 12px;
}

.admin-shell.is-collapsed :deep(.el-sub-menu__title),
.admin-shell.is-collapsed :deep(.el-menu-item) {
  justify-content: center;
  padding: 0 !important;
}

.admin-shell.is-collapsed .menu-icon {
  margin-right: 0;
}

.admin-shell.is-collapsed :deep(.el-menu-item span:not(.menu-icon)),
.admin-shell.is-collapsed :deep(.el-sub-menu__title span:not(.menu-icon)),
.admin-shell.is-collapsed :deep(.el-sub-menu__icon-arrow) {
  display: none;
}

.main-area {
  min-width: 0;
  flex: 1;
}

.topbar {
  display: flex;
  height: 76px;
  align-items: center;
  gap: 22px;
  padding: 0 28px 0 26px;
  border-bottom: 1px solid #f0f2f7;
  background: rgba(255, 255, 255, 0.96);
}

.collapse-button {
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 1px solid #edf0f6;
  border-radius: 999px;
  background: #ffffff;
  color: #a7afc3;
  cursor: pointer;
  font-size: 18px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.collapse-button:hover {
  border-color: #dce5f8;
  color: #4b86ff;
}

.topbar-title {
  color: #1f2941;
  font-size: 17px;
  font-weight: 900;
}

.topbar-spacer {
  flex: 1;
}

.system-summary {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.system-title {
  display: flex;
  align-items: center;
  gap: 14px;
  color: #1f2937;
  font-weight: 700;
}

.system-title h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
}

.user-panel {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  border: none;
  border-radius: 0;
  background: transparent;
  color: #1f2937;
  font-size: 13px;
  box-shadow: none;
}

.hello {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}

.hello em {
  padding: 2px 8px;
  border-radius: 999px;
  background: #dff8e7;
  color: #52bd70;
  font-size: 12px;
  font-style: normal;
  font-weight: 700;
}

.date {
  display: none;
}

.topbar-date {
  color: #1f2941;
  font-size: 13px;
  font-weight: 700;
}

.avatar {
  display: flex;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border: 2px solid #d9e6ff;
  border-radius: 10px;
  background:
    radial-gradient(circle at 50% 28%, #ffd6ea 0 18%, transparent 19%),
    radial-gradient(circle at 34% 48%, #9ab8ff 0 10%, transparent 11%),
    radial-gradient(circle at 66% 48%, #9ab8ff 0 10%, transparent 11%),
    linear-gradient(135deg, #f5e8ff, #dcecff);
  color: #7857d8;
  font-size: 13px;
  font-weight: 800;
}

.content-wrap {
  position: relative;
  min-height: calc(100vh - 76px);
  overflow: hidden;
  padding: 26px 28px 38px;
}

.content-wrap::before {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 54% 40%, rgba(255, 173, 205, 0.13), transparent 12%),
    radial-gradient(circle at 50% 68%, rgba(255, 228, 130, 0.16), transparent 14%);
  content: "";
  pointer-events: none;
}

.watermark {
  position: absolute;
  left: 50%;
  top: 106px;
  transform: translateX(-50%);
  color: rgba(91, 151, 214, 0.035);
  font-size: 180px;
  font-weight: 900;
  pointer-events: none;
  white-space: nowrap;
}

.page-heading {
  position: relative;
  z-index: 1;
  margin-bottom: 18px;
}

.page-heading h1 {
  margin: 0 0 8px;
  color: #1f2937;
  font-size: 18px;
  font-weight: 800;
}

.page-heading p {
  margin: 0;
  color: #9ca3af;
  font-size: 12px;
}
</style>
