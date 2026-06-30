import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { AdminTokenPayload } from "./auth.types";

@Injectable()
export class TokenService {
  constructor(private readonly config: ConfigService) {}

  signAccessToken(payload: Omit<AdminTokenPayload, "exp">) {
    const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 2;
    const fullPayload: AdminTokenPayload = { ...payload, exp };
    const encodedHeader = this.base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const encodedPayload = this.base64Url(JSON.stringify(fullPayload));
    const signature = this.sign(`${encodedHeader}.${encodedPayload}`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
  }

  verifyAccessToken(token: string) {
    const [header, payload, signature] = token.split(".");

    if (!header || !payload || !signature) {
      throw new UnauthorizedException("无效的登录凭证");
    }

    const expected = this.sign(`${header}.${payload}`);
    const incomingBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);

    if (
      incomingBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(incomingBuffer, expectedBuffer)
    ) {
      throw new UnauthorizedException("无效的登录凭证");
    }

    let parsed: AdminTokenPayload;
    try {
      parsed = JSON.parse(
        Buffer.from(payload, "base64url").toString("utf8")
      ) as AdminTokenPayload;
    } catch {
      throw new UnauthorizedException("无效的登录凭证");
    }

    if (
      !parsed.sub ||
      !parsed.username ||
      typeof parsed.exp !== "number"
    ) {
      throw new UnauthorizedException("无效的登录凭证");
    }

    if (parsed.exp <= Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException("登录已过期");
    }

    return parsed;
  }

  createRefreshToken() {
    return randomBytes(48).toString("base64url");
  }

  hashToken(token: string) {
    return createHmac("sha256", this.secret).update(token).digest("hex");
  }

  get refreshTokenExpiresAt() {
    return new Date(Date.now() + 1000 * 60 * 60 * 24 * 14);
  }

  private sign(value: string) {
    return createHmac("sha256", this.secret).update(value).digest("base64url");
  }

  private base64Url(value: string) {
    return Buffer.from(value).toString("base64url");
  }

  private get secret() {
    return this.config.getOrThrow<string>("JWT_SECRET");
  }
}
