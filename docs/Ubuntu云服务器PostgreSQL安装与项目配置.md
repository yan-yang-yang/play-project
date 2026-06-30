# Ubuntu 云服务器 PostgreSQL 安装与项目配置

> 适用项目：星伴陪玩平台  
> 技术栈：Ubuntu + PostgreSQL + NestJS + Prisma 7  
> 更新日期：2026-06-30  
> 登录环境示例：`root@VM-0-4-ubuntu`

## 1. 部署方案

推荐将 PostgreSQL 和 NestJS 部署在同一台云服务器上：

```text
公网用户
   │
   ▼
Nginx 80/443
   │
   ▼
NestJS 127.0.0.1:3000
   │
   ▼
PostgreSQL 127.0.0.1:5432
```

安全原则：

- PostgreSQL 只监听 `127.0.0.1`，不直接暴露公网。
- 云服务器安全组不要开放公网入站端口 `5432`。
- NestJS 使用单独的数据库账号，不使用 PostgreSQL 超级用户。
- 数据库密码、JWT Secret 不提交到 Git，不发送到聊天或截图中。
- 本地管理数据库时使用 SSH 隧道。

PostgreSQL 官方说明 Ubuntu 可以直接通过系统 APT 安装 PostgreSQL；Ubuntu 仓库会固定一个与该 Ubuntu 版本配套维护的版本。本项目没有绑定特定 PostgreSQL 大版本，因此优先使用 Ubuntu 自带版本即可。

参考：

- [PostgreSQL 官方 Ubuntu 安装说明](https://www.postgresql.org/download/linux/ubuntu/)
- [Ubuntu 官方防火墙文档](https://ubuntu.com/server/docs/security-firewall/)
- [Prisma 生产 migration 文档](https://docs.prisma.io/docs/cli/migrate/deploy)

## 2. 安装前检查

当前已经使用 `root` 登录服务器，以下命令可以直接执行。

查看 Ubuntu 版本、磁盘和内存：

```bash
cat /etc/os-release
uname -a
df -h
free -h
```

建议最低资源：

- 测试环境：2 核、2 GB 内存、20 GB SSD。
- 初期生产环境：2 核、4 GB 内存、40 GB 以上 SSD。
- 数据库、日志和备份需要预留额外磁盘空间。

同步系统软件包：

```bash
apt update
apt upgrade -y
```

生产服务器升级前应确认没有正在运行的关键业务。

## 3. 安装 PostgreSQL

安装 Ubuntu 仓库提供的 PostgreSQL：

```bash
apt install -y postgresql postgresql-contrib
```

启动并设置开机启动：

```bash
systemctl enable --now postgresql
systemctl status postgresql --no-pager
```

检查版本和集群：

```bash
psql --version
pg_lsclusters
```

预期集群状态为 `online`。

常用服务命令：

```bash
systemctl restart postgresql
systemctl reload postgresql
systemctl stop postgresql
systemctl start postgresql
```

## 4. 创建项目数据库和最小权限账号

### 4.1 生成密码

生成 URL 安全的十六进制数据库密码：

```bash
openssl rand -hex 24
```

将结果保存到安全的密码管理工具，不要写进本文档。以下用：

```text
<DB_PASSWORD>
```

表示真实密码。

### 4.2 创建角色和数据库

进入 PostgreSQL 管理终端：

```bash
sudo -u postgres psql
```

依次执行：

```sql
CREATE ROLE play_app
  WITH LOGIN
  NOSUPERUSER
  NOCREATEDB
  NOCREATEROLE
  NOREPLICATION;

\password play_app
```

执行 `\password` 后输入两次刚生成的 `<DB_PASSWORD>`。交互输入不会把密码直接写入 shell 历史。

继续创建数据库：

```sql
CREATE DATABASE play_project
  WITH OWNER = play_app
  ENCODING = 'UTF8'
  TEMPLATE = template0;

REVOKE ALL ON DATABASE play_project FROM PUBLIC;
GRANT CONNECT, TEMPORARY ON DATABASE play_project TO play_app;

\connect play_project

REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT USAGE, CREATE ON SCHEMA public TO play_app;

\quit
```

账号说明：

| 项目 | 值 |
| --- | --- |
| 数据库 | `play_project` |
| 应用账号 | `play_app` |
| 地址 | `127.0.0.1` |
| 端口 | `5432` |
| Schema | `public` |

不要让 NestJS 使用 `postgres` 超级用户。

## 5. 限制 PostgreSQL 只允许本机访问

使用 PostgreSQL 自身配置将监听地址固定为本机：

```bash
sudo -u postgres psql -c "ALTER SYSTEM SET listen_addresses = 'localhost';"
sudo -u postgres psql -c "ALTER SYSTEM SET password_encryption = 'scram-sha-256';"
systemctl restart postgresql
```

检查配置：

```bash
sudo -u postgres psql -tAc "SHOW listen_addresses;"
sudo -u postgres psql -tAc "SHOW password_encryption;"
sudo -u postgres psql -tAc "SHOW hba_file;"
ss -lntp | grep 5432
```

监听结果应为：

```text
127.0.0.1:5432
```

如果出现 `0.0.0.0:5432` 或 `[::]:5432`，说明数据库正在监听公网地址，需要立即检查 PostgreSQL 配置。

Ubuntu 安装包通常已为 TCP 本机访问配置 SCRAM 密码认证。查看实际 `pg_hba.conf`：

```bash
HBA_FILE=$(sudo -u postgres psql -tAc "SHOW hba_file;")
grep -vE '^[[:space:]]*(#|$)' "$HBA_FILE"
```

本机连接至少应有类似规则：

```text
host    all    all    127.0.0.1/32    scram-sha-256
host    all    all    ::1/128         scram-sha-256
```

如果修改 `pg_hba.conf`，先备份，再重新加载：

```bash
cp "$HBA_FILE" "${HBA_FILE}.bak.$(date +%Y%m%d%H%M%S)"
systemctl reload postgresql
```

`pg_hba.conf` 按从上到下匹配，新增规则时要注意顺序。

## 6. 测试数据库账号

执行：

```bash
psql "postgresql://play_app@127.0.0.1:5432/play_project" -W
```

输入 `<DB_PASSWORD>` 后，在 PostgreSQL 中执行：

```sql
SELECT current_database(), current_user, version();
\conninfo
\quit
```

预期：

- `current_database` 为 `play_project`。
- `current_user` 为 `play_app`。
- 连接地址为 `127.0.0.1:5432`。

## 7. 配置云防火墙和 UFW

### 7.1 云厂商安全组

云服务器控制台安全组建议：

| 端口 | 来源 | 用途 |
| --- | --- | --- |
| 22 | 固定办公 IP，条件不允许时再临时放宽 | SSH |
| 80 | `0.0.0.0/0`、`::/0` | HTTP |
| 443 | `0.0.0.0/0`、`::/0` | HTTPS |
| 5432 | 不开放 | PostgreSQL |
| 3000 | 不开放 | NestJS 内部端口 |

### 7.2 Ubuntu UFW

启用 UFW 前先允许 SSH，避免把自己锁在服务器外：

```bash
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable
ufw status verbose
```

不要执行：

```bash
ufw allow 5432/tcp
ufw allow 3000/tcp
```

云安全组与 UFW 是两层独立防护，两边都需要检查。

## 8. 配置项目生产环境变量

假设项目部署目录为：

```text
/opt/play-project
```

进入项目：

```bash
cd /opt/play-project
```

如果还没有 `.env`：

```bash
cp .env.example .env
chmod 600 .env
nano .env
```

不要覆盖服务器上已经存在的 `.env`。

生成 JWT Secret：

```bash
openssl rand -hex 32
```

生产 `.env` 示例：

```dotenv
DATABASE_URL="postgresql://play_app:<DB_PASSWORD>@127.0.0.1:5432/play_project?schema=public"
JWT_SECRET="<64位十六进制随机字符串>"
NODE_ENV="production"
PORT="3000"
CORS_ORIGINS="https://admin.example.com,https://api.example.com"
REDIS_URL="redis://127.0.0.1:6379"
```

需要替换：

- `<DB_PASSWORD>`：数据库密码。
- `admin.example.com`：PC 后台真实 HTTPS 域名。
- `api.example.com`：API 真实 HTTPS 域名。

注意：

- CORS 域名之间使用英文逗号分隔。
- 域名末尾不要添加 `/`。
- 如果密码包含 `@`、`:`、`/`、`?`、`#`、`%` 等字符，必须进行 URL 编码。
- 使用本文推荐的 `openssl rand -hex 24` 密码可以避免 URL 特殊字符问题。
- `.env` 权限保持为 `600`。

确认文件权限：

```bash
ls -l .env
```

不要执行会输出整个 `.env` 的命令，也不要把 `.env` 内容复制到工单或聊天中。

## 9. 安装项目依赖

当前项目要求：

```text
Node.js >= 22
pnpm >= 10
```

检查：

```bash
node --version
pnpm --version
```

在项目根目录安装锁定版本依赖：

```bash
cd /opt/play-project
corepack enable
corepack prepare pnpm@10.8.0 --activate
pnpm install --frozen-lockfile
```

首次部署需要 Prisma CLI、TypeScript 和构建工具，因此不要在 migration 和构建前只安装生产依赖。

## 10. 执行 Prisma migration

本项目已经包含以下 migration：

```text
20260624000100_initial
20260625000100_admin_auth
20260629000100_admin_rbac
```

迁移前先使用后端项目自身的 Prisma Adapter 测试连接：

```bash
cd /opt/play-project
pnpm --filter server db:check
```

成功时会输出：

```text
Database connection succeeded
```

并显示数据库名、登录用户、服务地址、端口和 PostgreSQL 版本。该检查只执行只读 SQL，不会创建表、执行 migration 或输出数据库密码。

生产环境只能使用：

```bash
pnpm --filter server exec prisma migrate deploy
```

不要在生产环境使用：

```bash
prisma migrate dev
prisma db push
```

`migrate deploy` 会按现有 migration 历史应用待执行 SQL，不需要 shadow database，也不会根据 schema 自动生成新的 migration。

查看状态：

```bash
pnpm --filter server exec prisma migrate status
```

生成 Prisma Client：

```bash
pnpm --filter server prisma:generate
```

### 10.1 当前 seed 的重要警告

当前 `apps/server/prisma/seed.ts` 同时会创建：

- 开发测试用户。
- 开发测试陪玩师。
- 默认后台管理员 `admin`。
- 默认密码 `Admin@123456`。
- RBAC 角色、权限和菜单。

因此正式生产环境暂时不要直接运行：

```bash
pnpm --filter server prisma:seed
```

在运行生产 seed 前，需要先完成以下任一方案：

1. 将 seed 拆分为 `seed:base` 和 `seed:dev`，生产环境只运行角色、权限和菜单基础数据。
2. 修改管理员初始化流程，使用一次性高强度密码并在首次登录强制修改。

直接把默认开发密码带到生产环境属于严重安全风险。

## 11. 构建和启动 NestJS

类型检查和构建：

```bash
pnpm --filter server typecheck
pnpm build:server
```

临时前台启动，用于首次验证：

```bash
node apps/server/dist/main.js
```

另开一个 SSH 终端验证：

```bash
curl -i http://127.0.0.1:3000/api/health/live
curl -i http://127.0.0.1:3000/api/health/ready
```

预期：

- `live` 返回服务存活。
- `ready` 能完成数据库查询。
- 如果 `live` 正常、`ready` 失败，优先检查 `DATABASE_URL`、密码和 PostgreSQL 状态。

查看 PostgreSQL 日志：

```bash
journalctl -u postgresql -n 100 --no-pager
```

NestJS 正式运行建议使用 systemd 或现有进程管理方案，不要长期运行在 SSH 前台。

## 12. 使用 systemd 运行 NestJS

先创建非 root 系统用户，例如：

```bash
useradd --system --home /opt/play-project --shell /usr/sbin/nologin play-server
chown -R play-server:play-server /opt/play-project
chmod 600 /opt/play-project/.env
```

查询 Node.js 绝对路径：

```bash
command -v node
```

创建 `/etc/systemd/system/play-server.service`：

```ini
[Unit]
Description=Play Project NestJS API
After=network.target postgresql.service
Requires=postgresql.service

[Service]
Type=simple
User=play-server
Group=play-server
WorkingDirectory=/opt/play-project
EnvironmentFile=/opt/play-project/.env
ExecStart=/usr/bin/node /opt/play-project/apps/server/dist/main.js
Restart=always
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

如果 `command -v node` 不是 `/usr/bin/node`，需要替换 `ExecStart` 中的路径。

加载并启动：

```bash
systemctl daemon-reload
systemctl enable --now play-server
systemctl status play-server --no-pager
```

查看日志：

```bash
journalctl -u play-server -f
```

## 13. 本地通过 SSH 隧道管理数据库

不要开放公网 `5432`。在自己的电脑执行：

```bash
ssh -N -L 15432:127.0.0.1:5432 root@<SERVER_PUBLIC_IP>
```

保持终端运行，然后本地数据库工具填写：

| 项目 | 值 |
| --- | --- |
| Host | `127.0.0.1` |
| Port | `15432` |
| Database | `play_project` |
| Username | `play_app` |
| Password | `<DB_PASSWORD>` |

适用于 DBeaver、DataGrip、TablePlus 和本地 `psql`。

本地测试：

```bash
psql "postgresql://play_app@127.0.0.1:15432/play_project" -W
```

长期运行建议创建普通运维账号并禁用 root SSH 密码登录。

## 14. 数据库备份

创建仅 root 和 postgres 可访问的目录：

```bash
install -d -m 700 -o postgres -g postgres /var/backups/postgresql
```

手动备份：

```bash
sudo -u postgres pg_dump \
  --format=custom \
  --file="/var/backups/postgresql/play_project_$(date +%Y%m%d_%H%M%S).dump" \
  play_project
```

检查备份：

```bash
ls -lh /var/backups/postgresql
sudo -u postgres pg_restore --list /var/backups/postgresql/<BACKUP_FILE>.dump | head
```

恢复到新数据库进行演练：

```bash
sudo -u postgres createdb -O play_app play_project_restore_test
sudo -u postgres pg_restore \
  --dbname=play_project_restore_test \
  --no-owner \
  /var/backups/postgresql/<BACKUP_FILE>.dump
```

不要第一次在生产事故发生时才测试恢复流程。

建议：

- 每天自动备份。
- 至少保留 7～30 天。
- 备份文件同步到另一台服务器或对象存储。
- 定期执行恢复演练。

## 15. 常见问题

### 15.1 `password authentication failed`

检查：

```bash
systemctl status postgresql --no-pager
psql "postgresql://play_app@127.0.0.1:5432/play_project" -W
```

必要时重设密码：

```bash
sudo -u postgres psql
\password play_app
\quit
```

然后同步更新项目 `.env`。

### 15.2 `connection refused`

检查：

```bash
pg_lsclusters
ss -lntp | grep 5432
systemctl status postgresql --no-pager
```

### 15.3 `permission denied for schema public`

执行：

```bash
sudo -u postgres psql -d play_project
GRANT USAGE, CREATE ON SCHEMA public TO play_app;
\quit
```

### 15.4 Prisma 找不到 `DATABASE_URL`

检查：

- 当前工作目录是否为 `/opt/play-project`。
- `/opt/play-project/.env` 是否存在。
- systemd 是否配置了 `EnvironmentFile`。
- `.env` 中变量名是否严格为 `DATABASE_URL`。

不要通过打印完整环境变量的方式排查密码。

### 15.5 migration 执行失败

先停止继续重复执行，查看：

```bash
pnpm --filter server exec prisma migrate status
```

保存完整错误信息和 migration 名称。不要直接删除 `_prisma_migrations` 表，也不要在生产环境使用 `db push` 强行覆盖。

## 16. 上线前检查清单

- [ ] PostgreSQL 服务为 `active`。
- [ ] `pg_lsclusters` 显示 `online`。
- [ ] PostgreSQL 只监听 `127.0.0.1` 或 localhost。
- [ ] 云安全组没有开放公网 `5432` 和 `3000`。
- [ ] UFW 已先允许 SSH，再启用。
- [ ] 应用使用 `play_app`，没有使用 `postgres` 超级用户。
- [ ] `.env` 权限为 `600`，未提交 Git。
- [ ] `JWT_SECRET` 使用独立随机值。
- [ ] 已执行 `prisma migrate deploy`，未使用 `migrate dev` 或 `db push`。
- [ ] 当前开发 seed 未在生产直接执行。
- [ ] NestJS `/api/health/live` 和 `/api/health/ready` 均正常。
- [ ] 已完成至少一次数据库备份和恢复演练。
