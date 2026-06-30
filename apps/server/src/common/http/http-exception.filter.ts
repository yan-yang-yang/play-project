import {
  ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus
} from "@nestjs/common";
import type { RequestWithId } from "./request-id.middleware";

interface HttpResponse {
  status(statusCode: number): HttpResponse;
  json(body: unknown): void;
}

interface ErrorPayload {
  statusCode?: number;
  message?: string | string[];
  error?: string;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const request = context.getRequest<RequestWithId>();
    const response = context.getResponse<HttpResponse>();
    const isHttpException = exception instanceof HttpException;
    const status = isHttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const payload = isHttpException ? exception.getResponse() : undefined;
    const normalized = this.normalizePayload(payload, status);

    response.status(status).json({
      code: status * 100,
      message: normalized.message,
      data: null,
      requestId: request.requestId
    });
  }

  private normalizePayload(payload: string | object | undefined, status: number) {
    if (typeof payload === "string") {
      return { message: payload };
    }

    if (payload && typeof payload === "object") {
      const errorPayload = payload as ErrorPayload;
      const message = Array.isArray(errorPayload.message)
        ? errorPayload.message.join("; ")
        : errorPayload.message;

      if (message) {
        return { message };
      }
    }

    return {
      message: status === HttpStatus.INTERNAL_SERVER_ERROR ? "服务器内部错误" : "请求失败"
    };
  }
}
