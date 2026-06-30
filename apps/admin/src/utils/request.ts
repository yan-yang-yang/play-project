import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import { ElMessage } from "element-plus";
import type { ApiResponse } from "@play/shared";
import { useAuthStore } from "@/stores/auth";

const http = axios.create({
  baseURL: "/api/admin",
  timeout: 10000
});

export class RequestError extends Error {
  code: number;
  requestId?: string;
  status?: number;

  constructor(message: string, options: { code: number; requestId?: string; status?: number }) {
    super(message);
    this.name = "RequestError";
    this.code = options.code;
    this.requestId = options.requestId;
    this.status = options.status;
  }
}

function createRequestId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

http.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  config.headers.set("x-request-id", createRequestId());

  if (authStore.token) {
    config.headers.set("Authorization", `Bearer ${authStore.token}`);
  }

  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse<unknown>>) => {
    const status = error.response?.status;
    const body = error.response?.data;
    const message = body?.message || error.message || "网络异常，请稍后重试";
    const requestId = body?.requestId || error.response?.headers["x-request-id"];

    if (status === 401) {
      useAuthStore().clearSession();
    }

    ElMessage.error(requestId ? `${message}（请求ID：${requestId}）` : message);

    throw new RequestError(message, {
      code: body?.code || status || -1,
      requestId,
      status
    });
  }
);

export async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await http.request<ApiResponse<T>>(config);
  const body = response.data;

  if (body.code !== 0) {
    const requestId = body.requestId || response.headers["x-request-id"];
    const message = body.message || "请求失败";
    ElMessage.error(requestId ? `${message}（请求ID：${requestId}）` : message);
    throw new RequestError(message, {
      code: body.code,
      requestId,
      status: response.status
    });
  }

  return body.data;
}

export { http };
