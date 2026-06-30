import { request } from "../utils/request";

export interface AdminUser {
  id: string;
  email: string;
  username: string;
  displayName: string;
  role: string;
  avatarUrl: string | null;
  status: string;
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  tokenType: "Bearer";
  expiresIn: number;
  user: AdminUser;
}

export function loginAdmin(payload: { username: string; password: string }) {
  return request<LoginResult>({
    url: "/v1/auth/login",
    method: "POST",
    data: payload
  });
}

export function getCurrentAdmin() {
  return request<AdminUser>({
    url: "/v1/auth/me",
    method: "GET"
  });
}

export function logoutAdmin(refreshToken: string) {
  return request<{ success: boolean }>({
    url: "/v1/auth/logout",
    method: "POST",
    data: { refreshToken }
  });
}
