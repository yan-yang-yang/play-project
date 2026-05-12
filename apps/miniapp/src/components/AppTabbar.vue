<template>
  <view class="tabbar">
    <view
      class="tabbar-item"
      :class="{ active: item.key === active }"
      v-for="item in tabs"
      :key="item.key"
      @tap="navigateTab(item)"
    >
      <view class="tabbar-icon-wrap">
        <text class="tabbar-icon">{{ item.icon }}</text>
        <view class="message-dot" v-if="item.badge" />
      </view>
      <text class="tabbar-name">{{ item.name }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
interface TabItem {
  key: "home" | "dynamic" | "message" | "mine";
  name: string;
  icon: string;
  path: string;
  badge?: boolean;
}

const props = defineProps<{
  active: TabItem["key"];
}>();

const tabs: TabItem[] = [
  { key: "home", name: "首页", icon: "首", path: "/pages/index/index" },
  { key: "dynamic", name: "动态", icon: "动", path: "/pages/dynamic/index" },
  { key: "message", name: "消息", icon: "信", path: "/pages/message/index", badge: true },
  { key: "mine", name: "我的", icon: "我", path: "/pages/mine/index" }
];

function navigateTab(item: TabItem) {
  if (item.key === props.active) {
    return;
  }

  uni.reLaunch({ url: item.path });
}
</script>

<style scoped>
.tabbar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  display: flex;
  height: 148rpx;
  align-items: center;
  justify-content: space-around;
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 2rpx solid #e5e7eb;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 -10rpx 30rpx rgba(15, 23, 42, 0.05);
}

.tabbar-item {
  position: relative;
  display: flex;
  min-width: 96rpx;
  align-items: center;
  flex-direction: column;
  gap: 6rpx;
  color: #94a3b8;
}

.tabbar-item.active {
  color: #ec4899;
}

.tabbar-icon-wrap {
  position: relative;
  display: flex;
  width: 42rpx;
  height: 42rpx;
  align-items: center;
  justify-content: center;
}

.tabbar-icon {
  font-size: 32rpx;
  font-weight: 800;
}

.tabbar-name {
  display: block;
  font-size: 20rpx;
  font-weight: 600;
}

.message-dot {
  position: absolute;
  top: -2rpx;
  right: -8rpx;
  width: 14rpx;
  height: 14rpx;
  border-radius: 999rpx;
  background: #ef4444;
}
</style>
