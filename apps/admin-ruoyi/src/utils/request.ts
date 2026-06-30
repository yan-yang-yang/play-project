import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import { ElMessage } from "element-plus";
import type { ApiResponse } from "@play/shared";
import { useAuthStore } from "../stores/auth";

const http = axios.create({
  baseURL: "/api/admin",
  timeout: 10000
});

function requestId() {
  return crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

http.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  config.headers.set("x-request-id", requestId());
  if (authStore.accessToken) {
    config.headers.set("Authorization", `Bearer ${authStore.accessToken}`);
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message || "网络异常，请稍后重试";

    if (status === 401) {
      useAuthStore().clearSession();
    }

    const isDevelopmentLogin = import.meta.env.DEV && error.config?.url === "/v1/auth/login";
    if (!isDevelopmentLogin) {
      ElMessage.error(message);
    }
    throw new Error(message);
  }
);

export async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await http.request<ApiResponse<T>>(config);
  if (response.data.code !== 0) {
    const message = response.data.message || "请求失败";
    ElMessage.error(message);
    throw new Error(message);
  }
  return response.data.data;
}
