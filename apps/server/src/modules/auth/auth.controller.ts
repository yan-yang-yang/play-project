import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import { RefreshTokenDto } from "./dto/refresh-token.dto";
import type { ClientRequestMeta } from "./auth.types";

interface RequestLike {
  requestId?: string;
  ip?: string;
  headers: Record<string, string | string[] | undefined>;
}

@Controller("admin/v1/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  async login(@Body() body: LoginDto, @Req() request: RequestLike) {
    return this.success(await this.authService.login(body.username, body.password, this.meta(request)));
  }

  @Post("refresh")
  async refresh(@Body() body: RefreshTokenDto, @Req() request: RequestLike) {
    return this.success(await this.authService.refresh(body.refreshToken, this.meta(request)));
  }

  @Post("logout")
  async logout(@Body() body: Partial<RefreshTokenDto>, @Req() request: RequestLike) {
    return this.success(await this.authService.logout(body.refreshToken, this.meta(request)));
  }

  @Get("me")
  async me(@Req() request: RequestLike) {
    const token = this.getBearerToken(request);
    return this.success(await this.authService.getMe(token));
  }

  private success<T>(data: T) {
    return {
      code: 0,
      message: "ok",
      data
    };
  }

  private meta(request: RequestLike): ClientRequestMeta {
    return {
      requestId: request.requestId,
      ip: request.ip,
      headers: request.headers
    };
  }

  private getBearerToken(request: RequestLike) {
    const authorization = request.headers.authorization;
    const value = Array.isArray(authorization) ? authorization[0] : authorization;

    return value?.startsWith("Bearer ") ? value.slice(7) : "";
  }
}
