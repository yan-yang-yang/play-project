import { defineStore } from "pinia";
import { defaultMenuTree } from "../navigation/menu";
import type { AppMenuItem } from "../types/navigation";

const superAdminPermissions = ["*:*:*"];

export const usePermissionStore = defineStore("ruoyi-permission", {
  state: () => ({
    menuTree: [] as AppMenuItem[],
    permissions: [] as string[],
    loaded: false
  }),
  actions: {
    async load(role: string) {
      if (this.loaded) return;

      // 第一阶段使用本地菜单协议；B3 完成后替换为 NestJS 动态菜单接口。
      this.menuTree = defaultMenuTree;
      this.permissions = role === "super_admin" ? superAdminPermissions : [];
      this.loaded = true;
    },
    reset() {
      this.menuTree = [];
      this.permissions = [];
      this.loaded = false;
    },
    hasPermission(permission?: string) {
      if (!permission) return true;
      return this.permissions.includes("*:*:*") || this.permissions.includes(permission);
    }
  }
});
