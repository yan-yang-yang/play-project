import { defineStore } from "pinia";
import { UserRole } from "@play/shared";

interface UserState {
  token: string;
  role: UserRole;
}

export const useUserStore = defineStore("user", {
  state: (): UserState => ({
    token: "",
    role: UserRole.User
  }),
  actions: {
    setToken(token: string) {
      this.token = token;
    },
    switchRole(role: UserRole) {
      this.role = role;
    }
  }
});
