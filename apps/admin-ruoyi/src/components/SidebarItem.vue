<template>
  <el-sub-menu v-if="item.children?.length" :index="item.path">
    <template #title>
      <el-icon><component :is="iconComponent" /></el-icon>
      <span>{{ item.title }}</span>
    </template>
    <el-menu-item v-for="child in visibleChildren" :key="child.path" :index="child.path">
      <span class="child-dot" />
      <template #title>{{ child.title }}</template>
    </el-menu-item>
  </el-sub-menu>

  <el-menu-item v-else :index="item.path">
    <el-icon><component :is="iconComponent" /></el-icon>
    <template #title>{{ item.title }}</template>
  </el-menu-item>
</template>

<script setup lang="ts">
import { computed } from "vue";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import { usePermissionStore } from "../stores/permission";
import type { AppMenuItem } from "../types/navigation";

const props = defineProps<{ item: AppMenuItem }>();
const permissionStore = usePermissionStore();
const iconComponent = computed(() => {
  const icons = ElementPlusIconsVue as Record<string, unknown>;
  return icons[props.item.icon || "Menu"];
});
const visibleChildren = computed(() =>
  props.item.children?.filter((child) => permissionStore.hasPermission(child.permission)) || []
);
</script>

<style scoped>
.child-dot {
  width: 5px;
  height: 5px;
  margin-right: 14px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.55;
}
</style>
