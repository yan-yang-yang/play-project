# 陪玩小程序设计系统

## Product Context

This is a WeChat mini program for a companion gaming/service platform. The MVP homepage should help users quickly find a companion, browse popular categories, see recommended companions, access orders/messages, and understand the player onboarding path.

Primary users:

- 普通用户: 浏览陪玩师、筛选服务、下单、支付、沟通、评价。
- 陪玩师: 入驻、配置服务、接单、管理订单和收益。

Core homepage content:

- 搜索入口
- 活动 Banner
- 热门分类
- 推荐陪玩师
- 在线/接单状态
- 订单、消息、我的入口
- 陪玩师入驻入口

## Platform Constraints

- Target: WeChat mini program first
- Framework: uni-app + Vue 3 + TypeScript
- Layout width: mobile phone canvas, prioritize 375px logical width
- Use mobile-friendly touch targets and `rpx`-style spacing when translating to implementation
- Avoid dense desktop layouts

## Visual Direction

Use a polished, warm, game-service marketplace style. The product should feel trustworthy, energetic, and easy to scan.

## Tokens

### Colors

- Page background: `#f6f7fb`
- Surface: `#ffffff`
- Text primary: `#1f2937`
- Text secondary: `#64748b`
- Text subtle: `#94a3b8`
- Brand purple: `#7c3aed`
- Brand blue: `#2563eb`
- Brand gradient: `linear-gradient(135deg, #7c3aed, #2563eb)`
- Accent orange: `#f97316`
- Accent amber: `#f59e0b`
- Success green: `#22c55e`
- Border: `#e5e7eb`
- Soft purple background: `#f3e8ff`
- Soft blue background: `#dbeafe`

### Typography

- Font family: `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `sans-serif`
- Hero title: 24px / 700
- Section title: 18px / 700
- Card title: 16px / 600
- Body: 14px / 400
- Caption: 12px / 400

### Spacing

- Page padding: 16px
- Section gap: 16px to 20px
- Card padding: 16px
- Compact chip padding: 6px 10px
- Large button height: 44px

### Radius

- Hero/banner: 18px to 20px
- Cards: 14px to 16px
- Chips: 999px
- Avatar: circular

### Shadows

- Card shadow: `0 6px 16px rgba(15, 23, 42, 0.06)`
- Floating CTA shadow: `0 10px 24px rgba(37, 99, 235, 0.22)`

## Component Patterns

### Homepage Header

Include location or greeting, a compact user/avatar area, and a prominent search bar. Search should communicate games, nicknames, or skills can be searched.

### Banner

Use a brand gradient surface with a strong CTA. Suitable copy examples:

- "今晚想找谁一起开黑？"
- "新人专享优惠券"
- "认证陪玩，快速接单"

### Category Shortcuts

Use 4 to 8 shortcuts. Suggested labels:

- 王者荣耀
- 和平精英
- 英雄联盟
- 语音聊天
- 娱乐陪伴
- 附近在线

### Player Cards

Each card should include:

- Avatar placeholder
- Nickname
- Online/available status
- Rating or completion count
- Skill/game tags
- Price per hour
- Primary CTA: "立即下单" or "查看详情"

### Bottom Navigation

Recommended tabs:

- 首页
- 分类
- 消息
- 订单
- 我的

## Design Rules

- Use only the colors, fonts, spacing, radius, and shadows defined here.
- Keep the existing global background and system font.
- Preserve the current brand gradient as the primary brand expression.
- Do not introduce unrelated neon, serif, cyberpunk, or luxury visual styles.
- Keep text Chinese-first and MVP oriented.

