<template>
  <div class="app-wrapper" :class="{ 'sidebar-collapsed': collapsed }">
    <aside class="sidebar-container">
      <div class="logo">
        <span class="logo-mark">✦</span>
        <span v-show="!collapsed" class="logo-title">星伴管理系统</span>
      </div>
      <el-scrollbar class="sidebar-scrollbar">
        <el-menu
          router
          :collapse="collapsed"
          :collapse-transition="false"
          :default-active="route.path"
          :unique-opened="false"
        >
          <SidebarItem v-for="item in permissionStore.menuTree" :key="item.path" :item="item" />
        </el-menu>
      </el-scrollbar>
      <div v-if="!collapsed" class="sidebar-version">陪玩业务中台 · v0.1</div>
    </aside>

    <section class="main-container">
      <header class="navbar">
        <button class="hamburger" type="button" title="收起/展开菜单" @click="collapsed = !collapsed">
          <el-icon :size="20"><Fold v-if="!collapsed" /><Expand v-else /></el-icon>
        </button>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item to="/dashboard">首页</el-breadcrumb-item>
          <el-breadcrumb-item v-if="route.meta.parent">{{ route.meta.parent }}</el-breadcrumb-item>
          <el-breadcrumb-item>{{ route.meta.title }}</el-breadcrumb-item>
        </el-breadcrumb>
        <div class="navbar-spacer" />
        <button class="nav-action" type="button" title="搜索菜单">
          <el-icon><Search /></el-icon>
        </button>
        <button class="nav-action notification" type="button" title="通知">
          <el-icon><Bell /></el-icon><i />
        </button>
        <el-dropdown trigger="click" @command="handleUserCommand">
          <div class="user-entry">
            <span class="avatar">{{ avatarText }}</span>
            <span class="user-copy">
              <strong>{{ authStore.displayName }}</strong>
              <small>{{ roleLabel }}</small>
            </span>
            <el-icon><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人中心</el-dropdown-item>
              <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </header>

      <nav class="tags-view">
        <RouterLink
          v-for="tag in visitedTags"
          :key="tag.path"
          :to="tag.path"
          class="tag"
          :class="{ active: tag.path === route.path }"
        >
          <span v-if="tag.path === route.path" class="active-dot" />
          {{ tag.title }}
          <button
            v-if="tag.path !== '/dashboard'"
            type="button"
            aria-label="关闭页签"
            @click.prevent.stop="closeTag(tag.path)"
          >
            ×
          </button>
        </RouterLink>
      </nav>

      <main class="app-main">
        <RouterView v-slot="{ Component }">
          <KeepAlive>
            <component :is="Component" :key="route.fullPath" />
          </KeepAlive>
        </RouterView>
      </main>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { RouterLink, RouterView, useRoute, useRouter } from "vue-router";
import { ArrowDown, Bell, Expand, Fold, Search } from "@element-plus/icons-vue";
import { ElMessage, ElMessageBox } from "element-plus";
import SidebarItem from "../components/SidebarItem.vue";
import { useAuthStore } from "../stores/auth";
import { usePermissionStore } from "../stores/permission";

interface VisitedTag {
  path: string;
  title: string;
}

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const permissionStore = usePermissionStore();
const collapsed = ref(window.innerWidth < 1100);
const visitedTags = ref<VisitedTag[]>([{ path: "/dashboard", title: "工作台" }]);

watch(
  () => route.fullPath,
  () => {
    if (route.path === "/login") return;
    const existing = visitedTags.value.some((tag) => tag.path === route.path);
    if (!existing) {
      visitedTags.value.push({
        path: route.path,
        title: String(route.meta.title || "未命名页面")
      });
    }
  },
  { immediate: true }
);

const avatarText = computed(() => authStore.displayName.slice(0, 1));
const roleLabel = computed(() => ({
  super_admin: "超级管理员",
  operator: "运营",
  customer_service: "客服",
  finance: "财务"
})[authStore.role] || "后台账号");

function closeTag(path: string) {
  const index = visitedTags.value.findIndex((tag) => tag.path === path);
  if (index < 0) return;
  visitedTags.value.splice(index, 1);
  if (route.path === path) {
    const next = visitedTags.value[Math.max(0, index - 1)];
    router.push(next?.path || "/dashboard");
  }
}

async function handleUserCommand(command: string) {
  if (command === "profile") {
    ElMessage.info("个人中心将在 RBAC 阶段接入");
    return;
  }

  if (command === "logout") {
    await ElMessageBox.confirm("确定退出当前后台账号吗？", "退出确认", {
      type: "warning",
      confirmButtonText: "退出",
      cancelButtonText: "取消"
    });
    await authStore.logout();
    permissionStore.reset();
    router.replace("/login");
  }
}
</script>
