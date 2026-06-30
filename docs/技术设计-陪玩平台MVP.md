# 陪玩平台 MVP 技术设计文档

> 文档版本：v1.0  
> 文档状态：待技术评审  
> 对应 PRD：`docs/PRD-陪玩平台MVP.md`  
> 基础仓库：pnpm Monorepo

## 1. 设计目标

在现有 `uni-app + Vue 3` 小程序、`Vue 3 + Vite` 管理后台和 `NestJS + Prisma + PostgreSQL` 服务端基础上，建设一套可部署、可交易、可履约、可结算、可售后的陪玩平台 MVP。

设计重点：

- 保留现有 Monorepo 和前端页面资产。
- 服务端采用模块化单体，避免 MVP 阶段过早微服务化。
- 订单、支付、退款、结算以状态机和资金账本保证正确性。
- 微信回调、重复提交和异步任务必须幂等。
- 前后端接口契约统一生成。
- 生产环境具备监控、审计、备份、灰度和回滚能力。

## 2. 当前工程评估

### 2.1 可复用资产

- `apps/miniapp` 已包含首页、动态、消息、我的和底部导航原型。
- `apps/admin` 已包含登录、玩家、电竞精英、推荐官、员工和游戏管理页面原型。
- `apps/server` 已完成 NestJS、配置模块、Prisma 服务和 Swagger 基础接入。
- `packages/shared` 已包含用户、订单、支付状态和统一响应类型。
- Docker Compose 已提供 PostgreSQL 和 Redis 本地依赖。

### 2.2 上线前必须修复

- 固定依赖版本，移除生产依赖中的 `latest`。
- 修复服务端 TypeScript 6、`rootDir` 和 Prisma Client 生成问题。
- 建立 Prisma migration 和 seed。
- 将前端静态数据和无鉴权跳转替换为真实 API。
- 补充测试、Lint、CI、日志、异常处理和环境配置校验。
- 小程序 API 地址改为环境变量，后台代理仅用于本地开发。

## 3. 总体架构

```mermaid
flowchart TB
    MP["微信小程序<br/>用户端 + 陪玩师端"] --> LB["HTTPS / WAF / 负载均衡"]
    ADMIN["PC 运营后台"] --> LB
    LB --> API1["NestJS API 实例 A"]
    LB --> API2["NestJS API 实例 B"]
    API1 --> PG["PostgreSQL"]
    API2 --> PG
    API1 --> REDIS["Redis"]
    API2 --> REDIS
    API1 --> OSS["COS / OSS 私有桶"]
    API2 --> OSS
    API1 --> WX["微信登录 / 支付 / 退款"]
    API2 --> WX
    WORKER["NestJS Worker / BullMQ"] --> REDIS
    WORKER --> PG
    WORKER --> WX
    WORKER --> OSS
    API1 --> OBS["日志 / 指标 / 链路 / 告警"]
    API2 --> OBS
    WORKER --> OBS
```

### 3.1 架构选择

采用“模块化单体 API + 独立异步 Worker”：

- 同一 PostgreSQL 数据库保证订单和资金事务一致性。
- NestJS 模块保持领域边界，未来可按负载拆分。
- Worker 处理订单超时、通知、查单、结算和内容审核任务。
- Redis 用于队列、缓存、限流和短期分布式协调。
- 数据库唯一约束和条件更新是最终一致性保障，Redis 锁不是最终保障。

## 4. 仓库结构

```text
apps/
  miniapp/              # uni-app 小程序
  admin/                # Vue 3 PC 管理后台
  server/               # NestJS HTTP API
  worker/               # 可选：独立 NestJS Worker 进程
packages/
  shared/               # 纯 TS 枚举、常量、通用类型
  api-types/            # OpenAPI 生成的前端 DTO 类型
  eslint-config/
  tsconfig/
docs/
infra/
  docker/
  nginx/
  scripts/
```

首版也可以让 Worker 复用 `apps/server` 代码，通过不同启动入口运行，避免复制领域逻辑。

## 5. 技术栈与版本策略

| 领域 | 技术选择 |
| --- | --- |
| 小程序 | uni-app、Vue 3、TypeScript、Pinia、Wot Design Uni |
| PC 后台 | Vue 3、Vite、TypeScript、Pinia、Vue Router、Element Plus |
| 服务端 | Node.js LTS、NestJS、TypeScript、Prisma |
| 数据库 | PostgreSQL 16 |
| 缓存/队列 | Redis 7、BullMQ |
| API | REST、OpenAPI 3 |
| 对象存储 | 腾讯云 COS 或阿里云 OSS，私有桶 |
| 监控 | OpenTelemetry、结构化日志、错误监控、指标告警 |
| 测试 | Vitest、Vue Test Utils、Jest/Supertest、Playwright |

版本策略：

- 生产依赖必须使用明确版本或受控 semver 范围，禁止 `latest`。
- Node.js、pnpm 和 Prisma 版本写入工程配置并在 CI 校验。
- 每月进行依赖安全升级，重大版本通过独立分支验证。
- 锁文件必须提交，生产构建使用冻结锁文件。

## 6. 服务端模块设计

```text
src/modules/
  auth/                 # 微信登录、Token、会话
  users/                # 用户资料、状态、注销
  players/              # 陪玩师资料、审核、状态
  games/                # 分类、游戏
  services/             # 服务项目、陪玩师商品、排班
  orders/               # 订单、状态机、履约记录
  payments/             # 微信支付、回调、查单
  refunds/              # 退款申请、执行、回调
  settlements/          # 收益计算、冻结、解冻
  withdrawals/          # 提现申请、审核、付款
  reviews/              # 评价、评分聚合
  complaints/           # 投诉、证据、仲裁
  favorites/
  contents/             # Banner、文章、动态审核
  notifications/        # 站内信、订阅消息
  uploads/              # 对象存储凭证与文件元数据
  admin-auth/           # 后台登录
  rbac/                 # 角色、权限、数据权限
  audit/                # 操作审计
  health/               # 存活与就绪探针
```

### 6.1 分层约定

每个领域模块尽量使用：

```text
controller       HTTP 参数、身份和响应转换
application      用例编排、事务边界
domain           状态机、策略、领域规则
infrastructure   Prisma、Redis、微信、对象存储适配
dto              输入输出 DTO
```

Controller 不直接调用 Prisma；核心状态变化必须进入应用服务和领域规则。

## 7. 数据模型

## 7.1 用户与身份

### `users`

- `id`
- `status`: active、disabled、cancelled
- `nickname`
- `avatar_url`
- `phone_encrypted`
- `phone_hash`
- `created_at`、`updated_at`

### `wechat_accounts`

- `id`
- `user_id`
- `appid`
- `openid`
- `unionid`
- 唯一索引：`appid + openid`

### `refresh_tokens`

- `id`
- `user_id`
- `token_hash`
- `device_id`
- `expires_at`
- `revoked_at`

Refresh Token 仅保存哈希，不保存明文。

## 7.2 陪玩师

### `player_profiles`

- `id`、`user_id`
- `display_name`、`bio`
- `audit_status`
- `service_status`: offline、online、busy、suspended
- `rating`、`rating_count`、`completed_order_count`
- `created_at`、`updated_at`

### `player_audits`

- `id`、`player_id`
- `snapshot_json`
- `status`: pending、approved、rejected
- `reviewer_id`、`review_note`
- `submitted_at`、`reviewed_at`

### `player_certifications`

- 实名或技能证明文件仅保存受控文件引用。
- 敏感字段加密，后台默认脱敏。

## 7.3 游戏与服务

### `game_categories`

- `id`、`name`、`sort_order`、`status`

### `games`

- `id`、`category_id`、`name`、`icon_asset_id`、`status`

### `service_items`

- `id`、`game_id`
- `name`
- `unit_type`: hour、round、session
- `min_quantity`、`max_quantity`
- `min_price_cent`、`max_price_cent`
- `required_fields_json`
- `status`

### `player_services`

- `id`、`player_id`、`service_item_id`
- `title`、`description`
- `unit_price_cent`
- `status`、`audit_status`
- 唯一约束按业务决定：`player_id + service_item_id`

## 7.4 订单

### `orders`

- `id`、`order_no`
- `user_id`、`player_id`
- `order_status`、`payment_status`、`settlement_status`
- `goods_amount_cent`
- `discount_amount_cent`
- `payable_amount_cent`
- `paid_amount_cent`
- `refunded_amount_cent`
- `platform_fee_cent`
- `player_income_cent`
- `currency`: CNY
- `appointment_at`
- `pay_expire_at`
- `accept_expire_at`
- `version`：乐观锁版本
- `created_at`、`paid_at`、`completed_at`、`updated_at`

约束：

- `order_no` 唯一。
- 所有金额非负。
- `refunded_amount_cent <= paid_amount_cent`。

### `order_items`

保存下单时的不可变快照：

- 游戏、服务项目、陪玩师服务名称。
- 单价、数量、计价单位。
- 佣金规则版本。
- 用户填写的业务字段。

### `order_status_logs`

- `order_id`
- `from_status`、`to_status`
- `operator_type`、`operator_id`
- `reason_code`、`remark`
- `request_id`
- `created_at`

## 7.5 支付与退款

### `payments`

- `id`、`payment_no`、`order_id`
- `channel`: wechat
- `status`
- `amount_cent`
- `out_trade_no`
- `transaction_id`
- `prepay_id`
- `paid_at`
- 唯一索引：`out_trade_no`、非空 `transaction_id`

### `payment_callbacks`

- 回调通知 ID、请求头摘要、解密结果摘要、处理状态。
- 微信通知唯一标识建立唯一索引。
- 敏感原文需加密或按最小化原则存储。

### `refunds`

- `id`、`refund_no`、`order_id`、`payment_id`
- `amount_cent`
- `reason_code`、`reason_text`
- `status`: requested、approved、processing、succeeded、failed、rejected
- `wechat_refund_id`
- `created_at`、`completed_at`

## 7.6 账本、结算与提现

### `wallet_accounts`

- `owner_type`、`owner_id`
- `available_balance_cent`
- `frozen_balance_cent`
- `version`

余额是账本聚合结果，不能通过后台直接编辑。

### `wallet_ledger`

- `account_id`
- `entry_type`
- `amount_cent`：有符号整数
- `available_after_cent`
- `frozen_after_cent`
- `business_type`、`business_id`
- `idempotency_key`
- `created_at`

`business_type + business_id + entry_type` 建立唯一约束，避免重复记账。

### `settlement_orders`

- `order_id`
- `gross_amount_cent`
- `platform_fee_cent`
- `player_income_cent`
- `status`
- `available_at`

### `withdrawal_orders`

- `withdrawal_no`
- `player_id`
- `amount_cent`
- `status`
- `reviewer_id`、`review_note`
- `external_transaction_no`
- `paid_at`

## 7.7 其他业务表

- `reviews`、`review_assets`
- `complaints`、`complaint_evidences`、`complaint_logs`
- `favorites`
- `notifications`、`notification_deliveries`
- `banners`、`articles`、`dynamic_posts`
- `admin_users`、`roles`、`permissions`、关联表
- `operation_audits`
- `file_assets`
- `outbox_events`
- `idempotency_records`

## 8. 状态机设计

## 8.1 订单状态机

```mermaid
stateDiagram-v2
    [*] --> pending_payment
    pending_payment --> pending_accept: 支付成功
    pending_payment --> closed: 支付超时
    pending_payment --> cancelled: 用户取消
    pending_accept --> pending_service: 陪玩师接单
    pending_accept --> cancelled: 拒单/接单超时
    pending_service --> in_service: 确认开始
    pending_service --> disputed: 取消争议
    in_service --> pending_confirmation: 陪玩师申请完成
    in_service --> disputed: 用户投诉
    pending_confirmation --> completed: 用户/系统确认
    pending_confirmation --> disputed: 用户申请售后
    disputed --> completed: 仲裁继续履约或完成
    disputed --> cancelled: 仲裁取消
    completed --> [*]
    cancelled --> [*]
    closed --> [*]
```

订单状态不能直接通过通用更新接口修改。每一个动作必须对应独立命令，例如：

- `payOrder`
- `acceptOrder`
- `startService`
- `requestCompletion`
- `confirmCompletion`
- `cancelOrder`
- `openDispute`

## 8.2 状态更新模板

状态操作必须在数据库事务内完成：

1. 查询并锁定或条件更新目标订单。
2. 验证操作者、当前状态和业务条件。
3. 更新订单状态及版本。
4. 写状态日志。
5. 写业务资金记录（如需要）。
6. 写 Outbox 事件。
7. 提交事务。
8. Worker 消费事件，发送通知或执行外部调用。

## 9. API 设计

## 9.1 统一约定

基础路径：

```text
/api/app/v1/*
/api/admin/v1/*
/api/internal/v1/*
```

统一响应：

```ts
interface ApiResponse<T> {
  code: string;
  message: string;
  data: T;
  requestId: string;
}
```

分页响应：

```ts
interface PageResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}
```

约定：

- HTTP 状态码表达协议层结果，业务码表达具体原因。
- 时间使用 ISO 8601，服务端统一 UTC 存储。
- 金额字段以 `Cent` 结尾，类型为整数。
- 创建订单、支付、退款和提现接口要求 `Idempotency-Key`。
- 所有响应包含 `X-Request-Id`。

## 9.2 小程序 API

```text
POST   /api/app/v1/auth/wechat-login
POST   /api/app/v1/auth/refresh
POST   /api/app/v1/auth/logout
GET    /api/app/v1/me
PATCH  /api/app/v1/me
POST   /api/app/v1/me/cancellation-request

GET    /api/app/v1/home
GET    /api/app/v1/games
GET    /api/app/v1/players
GET    /api/app/v1/players/:id
GET    /api/app/v1/players/:id/services
POST   /api/app/v1/players/:id/favorite
DELETE /api/app/v1/players/:id/favorite

POST   /api/app/v1/orders
GET    /api/app/v1/orders
GET    /api/app/v1/orders/:id
POST   /api/app/v1/orders/:id/cancel
POST   /api/app/v1/orders/:id/payments
GET    /api/app/v1/orders/:id/payment-status
POST   /api/app/v1/orders/:id/confirm

POST   /api/app/v1/orders/:id/refund-requests
POST   /api/app/v1/orders/:id/complaints
POST   /api/app/v1/orders/:id/reviews

POST   /api/app/v1/player/applications
GET    /api/app/v1/player/application
GET    /api/app/v1/player/services
POST   /api/app/v1/player/services
PATCH  /api/app/v1/player/services/:id
PATCH  /api/app/v1/player/availability
GET    /api/app/v1/player/orders
POST   /api/app/v1/player/orders/:id/accept
POST   /api/app/v1/player/orders/:id/reject
POST   /api/app/v1/player/orders/:id/start
POST   /api/app/v1/player/orders/:id/request-completion
GET    /api/app/v1/player/wallet
GET    /api/app/v1/player/wallet/ledger
POST   /api/app/v1/player/withdrawals
GET    /api/app/v1/player/withdrawals

GET    /api/app/v1/notifications
POST   /api/app/v1/notifications/:id/read
```

## 9.3 PC 后台 API

```text
POST   /api/admin/v1/auth/login
POST   /api/admin/v1/auth/refresh
POST   /api/admin/v1/auth/logout
GET    /api/admin/v1/dashboard

GET    /api/admin/v1/users
GET    /api/admin/v1/users/:id
POST   /api/admin/v1/users/:id/disable
POST   /api/admin/v1/users/:id/enable

GET    /api/admin/v1/player-audits
GET    /api/admin/v1/player-audits/:id
POST   /api/admin/v1/player-audits/:id/approve
POST   /api/admin/v1/player-audits/:id/reject

GET    /api/admin/v1/games
POST   /api/admin/v1/games
PATCH  /api/admin/v1/games/:id
GET    /api/admin/v1/service-items
POST   /api/admin/v1/service-items
PATCH  /api/admin/v1/service-items/:id

GET    /api/admin/v1/orders
GET    /api/admin/v1/orders/:id
POST   /api/admin/v1/orders/:id/cancel
POST   /api/admin/v1/orders/:id/remark

GET    /api/admin/v1/refunds
POST   /api/admin/v1/refunds/:id/approve
POST   /api/admin/v1/refunds/:id/reject
GET    /api/admin/v1/complaints
POST   /api/admin/v1/complaints/:id/resolve

GET    /api/admin/v1/settlements
GET    /api/admin/v1/withdrawals
POST   /api/admin/v1/withdrawals/:id/approve
POST   /api/admin/v1/withdrawals/:id/reject
POST   /api/admin/v1/withdrawals/:id/confirm-payment
```

## 10. 认证与授权

## 10.1 小程序认证

1. 小程序调用 `wx.login`。
2. 前端将临时 code 发送给服务端。
3. 服务端向微信换取身份信息。
4. 服务端按 `appid + openid` 查找或创建用户。
5. 签发短期 Access Token 和可轮换 Refresh Token。

建议：

- Access Token 15～30 分钟。
- Refresh Token 7～30 天，并支持轮换和撤销。
- Token 包含最少身份声明，不存放敏感资料。
- 陪玩师资格以数据库实时状态为准，不能只信任 Token 角色。

## 10.2 后台认证

- 密码使用 Argon2id 或 bcrypt 安全哈希。
- 登录失败计数、IP/账号限流和临时锁定。
- 财务、权限等敏感角色建议启用二次验证。
- 后台 Token 与小程序 Token 使用不同签发者和密钥。

## 10.3 RBAC

权限命名示例：

```text
user.read
user.disable
player.audit
order.read
order.cancel
refund.approve
withdrawal.approve
withdrawal.confirm_payment
rbac.manage
audit.read
```

前端菜单控制只改善体验，服务端必须执行最终权限校验。

## 11. 微信支付设计

## 11.1 支付流程

1. 服务端校验订单处于待支付且未过期。
2. 基于订单金额创建支付记录和商户订单号。
3. 调用微信支付下单并返回小程序调起参数。
4. 客户端调起支付。
5. 服务端接收微信回调并完成验签、解密。
6. 使用回调通知 ID 和交易 ID 执行幂等校验。
7. 在事务中更新支付记录、订单和 Outbox 事件。
8. 客户端查询服务端支付状态，不直接信任 `requestPayment` 回调。

## 11.2 退款流程

- 退款先创建内部退款单，再调用微信退款。
- 微信调用超时不代表失败，进入 `processing` 并主动查单。
- 退款成功后在事务中更新累计退款金额和资金账本。
- 全额退款与部分退款采用不同订单后续规则。

## 11.3 对账

- 每日拉取支付和退款账单。
- 使用商户订单号、微信交易号、金额和状态进行核对。
- 差异进入人工处理队列，不自动覆盖内部账本。

## 12. 幂等、并发与一致性

### 12.1 幂等策略

| 场景 | 幂等键 |
| --- | --- |
| 创建订单 | 用户 ID + `Idempotency-Key` |
| 微信支付回调 | 微信通知 ID / 交易 ID |
| 创建退款 | 业务退款号 |
| 订单状态动作 | 订单 ID + 目标动作 + 请求键 |
| 结算入账 | 订单 ID + 账本类型 |
| 提现冻结 | 提现单号 + 账本类型 |

### 12.2 并发控制

- 接单使用带当前状态条件的原子更新。
- 钱包余额使用版本号或行锁保护。
- 预约冲突使用数据库约束和事务内检查。
- Redis 锁可减少并发冲击，但锁失效后数据库仍必须保证正确性。

### 12.3 Outbox

订单事务内写入 `outbox_events`，Worker 轮询或消费后执行：

- 发送站内通知和订阅消息。
- 调度订单超时任务。
- 创建结算任务。
- 更新搜索或缓存数据。

事件处理器必须支持重复消费。

## 13. 缓存与异步任务

### 13.1 Redis 用途

- BullMQ 队列。
- 登录和业务接口限流。
- 首页、游戏分类等低频配置缓存。
- 短期验证码或一次性凭证。
- 防重复提交辅助锁。

不在 Redis 中保存唯一业务事实或最终余额。

### 13.2 任务队列

- 关闭超时未支付订单。
- 取消接单超时订单并发起退款。
- 待验收订单超时确认。
- 结算冻结期到期处理。
- 支付、退款状态主动查询。
- 订阅消息发送。
- 图片内容审核。
- 每日支付和退款对账。

所有延迟任务执行前必须再次检查数据库状态。

## 14. 文件与内容安全

- 客户端向服务端申请短期上传凭证。
- 文件上传至私有对象存储桶。
- `file_assets` 保存业务归属、哈希、MIME、大小和审核状态。
- 服务端校验文件类型、大小和业务权限。
- 身份资料使用独立目录、独立权限和更短访问凭证。
- 公开展示前执行文本、图片内容安全检测。
- 被删除内容采用软删除和审计保留策略。

## 15. 前端工程设计

## 15.1 小程序

建议目录：

```text
src/
  api/
  components/
  composables/
  pages/
  subpackages/
    player/
    order/
    profile/
  stores/
  utils/
  types/
```

要求：

- 主包仅保留首页、消息、我的等入口，订单和陪玩师功能使用分包。
- API 基础地址按开发、预发布、生产环境注入。
- Request 拦截器注入 Token、Request ID 和客户端版本。
- 统一处理 Token 刷新、业务错误、网络重试和登录失效。
- 支付、下单等写请求不进行盲目自动重试。
- 页面展示状态来自服务端枚举映射。

## 15.2 PC 后台

建议目录：

```text
src/
  api/
  components/
  layouts/
  router/
  stores/
  views/
  permissions/
  types/
```

要求：

- 页面按路由懒加载，降低当前超大首包。
- 登录信息持久化并支持安全刷新。
- 路由守卫加载当前用户权限和动态菜单。
- 表格筛选条件可序列化到 URL，便于返回和分享内部链接。
- 危险操作使用确认框并要求填写原因。
- 金额和敏感资料通过统一组件格式化和脱敏。

## 15.3 接口类型

- 服务端 DTO 和 Swagger 作为接口真相来源。
- CI 生成 `packages/api-types`。
- 如果生成结果变化但未提交，CI 失败。
- 共享包不得依赖 Node.js 专属 API，确保小程序可编译。

## 16. 安全设计

- 全链路 HTTPS。
- CORS 仅允许生产后台域名。
- Helmet、安全响应头和合理的 CSP。
- DTO 白名单校验，拒绝未知字段。
- ORM 参数化查询，禁止拼接 SQL。
- 输出编码和富文本白名单防止 XSS。
- 登录、支付、退款、投诉和提现限流。
- 管理员、财务操作记录 IP、设备、操作者和变更摘要。
- 手机号、实名资料等字段加密存储并建立不可逆检索哈希。
- 密钥进入云密钥管理或部署平台 Secret，不进入仓库。
- 生产环境关闭公开 Swagger，或限制为内网访问。
- 定期执行依赖漏洞扫描、权限审计和备份恢复演练。

## 17. 可观测性

### 17.1 日志

结构化 JSON 日志至少包含：

- `timestamp`
- `level`
- `service`
- `environment`
- `requestId`
- `userId` 或 `adminUserId`（可选、脱敏）
- `route`
- `latencyMs`
- `errorCode`

禁止记录 Token、身份证、支付密钥和完整手机号。

### 17.2 指标

- HTTP QPS、P50/P95/P99、错误率。
- 数据库连接池、慢查询、事务失败。
- Redis 连接、内存和队列积压。
- 支付回调成功率、退款失败数。
- 超时订单数、接单率和提现失败数。

### 17.3 告警

- API 错误率或延迟异常。
- 支付回调连续失败。
- 队列长时间积压。
- 数据库或 Redis 不可用。
- 对账出现资金差异。
- 生产发布后关键指标明显回退。

## 18. 部署与环境

## 18.1 环境

```text
development   本地开发
testing       自动化测试
staging       微信及支付验收、上线前回归
production    正式环境
```

不同环境使用独立数据库、Redis、对象存储路径、微信配置和密钥。

## 18.2 生产拓扑

- 至少两个无状态 API 实例。
- 至少一个独立 Worker，可按队列积压横向扩容。
- 云 PostgreSQL 开启自动备份和时间点恢复。
- Redis 采用高可用或托管实例。
- 管理后台静态资源部署 CDN。
- 负载均衡执行 TLS 终止和健康检查。

健康检查拆分：

- `/health/live`：进程存活，不依赖数据库。
- `/health/ready`：检查数据库、Redis 等必要依赖。

## 18.3 发布

1. CI 完成 Lint、类型检查、单元测试、集成测试和构建。
2. 生成不可变镜像和版本号。
3. 数据库 migration 使用独立受控任务执行。
4. 先部署 Worker 兼容版本，再灰度 API。
5. 执行冒烟测试和关键指标观察。
6. 异常时回滚应用；数据库变更必须向前兼容，避免依赖破坏性回滚。

## 19. 测试策略

### 19.1 单元测试

- 订单状态机。
- 金额和佣金计算。
- 退款资格判断。
- 结算冻结与解冻。
- 权限策略。

### 19.2 集成测试

- PostgreSQL 真实事务和唯一约束。
- 支付回调验签适配器使用官方样例或沙箱数据。
- 重复回调、重复退款、重复提现。
- 并发接单与并发余额扣减。

### 19.3 E2E

- 微信登录后的用户主流程。
- 创建订单到支付成功。
- 陪玩师接单、开始、完成和用户确认。
- 退款、投诉和后台审核。
- 提现申请和财务确认。
- 后台越权和数据隔离。

### 19.4 上线前专项测试

- 安全测试。
- 压力和容量测试。
- 数据库备份恢复演练。
- 微信支付回调和断网重试测试。
- 灰度、回滚和告警演练。

## 20. CI/CD 质量门禁

每个合并请求必须通过：

```text
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
prisma validate
prisma migrate diff / migration check
OpenAPI 类型一致性检查
依赖安全扫描
```

生产发布额外要求：

- staging E2E 通过。
- migration 审核通过。
- 变更日志和回滚方案齐全。
- 涉及支付、退款、结算的改动由至少两人审核。

## 21. 实施里程碑

### M1：工程基线（1～2 周）

- 修复构建、固定版本、配置校验。
- Prisma migration、seed、日志、异常处理。
- CI、测试框架、开发及预发布环境。

### M2：身份与商品（2～3 周）

- 微信登录、后台登录、RBAC。
- 用户、陪玩师申请与审核。
- 游戏、服务项目、陪玩师服务配置。

### M3：订单与支付（3～4 周）

- 下单、金额计算、微信支付和回调。
- 接单、开始、完成、验收和通知。
- 订单后台查询及处理。

### M4：售后与结算（2～3 周）

- 退款、投诉和仲裁。
- 收益账本、结算冻结、提现审核。
- 支付退款对账。

### M5：上线准备（1～2 周）

- 内容安全、监控告警、安全与压力测试。
- 协议、隐私、资质及微信提审材料复核。
- 灰度发布和回滚演练。

## 22. MVP 技术决策

- 使用模块化单体，不拆微服务。
- 不自建完整 IM，优先使用订单留言、客服或第三方服务。
- 不上线用户充值余额，避免扩大资金和合规复杂度。
- 陪玩师收益采用内部账本，提现由受控流程执行。
- 是否启用微信分账取决于最终商户模式和资质审核结果。
- 订单、支付、退款、账本数据禁止硬删除。
- 所有资金相关能力以可重放、可对账、可审计为设计标准。

## 23. 提审前外部依赖复核

以下内容可能随微信平台和监管要求变化，正式开发联调及提审前必须基于官方最新规则确认：

- 小程序允许的服务类目及陪玩业务资质。
- 微信登录、手机号授权和隐私保护接口要求。
- 微信支付商户模式、退款和分账能力。
- 交易投诉、订单发货或履约信息要求。
- 订阅消息模板和调用限制。
- 内容安全接口、未成年人保护和个人信息处理要求。

