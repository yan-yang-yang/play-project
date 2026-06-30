import { randomUUID } from "node:crypto";
import { Injectable, type NestMiddleware } from "@nestjs/common";

export interface RequestWithId {
  headers: Record<string, string | string[] | undefined>;
  requestId: string;
}

interface ResponseWithHeaders {
  setHeader(name: string, value: string): void;
}

type NextFunction = () => void;

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(request: RequestWithId, response: ResponseWithHeaders, next: NextFunction) {
    const header = request.headers["x-request-id"];
    const incomingId = (Array.isArray(header) ? header[0] : header)?.trim();
    request.requestId = incomingId || randomUUID();
    response.setHeader("x-request-id", request.requestId);
    next();
  }
}
