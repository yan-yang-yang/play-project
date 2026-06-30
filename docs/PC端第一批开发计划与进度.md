# 星伴 PC 端第一批开发计划与进度

> 文档版本：v1.4  
> 创建日期：2026-06-24  
> 当前状态：B1 待验收，B2 进行中，B3 进行中，B4 进行中（若依前端平行迁移）  
> 关联文档：[陪玩平台 MVP PRD](./PRD-陪玩平台MVP.md) / [陪玩平台 MVP 技术设计](./技术设计-陪玩平台MVP.md)

## 1. 文档用途

本文档是 PC 端第一批开发的执行基线和持续进度记录。后续开发以前后端闭环为单位推进，每完成一个可验收模块，应同时更新：

- 模块状态和完成日期。
- 实际完成的前端页面、后端接口和数据库变更。
- 自动化测试及人工验收结果。
- 遗留问题、风险和下一步任务。
- 文档底部的每日开发日志。

如果代码实现与本文档不一致，以最新评审结论为准，并在同一次变更中同步修订本文档。

## 2. 第一批开发目标

第一批不追求覆盖全部运营后台，而是先建立一条可复用、可登录、可授权、可查询、可审核的 PC 管理基础链路：

```text
后台登录 → 权限校验 → 工作台 → 陪玩师列表 → 入驻审核
→ 游戏与服务配置 → 订单查询与详情 → 操作审计
```

第一批完成后应具备：

1. 真实后台登录和安全退出。
2. 基于角色和权限的菜单、路由、按钮控制。
3. 可用的统一后台布局和基础业务组件。
4. 工作台真实统计数据。
5. 陪玩师入驻审核闭环。
6. 游戏、服务项目和陪玩师服务管理。
7. 订单列表、订单详情和履约时间线。
8. 所有敏感操作可审计。

## 3. 范围与优先级

| 编号 | 模块 | 优先级 | 前端 | 后端 | 当前状态 |
| --- | --- | --- | --- | --- | --- |
| B1 | 工程基线与公共组件 | P0 | 待验收 | 待验收 | 待验收 |
| B2 | 后台登录与会话 | P0 | 进行中 | 进行中 | 进行中 |
| B3 | RBAC 权限系统 | P0 | 待开发 | 进行中 | 进行中 |
| B4 | PC 全局布局与导航 | P0 | 进行中 | 不适用 | 进行中 |
| B5 | 工作台 | P1 | 待开发 | 待开发 | 未开始 |
| B6 | 陪玩师列表与入驻审核 | P0 | 待开发 | 待开发 | 未开始 |
| B7 | 游戏与服务项目管理 | P0 | 待开发 | 待开发 | 未开始 |
| B8 | 订单列表与详情 | P0 | 待开发 | 待开发 | 未开始 |
| B9 | 操作审计日志 | P1 | 待开发 | 待开发 | 未开始 |

状态统一使用：`未开始`、`进行中`、`待验收`、`已完成`、`阻塞`。

## 4. 模块详细设计

## B1. 工程基线与公共组件

### 前端

- 固定 Vue、Element Plus、Axios、TypeScript 等依赖版本，移除 `latest`。
- 建立后台设计 Token：颜色、字体、间距、圆角、阴影和状态色。
- 建立统一组件：
  - `PageHeader`
  - `FilterForm`
  - `DataTable`
  - `StatusTag`
  - `ConfirmDialog`
  - `EmptyState`
  - `ErrorState`
  - `MoneyText`
  - `SensitiveText`
- 统一请求错误、加载状态和业务错误提示。
- 页面路由改为懒加载。

### 后端

- 修复 TypeScript、Prisma Client 和服务端构建。
- 固定服务端依赖版本。
- 建立环境变量校验、统一异常过滤器和 Request ID。
- 建立 Prisma migration 和开发 seed。
- 增加 `/health/live` 与 `/health/ready`。

### 验收标准

- 全仓类型检查和构建通过。
- 前后端均可在本地启动。
- 公共组件存在 Story/Demo 页面或明确的页面使用样例。
- 服务端错误响应包含统一业务码和 Request ID。

### 2026-06-24 实际进度

已完成：

- 根目录声明 Node.js `>=22`、pnpm `>=10`，固定包管理器版本。
- 固定 Admin 和 Server 的直接依赖版本，移除这两个应用中的 `latest`。
- 接入 Prisma 7 PostgreSQL Adapter，新增 `prisma.config.ts`，Prisma Client 已可生成。
- 修复服务端 TypeScript `Node16` 模块解析、`rootDir` 和增量构建缓存导致的缺失 JS 文件问题。
- 新增环境变量校验，覆盖 `NODE_ENV`、`PORT`、`DATABASE_URL`、`JWT_SECRET` 和 CORS 白名单。
- 新增全局异常响应、Request ID 中间件以及生产环境 Swagger 限制。
- 健康检查拆分为 `/api/health/live` 和 `/api/health/ready`。
- 新增初始 Prisma migration 和本地开发 seed。
- 建立 PC 端设计 Token。
- 新增 `PageHeader`、`FilterForm`、`DataTable`、`StatusTag`、`ConfirmDialog`、`EmptyState`、`ErrorState`、`MoneyText`、`SensitiveText` 公共组件。
- PC 端页面路由改为异步懒加载，保留原有页面内容。
- 更新 `.env.example` 配置示例和 pnpm 锁文件。

验证结果：

- Prisma schema validate：通过。
- Prisma Client generate：通过。
- Server TypeScript 类型检查：通过。
- Admin TypeScript 类型检查：通过。
- Server production build：通过，确认输出 `dist/main.js`。
- Admin production build：通过。
- 服务端能够完成 NestJS 模块初始化及健康检查路由注册。

尚未完成：

- 当前受限执行环境禁止监听本地端口，启动至 `listen` 阶段返回 `EPERM`，未完成 HTTP 探针请求验证。
- migration 和 seed 尚未在真实 PostgreSQL 实例执行。
- 公共组件尚未接入实际业务页面或独立 Demo 页面。
- 统一请求错误展示、自动化测试和正式 Lint 规则尚未完成。
- Admin 首包仍有体积警告；路由懒加载已经完成，后续继续拆分 Element Plus/vendor chunk。

### 2026-06-25 实际进度

今日任务：

1. 收口 B1 工程基线，补齐公共组件可验收样例。
2. 统一 Admin 请求层错误处理，为 B2 登录会话做前置准备。
3. 保持不改动既有业务页面核心内容，避免覆盖已有 PC 原型改动。

已完成：

- 新增 `/system/component-demo` 后台组件验收页，用于集中验证：
  - `PageHeader`
  - `FilterForm`
  - `DataTable`
  - `StatusTag`
  - `ConfirmDialog`
  - `EmptyState`
  - `ErrorState`
  - `MoneyText`
  - `SensitiveText`
- 将 `/system` 路由重定向到组件验收页，形成 B1 公共组件 Demo 入口。
- Admin 请求层新增：
  - 每次请求自动写入 `x-request-id`。
  - 已登录时自动写入 `Authorization: Bearer <token>`。
  - 统一业务错误和 HTTP 错误提示。
  - 401 响应自动清理本地会话。
  - 抛出结构化 `RequestError`，保留 `code`、`status` 和 `requestId`。
- Admin 会话 Store 增加本地持久化，刷新页面后可恢复 token 和用户名。
- 共享 `ApiResponse<T>` 增加可选 `requestId` 字段，对齐后端统一异常响应。

验证结果：

- Server TypeScript 类型检查：通过。
- Admin TypeScript 类型检查：通过。
- Admin production build：通过。
- Admin 构建仍存在既有大包体积警告和 `@vueuse/core` PURE 注释警告，暂不影响产物生成。

剩余验收项：

- 仍需在可监听本地端口的环境完成 HTTP 冒烟验证。
- 仍需在真实 PostgreSQL 上执行 migration 和 seed。
- B1 可进入待验收；若本地环境验证通过，即可标记为已完成并正式进入 B2。

## B2. 后台登录与会话

### 前端

- 登录表单校验、提交状态和错误提示。
- 登录成功后获取当前管理员信息。
- Access Token 自动注入请求。
- Refresh Token 续期和并发刷新保护。
- 退出登录、登录过期跳转和来源页面回跳。
- 顶部栏展示真实姓名、角色和头像占位。

### 后端

- `admin_users`、`refresh_tokens` 数据模型。
- 密码安全哈希和登录失败限制。
- 登录、刷新、退出、当前用户接口。
- 禁用账号不能登录，已登录会话可撤销。
- 登录成功、失败和退出写安全日志。

### API

```text
POST /api/admin/v1/auth/login
POST /api/admin/v1/auth/refresh
POST /api/admin/v1/auth/logout
GET  /api/admin/v1/auth/me
```

### 验收标准

- 错误密码不会进入后台。
- Token 过期可正常刷新，刷新失败返回登录页。
- 禁用账号立即失去后台访问权限。
- 未登录访问受保护路由会跳转登录页。

### 2026-06-25 实际进度

今日任务：

1. 建立后台管理员登录所需的数据模型。
2. 打通登录、刷新、退出和当前用户接口的第一版后端闭环。
3. 将 PC 登录页从静态跳转改为调用真实登录接口。

已完成：

- 新增 Prisma 模型：
  - `AdminUser`
  - `RefreshToken`
  - `SecurityLog`
- 新增 migration：`20260625000100_admin_auth`。
- Seed 增加本地超级管理员账号：
  - 登录名：`admin`
  - 邮箱：`admin@play.local`
  - 初始密码：`Admin@123456`
- 新增后端 Auth 模块：
  - `POST /api/admin/v1/auth/login`
  - `POST /api/admin/v1/auth/refresh`
  - `POST /api/admin/v1/auth/logout`
  - `GET /api/admin/v1/auth/me`
- 登录安全能力第一版：
  - 密码使用 Node.js 内置 `scrypt` 哈希。
  - 登录失败写入安全日志。
  - 密码连续错误 5 次临时锁定 15 分钟。
  - 禁用账号禁止登录。
  - Refresh Token 入库前做 HMAC 哈希。
  - 刷新令牌使用后立即吊销并签发新会话。
- PC 登录页改为调用真实登录接口，登录成功后保存 access token、refresh token、用户名、展示名和角色。
- PC 登录页增加仅开发环境生效的 mock 登录兜底：当后端或数据库未启动时，可使用 `admin / Admin@123456` 进入后台查看页面；生产构建不启用该兜底。
- 顶部栏改为展示当前会话中的展示名和角色，不再硬编码“王智慧1/俱乐部员工”。

验证结果：

- Prisma schema validate：通过。
- Prisma Client generate：通过。
- Server TypeScript 类型检查：通过。
- Server production build：通过。
- Admin TypeScript 类型检查：通过。
- 开发环境模拟登录：通过，可进入 `/home`、`/user/players` 和 `/system/component-demo`。

尚未完成：

- 前端路由守卫、登录过期跳转和来源页面回跳尚未完成。
- Access Token 自动刷新和并发刷新保护尚未完成。
- 退出登录按钮尚未接入顶部栏。
- Auth 接口尚未在真实 PostgreSQL 和可监听端口环境完成 HTTP 冒烟验证。
- B2 仍保持“进行中”。

## B3. RBAC 权限系统

### 前端

- 根据当前管理员权限生成菜单。
- 路由守卫拦截无权页面。
- 权限指令或组件控制敏感按钮。
- 无权限页面和无权限操作使用统一反馈。

### 后端

- `roles`、`permissions`、`admin_user_roles`、`role_permissions`。
- 实现 JWT 身份守卫和权限守卫。
- 初始化超级管理员、运营、客服、财务角色。
- 服务端进行最终权限判定，禁止只依赖前端隐藏。

### 第一批权限

```text
dashboard.read
player.read
player.audit
user.read
admin.read
game.read
game.manage
order.read
order.remark
settlement.read
finance.read
gift.read
club.read
content.read
system.user.read
system.role.read
system.role.manage
audit.read
```

### 验收标准

- 不同角色看到不同菜单和按钮。
- 直接访问无权 URL 返回 403。
- 直接调用无权 API 返回 403。

### 2026-06-29 后端实际进度

已完成：

- 新增 Prisma RBAC 数据模型：
  - `AdminRole`
  - `AdminPermission`
  - `AdminUserRole`
  - `AdminRolePermission`
  - `AdminMenu`
- 保留 `AdminUser.role` 兼容字段，新增多角色关联，避免破坏已有登录数据。
- 新增 migration：`20260629000100_admin_rbac`，当前只生成 SQL 文件，尚未连接或修改云 PostgreSQL。
- Seed 增加：
  - 超级管理员、运营、客服、财务四个系统角色。
  - 第一批 18 个后台权限。
  - 若依后台对应的工作台、用户、游戏、交易、运营和系统菜单树。
  - 默认 `admin` 账号与超级管理员角色关联。
- 新增 JWT 后台身份守卫：
  - 校验 Bearer Token。
  - 加载当前有效管理员、角色和权限。
  - 禁用账号无法继续访问受保护接口。
- 新增权限装饰器和权限守卫，受保护接口权限不足时返回 403。
- 新增后台动态导航与 RBAC 只读接口：

```text
GET /api/admin/v1/navigation
GET /api/admin/v1/rbac/roles
GET /api/admin/v1/rbac/permissions
```

- `navigation` 返回当前管理员、角色、权限和按权限过滤后的菜单树。
- Token 解析增加非法 Payload 防护，错误凭证统一返回 401。

验证结果：

- Prisma schema validate：通过。
- Prisma Client generate：通过。
- Seed TypeScript 独立类型检查：通过。
- Server TypeScript 类型检查：通过。
- Server production build：通过。
- 验证过程使用本地占位 `DATABASE_URL`，没有连接、创建或修改任何数据库。

尚未完成：

- migration 和 seed 尚未在 PostgreSQL 执行。
- 角色新增、编辑、授权及管理员分配角色接口尚未开发。
- 若依前端仍使用本地菜单，尚未切换到 `/api/admin/v1/navigation`。
- 缺少真实数据库下的 401、403 和不同角色菜单集成测试。

## B4. PC 全局布局与导航

### 前端

- 重构现有侧栏信息架构。
- 一级导航首批包含：工作台、陪玩师中心、游戏与服务、订单中心、员工与权限、操作审计。
- 支持侧栏收起、面包屑、通知入口、用户菜单和退出。
- 移除硬编码日期、姓名、角色和不可用装饰操作。
- 支持 1280px 及以上常见后台分辨率。
- 保持“星伴”紫蓝品牌体系，PC 端视觉克制、专业。

### 验收标准

- 菜单与路由配置只有一个事实来源。
- 刷新页面后正确恢复当前菜单状态。
- 侧栏收起、面包屑和退出登录可用。

## B5. 工作台

### 前端

- 今日支付订单、GMV、退款金额。
- 待审核陪玩师、待处理投诉、待审核提现。
- 7/30 日订单与 GMV 趋势。
- 待办事项快捷入口。
- 加载、空数据和接口失败状态。

### 后端

- 工作台聚合查询服务。
- 明确自然日和时区口径。
- 对高频统计结果使用短时缓存。

### API

```text
GET /api/admin/v1/dashboard/summary
GET /api/admin/v1/dashboard/trends?range=7d
GET /api/admin/v1/dashboard/todos
```

### 验收标准

- 指标与数据库抽样结果一致。
- 点击待办卡片可进入带筛选条件的业务列表。

## B6. 陪玩师列表与入驻审核

### 前端

- 陪玩师列表、搜索、筛选、分页。
- 状态包括待审核、已通过、已驳回、已封禁。
- 陪玩师详情抽屉或独立详情页。
- 审核详情展示基础资料、实名资料、技能证明和历史审核记录。
- 审核通过、驳回弹窗；驳回必须填写原因。
- 手机号、实名资料默认脱敏。

### 后端

- 完善 `player_profiles`、`player_audits`、`player_certifications`。
- 陪玩师分页查询和详情。
- 审核状态机和重复审核防护。
- 审核操作写状态日志、操作审计和通知事件。
- 敏感文件使用短期签名地址和访问审计。

### API

```text
GET  /api/admin/v1/players
GET  /api/admin/v1/players/:id
GET  /api/admin/v1/player-audits
GET  /api/admin/v1/player-audits/:id
POST /api/admin/v1/player-audits/:id/approve
POST /api/admin/v1/player-audits/:id/reject
POST /api/admin/v1/players/:id/disable
POST /api/admin/v1/players/:id/enable
```

### 验收标准

- 列表查询、筛选和分页真实可用。
- 同一审核单不能重复处理。
- 审核结果可追溯到操作者和时间。
- 审核通过后陪玩师获得相应业务资格。

## B7. 游戏与服务项目管理

### 前端

- 游戏分类列表和增删改查。
- 游戏列表、封面、状态和排序。
- 服务项目列表、计价单位、数量范围和价格范围。
- 上下架和批量操作。
- 新增编辑表单校验和危险操作确认。

### 后端

- `game_categories`、`games`、`service_items` 数据模型。
- 分类、游戏和服务项目 CRUD。
- 唯一性、引用关系和上下架规则校验。
- 已被历史订单使用的数据不可物理删除。
- 变更写操作审计。

### API

```text
GET/POST       /api/admin/v1/game-categories
GET/PATCH      /api/admin/v1/game-categories/:id
GET/POST       /api/admin/v1/games
GET/PATCH      /api/admin/v1/games/:id
GET/POST       /api/admin/v1/service-items
GET/PATCH      /api/admin/v1/service-items/:id
POST           /api/admin/v1/games/:id/publish
POST           /api/admin/v1/games/:id/unpublish
```

### 验收标准

- 后台配置可被小程序只读接口正确获取。
- 下架游戏和服务不会出现在新的下单入口。
- 历史订单快照不受商品修改影响。

## B8. 订单列表与详情

### 前端

- 按订单号、用户、陪玩师、状态、支付方式和时间筛选。
- 支持分页、列设置和受控导出入口。
- 订单详情展示：订单摘要、双方信息、商品快照、金额、支付、履约时间线、退款及内部备注。
- 第一批只提供查询和内部备注，不直接开放任意状态修改。

### 后端

- 完善 `orders`、`order_items`、`order_status_logs`、`payments`。
- 后台订单分页查询和详情聚合。
- 敏感字段按权限脱敏。
- 添加后台内部备注并写审计日志。

### API

```text
GET  /api/admin/v1/orders
GET  /api/admin/v1/orders/:id
POST /api/admin/v1/orders/:id/remarks
```

### 验收标准

- 列表与详情金额、状态一致。
- 时间线覆盖订单全部状态变化。
- 普通客服不能看到未授权的敏感财务和实名字段。

## B9. 操作审计日志

### 前端

- 按操作者、模块、动作、对象和时间查询。
- 展示 Request ID、操作结果、IP 和变更摘要。
- 敏感数据在变更前后快照中脱敏。

### 后端

- `operation_audits` 数据模型。
- 统一审计服务或拦截器。
- 登录、权限、审核、上下架、备注等第一批写操作全部接入。
- 审计记录禁止通过普通后台接口修改和删除。

### API

```text
GET /api/admin/v1/audits
GET /api/admin/v1/audits/:id
```

### 验收标准

- 第一批所有敏感写操作均可按业务对象追踪。
- 审计日志不会记录密码、Token 或完整实名信息。

## 5. 推荐开发顺序

每次只推进一个可闭环模块：

1. B1 工程基线与公共组件。
2. B2 后台登录与会话。
3. B3 RBAC 权限系统。
4. B4 PC 全局布局与导航。
5. B6 陪玩师列表与入驻审核。
6. B7 游戏与服务项目管理。
7. B8 订单列表与详情。
8. B5 工作台。
9. B9 操作审计日志完整查询页。

工作台后置是因为它依赖其他业务数据；审计底层能力应从 B2 开始接入，但完整查询页面可以后置。

## 6. 每个模块的完成定义（Definition of Done）

模块只有同时满足以下条件才能标记为“已完成”：

- 前端页面接入真实 API，无硬编码核心业务数据。
- 后端 DTO、权限、业务校验和异常码完成。
- 数据库 migration 和必要 seed 完成。
- 正常、空数据、加载、失败和无权限状态完成。
- 单元或集成测试覆盖核心业务规则。
- 前端类型检查、后端类型检查和相关构建通过。
- 对应 API 和关键业务规则文档已更新。
- 本文档的模块状态、完成内容和遗留问题已更新。
- 未覆盖用户已有且无关的工作区改动。

## 7. 每晚开发执行规则

每次晚间开发按以下步骤执行：

1. 读取本文档和当前 Git 状态。
2. 选择第一个状态不是“已完成”且没有阻塞的模块。
3. 将模块标记为“进行中”。
4. 完成一个边界清晰、可测试的前后端切片。
5. 执行相关类型检查、测试和构建。
6. 更新模块进度、测试结果、遗留问题和每日日志。
7. 如果遇到支付资质、业务规则选择或破坏性数据库变更等阻塞，不擅自扩大权限，在日志中记录并停止相关部分。

每晚优先完成“小而完整”的一块，不同时铺开多个半成品模块。

## 8. 当前阻塞与风险

| 日期 | 风险/阻塞 | 影响 | 建议 |
| --- | --- | --- | --- |
| 2026-06-24 | 工作区已有未提交的 PC 页面修改 | 自动开发可能与现有改动重叠 | 开发前逐文件检查并保留用户改动 |
| 2026-06-24 | PC 端正式 Figma 设计尚未定稿 | B4 及业务页面视觉可能返工 | 基础逻辑可先推进，视觉重构以设计稿为准 |
| 2026-06-24 | 服务端构建问题已修复 | 原阻塞解除 | 后续统一使用 Node.js 22+ 开发和构建 |
| 2026-06-24 | 当前受限环境禁止监听本地端口（EPERM） | HTTP 运行时冒烟测试 | 在正常本地环境或获准环境再次验证 `/api/health/live` 与 `/api/health/ready` |
| 2026-06-24 | migration 和 seed 未在真实 PostgreSQL 执行 | 数据库运行时验证 | 启动 Docker PostgreSQL 后执行 migrate 与 seed |
| 2026-06-24 | 微信及资金能力需提审前复核 | 后续支付、退款、结算 | 第一批暂不实现真实资金写操作 |
| 2026-06-25 | 后端与 PostgreSQL 未启动时无法真实登录 | 当前可通过 DEV mock 登录查看 PC 页面，但不能验证真实接口链路 | 下一步启动 PostgreSQL 和 Server 后做 Auth HTTP 冒烟测试 |
| 2026-06-29 | 若依前端默认依赖 `/getInfo`、`/getRouters` 等 Java 后端协议 | 当前 NestJS 尚未提供完整动态菜单和按钮权限 | 第一阶段采用本地菜单协议，B3 时补 NestJS RBAC 和动态菜单接口 |
| 2026-06-29 | 本机实际 Node.js 为 18.20.7，项目声明要求 Node.js 22+ | 安装和构建出现 engine 警告 | 上线构建环境统一升级到 Node.js 22 LTS |
| 2026-06-29 | 云 PostgreSQL 尚未配置 | 无法执行 RBAC migration、seed 和接口集成测试 | 当前只生成并校验代码和 SQL，获取连接信息后再执行数据库操作 |

## 9. 每日开发日志

### 2026-06-24

- 新建第一批开发计划与进度文档。
- 固化 B1～B9 前后端范围、API、验收标准和完成定义。
- B1 已进入进行中，完成依赖版本固定、Node.js 运行时基线和 Prisma 7 Adapter 迁移。
- 修复服务端 TypeScript、Prisma Client 及生产构建。
- 新增配置校验、异常响应、Request ID、CORS 白名单和存活/就绪探针。
- 新增初始 migration、开发 seed、PC 端设计 Token 和 9 个公共组件。
- Admin 与 Server 类型检查、构建及 Prisma 校验均通过。
- 运行时启动完成 NestJS 初始化，但端口监听被受限环境以 `EPERM` 拒绝。
- 下一步：在真实 PostgreSQL 上验证 migration/seed，并将公共组件接入一个实际页面后完成 B1 验收。

### 2026-06-25

- 今日开发目标确定为：先收口 B1，再准备进入 B2 后台登录与会话。
- 新增 PC 后台组件验收页 `/system/component-demo`，集中展示第一批公共组件的业务使用样例。
- 更新 `/system` 路由指向组件验收页，B1 公共组件已有可访问 Demo 入口。
- 完成 Admin 请求层统一错误处理、Request ID 注入、Authorization 注入和 401 清会话。
- Auth Store 支持本地持久化，为 B2 登录成功后保存会话做准备。
- 共享 API 响应类型补充 `requestId`，与后端统一异常响应保持一致。
- 验证通过：Server 类型检查、Admin 类型检查、Admin 生产构建。
- B1 状态调整为“待验收”；待本地端口和 PostgreSQL 验证通过后可标记“已完成”。
- B2 进入“进行中”，完成管理员登录数据模型、Auth 后端模块、登录页真实接口接入和顶部栏会话展示。
- 为便于前端验收，登录页增加仅开发环境生效的 mock 登录兜底；当前已用 `admin / Admin@123456` 模拟登录进入后台。
- 根据实际浏览器验收反馈，重设计 PC 后台导航栏 UI：
  - 左侧导航改为深色品牌侧栏。
  - 增加菜单图标、选中高亮、hover 态和折叠态。
  - 顶部栏增加折叠按钮、后台标题、快捷入口和真实会话展示。
  - 系统日期从硬编码改为当前日期格式化。
- B2 验证通过：Prisma schema validate、Prisma Client generate、Server 类型检查、Server 构建、Admin 类型检查。
- 下一步继续 B2：补路由守卫、refresh token 自动续期、退出登录和登录态恢复。

### 2026-06-29

- 完成若依前端迁移技术评估，确定采用“RuoYi-Vue3-TypeScript 前端内核 + 现有 NestJS 后端”的平行迁移方案。
- 新建 `apps/admin-ruoyi`，原 `apps/admin` 保留作为对照和回退，不影响 uni-app 小程序。
- 按若依 3.9.2 TypeScript 分支建立第一阶段前端骨架：
  - 深色可折叠侧栏及分组菜单。
  - 顶部导航、面包屑和管理员会话展示。
  - 多页签访问记录与页签关闭。
  - 工作台、待办事项和快捷入口。
  - 登录路由守卫、来源页面回跳和退出登录。
  - 权限 Store 与菜单协议，为 B3 动态菜单接口预留替换点。
- 新后台直接适配现有 `/api/admin/v1/auth/*` 登录协议；开发环境仍支持 `admin / Admin@123456` 模拟登录。
- 通过 `@legacy` 迁移桥接复用已有玩家、电竞精英、推荐官、员工和游戏管理页面，避免复制业务代码。
- 根目录新增：
  - `pnpm dev:admin:ruoyi`
  - `pnpm build:admin:ruoyi`
- 保留若依 MIT License 声明。
- 浏览器验收通过：
  - `/login` 登录页及窄屏适配。
  - `/dashboard` 工作台。
  - `/user/players` 玩家页面、面包屑和多页签。
- 验证通过：`admin-ruoyi` TypeScript 类型检查、生产构建。
- 当前新后台运行地址：`http://127.0.0.1:5176`。
- 下一步：完成 refresh token 自动续期、NestJS RBAC 数据模型和动态菜单接口，再逐步取消 `@legacy` 迁移桥接。
- 开始 B3 NestJS 后端开发，完成 RBAC 数据模型、migration、四类系统角色、权限和菜单 seed。
- 完成 JWT 身份守卫、权限装饰器、权限守卫和按权限过滤的动态导航接口。
- 新增角色及权限只读接口，为若依系统管理页面提供后端基础。
- 未连接云 PostgreSQL，所有 Prisma 验证均使用不发起连接的本地占位连接串。
- 下一步：开发角色 CRUD、角色授权、管理员角色分配，并将若依前端菜单切换到动态导航接口。

## 10. 变更记录

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| v1.4 | 2026-06-29 | 记录 B3 NestJS RBAC 模型、身份/权限守卫、动态导航接口及无数据库验证结果 |
| v1.3 | 2026-06-29 | 新建若依 Vue3 TypeScript 平行后台，记录布局、会话、菜单、业务页面迁移及验收结果 |
| v1.2 | 2026-06-25 | 记录 B1 公共组件 Demo、Admin 请求层统一错误处理、B2 登录会话第一版开发及今日任务 |
| v1.1 | 2026-06-24 | 记录 B1 第一轮前后端工程基线开发、验证结果和遗留项 |
| v1.0 | 2026-06-24 | 创建第一批 PC 端前后端开发计划与进度文档 |
