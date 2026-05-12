import axios, { type AxiosRequestConfig } from "axios";
import type { ApiResponse } from "@play/shared";

const http = axios.create({
  baseURL: "/api/admin",
  timeout: 10000
});

export async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await http.request<ApiResponse<T>>(config);
  const body = response.data;

  if (body.code !== 0) {
    throw new Error(body.message || "请求失败");
  }

  return body.data;
}
