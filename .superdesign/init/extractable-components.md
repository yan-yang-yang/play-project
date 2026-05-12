# Extractable Components

## Current Status

The miniapp does not yet define shared layout or UI components. There are no reusable source components to extract as SuperDesign `DraftComponent` entities at this stage.

## Recommended Components To Create From Homepage Direction

These components should be considered after the homepage visual direction is approved:

## BottomTabBar

- Source: not implemented yet
- Category: layout
- Description: Main miniapp bottom tab bar for 首页, 分类, 消息, 订单, 我的
- Extractable props: activeItem (string, default: "home"), messageBadgeCount (number, default: 0)
- Hardcoded: icons, labels, tab structure, visual styling

## PlayerCard

- Source: not implemented yet
- Category: basic
- Description:陪玩师推荐卡片 with avatar, online status, tags, rating, price, and primary action
- Extractable props: none initially; use realistic static sample content in design drafts
- Hardcoded: card structure, status badge, tag styles, price layout

## CategoryShortcut

- Source: not implemented yet
- Category: basic
- Description: Homepage shortcut item for game/service categories
- Extractable props: active state only if used in tabs
- Hardcoded: icon, label, color treatment

