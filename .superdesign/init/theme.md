# Theme

## Styling Approach

- Global page styling lives in `apps/miniapp/src/App.vue`.
- Per-page styling lives in Vue SFC `<style scoped>` blocks.
- No Tailwind config, CSS variable token file, theme provider, or shared stylesheet exists yet.
- Units are miniapp-friendly `rpx`.

## Global App Style

Path: `apps/miniapp/src/App.vue`

```vue
<script setup lang="ts">
import { onLaunch } from "@dcloudio/uni-app";

onLaunch(() => {
  console.log("play miniapp launched");
});
</script>

<style>
page {
  min-height: 100%;
  background: #f6f7fb;
  color: #1f2937;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
</style>
```

## Native Miniapp Global Style

Path: `apps/miniapp/src/pages.json`

```json
{
  "globalStyle": {
    "navigationBarTextStyle": "black",
    "navigationBarTitleText": "陪玩小程序",
    "navigationBarBackgroundColor": "#ffffff",
    "backgroundColor": "#f6f7fb"
  }
}
```

## Current Home Page Style

Path: `apps/miniapp/src/pages/index/index.vue`

```css
.page {
  padding: 32rpx;
}

.hero {
  padding: 40rpx;
  border-radius: 32rpx;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: #ffffff;
}

.title {
  display: block;
  font-size: 44rpx;
  font-weight: 700;
}

.subtitle {
  display: block;
  margin-top: 16rpx;
  font-size: 28rpx;
  opacity: 0.86;
}

.grid {
  display: grid;
  gap: 24rpx;
  margin-top: 32rpx;
}

.card {
  padding: 32rpx;
  border-radius: 24rpx;
  background: #ffffff;
  box-shadow: 0 12rpx 32rpx rgba(15, 23, 42, 0.06);
}

.card-title {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
}

.card-desc {
  display: block;
  margin-top: 12rpx;
  color: #64748b;
  font-size: 26rpx;
}
```

## Extracted Tokens

- Background: `#f6f7fb`
- Text primary: `#1f2937`
- Text muted: `#64748b`
- Surface: `#ffffff`
- Brand gradient: `#7c3aed` to `#2563eb`
- Hero radius: `32rpx`
- Card radius: `24rpx`
- Page padding: `32rpx`
- Card shadow: `0 12rpx 32rpx rgba(15, 23, 42, 0.06)`
- Font family: `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `sans-serif`

