import { defineStore } from "pinia";
import { getCurrentAdmin, logoutAdmin, type AdminUser, type LoginResult } from "../api/auth";

const STORAGE_KEY = "xb_ruoyi_admin_session";

interface StoredSession {
  accessToken: string;
  refreshToken: string;
  user: AdminUser;
}

function readSession(): StoredSession | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? (JSON.parse(value) as StoredSession) : null;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore("ruoyi-auth", {
  state: () => {
    const session = readSession();

    return {
      accessToken: session?.accessToken || "",
      refreshToken: session?.refreshToken || "",
      user: session?.user || null as AdminUser | null,
      restored: false
    };
  },
  getters: {
    isLoggedIn: (state) => Boolean(state.accessToken),
    displayName: (state) => state.user?.displayName || state.user?.username || "管理员",
    role: (state) => state.user?.role || ""
  },
  actions: {
    setSession(session: LoginResult) {
      this.accessToken = session.accessToken;
      this.refreshToken = session.refreshToken;
      this.user = session.user;
      this.restored = true;
      this.persist();
    },
    setMockSession() {
      this.setSession({
        accessToken: "mock-ruoyi-access-token",
        refreshToken: "mock-ruoyi-refresh-token",
        tokenType: "Bearer",
        expiresIn: 7200,
        user: {
          id: "dev-admin",
          email: "admin@play.local",
          username: "admin",
          displayName: "星伴超级管理员",
          role: "super_admin",
          avatarUrl: null,
          status: "active"
        }
      });
    },
    async restoreUser() {
      if (!this.accessToken || this.restored) return;
      if (import.meta.env.DEV && this.accessToken.startsWith("mock-")) {
        this.restored = true;
        return;
      }

      this.user = await getCurrentAdmin();
      this.restored = true;
      this.persist();
    },
    async logout() {
      const refreshToken = this.refreshToken;
      this.clearSession();

      if (refreshToken && !refreshToken.startsWith("mock-")) {
        await logoutAdmin(refreshToken);
      }
    },
    clearSession() {
      this.accessToken = "";
      this.refreshToken = "";
      this.user = null;
      this.restored = false;
      localStorage.removeItem(STORAGE_KEY);
    },
    persist() {
      if (!this.user) return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        accessToken: this.accessToken,
        refreshToken: this.refreshToken,
        user: this.user
      }));
    }
  }
});
