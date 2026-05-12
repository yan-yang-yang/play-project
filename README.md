# 陪玩小程序 Monorepo

基于技术方案创建的基础工程骨架，包含三个应用：

- `apps/miniapp`：uni-app + Vue 3 小程序
- `apps/admin`：Vue 3 + Vite 后台管理系统
- `apps/server`：NestJS + Prisma + PostgreSQL 后端服务

## 本地开发

```bash
pnpm install
pnpm dev:server
pnpm dev:admin
pnpm dev:miniapp
```

## 目录说明

```text
apps/
  miniapp/
  admin/
  server/
packages/
  shared/
  api-types/
  tsconfig/
  eslint-config/
docs/
```

## 环境变量

复制 `.env.example` 为 `.env`，并按本地环境调整数据库、Redis 和 JWT 配置。
