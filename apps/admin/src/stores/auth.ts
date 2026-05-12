import { defineStore } from "pinia";

interface AuthState {
  token: string;
  username: string;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    token: "",
    username: ""
  }),
  actions: {
    setSession(token: string, username: string) {
      this.token = token;
      this.username = username;
    },
    clearSession() {
      this.token = "";
      this.username = "";
    }
  }
});
