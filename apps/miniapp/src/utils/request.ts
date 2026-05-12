import type { ApiResponse } from "@play/shared";

const API_BASE_URL = "http://localhost:3000/api/app";

export function request<T>(options: UniApp.RequestOptions): Promise<T> {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      url: `${API_BASE_URL}${options.url}`,
      success(response) {
        const body = response.data as ApiResponse<T>;

        if (response.statusCode >= 200 && response.statusCode < 300 && body.code === 0) {
          resolve(body.data);
          return;
        }

        reject(new Error(body.message || "请求失败"));
      },
      fail(error) {
        reject(error);
      }
    });
  });
}
