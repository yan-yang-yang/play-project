import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import { PrismaService } from "../../common/prisma/prisma.service";

@Controller("health")
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get("live")
  live() {
    return {
      code: 0,
      message: "ok",
      data: {
        service: "play-server",
        status: "alive"
      }
    };
  }

  @Get("ready")
  async ready() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        code: 0,
        message: "ok",
        data: {
          service: "play-server",
          status: "ready",
          database: "up"
        }
      };
    } catch {
      throw new ServiceUnavailableException("database is unavailable");
    }
  }
}
