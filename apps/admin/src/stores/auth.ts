import { defineStore } from "pinia";

const TOKEN_STORAGE_KEY = "xb_admin_access_token";
const REFRESH_TOKEN_STORAGE_KEY = "xb_admin_refresh_token";
const USERNAME_STORAGE_KEY = "xb_admin_username";
const DISPLAY_NAME_STORAGE_KEY = "xb_admin_display_name";
const ROLE_STORAGE_KEY = "xb_admin_role";

interface AuthState {
  token: string;
  refreshToken: string;
  username: string;
  displayName: string;
  role: string;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    token: localStorage.getItem(TOKEN_STORAGE_KEY) || "",
    refreshToken: localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY) || "",
    username: localStorage.getItem(USERNAME_STORAGE_KEY) || "",
    displayName: localStorage.getItem(DISPLAY_NAME_STORAGE_KEY) || "",
    role: localStorage.getItem(ROLE_STORAGE_KEY) || ""
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token)
  },
  actions: {
    setSession(session: {
      accessToken: string;
      refreshToken: string;
      username: string;
      displayName: string;
      role: string;
    }) {
      this.token = session.accessToken;
      this.refreshToken = session.refreshToken;
      this.username = session.username;
      this.displayName = session.displayName;
      this.role = session.role;
      localStorage.setItem(TOKEN_STORAGE_KEY, session.accessToken);
      localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, session.refreshToken);
      localStorage.setItem(USERNAME_STORAGE_KEY, session.username);
      localStorage.setItem(DISPLAY_NAME_STORAGE_KEY, session.displayName);
      localStorage.setItem(ROLE_STORAGE_KEY, session.role);
    },
    clearSession() {
      this.token = "";
      this.refreshToken = "";
      this.username = "";
      this.displayName = "";
      this.role = "";
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
      localStorage.removeItem(USERNAME_STORAGE_KEY);
      localStorage.removeItem(DISPLAY_NAME_STORAGE_KEY);
      localStorage.removeItem(ROLE_STORAGE_KEY);
    }
  }
});
