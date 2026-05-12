# Layouts

## Root App Shell

- Path: `apps/miniapp/src/App.vue`
- Description: uni-app root component. It sets the global page background, text color, and system font stack.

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

## Navigation

The miniapp currently relies on native WeChat mini program navigation configured in `pages.json`. There is no custom top navigation, tab bar, bottom nav, sidebar, header, or footer component yet.

