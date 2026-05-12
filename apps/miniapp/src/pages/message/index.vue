<template>
  <view class="page">
    <view class="header">
      <view>
        <text class="title">消息</text>
        <view class="title-line" />
      </view>
      <view class="header-actions">
        <text class="header-dot">•••</text>
        <text class="header-circle">◎</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="quick-grid">
        <view class="quick-item" v-for="item in quickItems" :key="item.name">
          <view class="quick-icon" :class="item.className">
            <text>{{ item.icon }}</text>
          </view>
          <text class="quick-name">{{ item.name }}</text>
        </view>
      </view>

      <view class="chat-section">
        <view class="section-title-row">
          <text class="section-title">聊天列表</text>
          <text class="section-action">全部已读</text>
        </view>

        <view class="chat-card">
          <view class="chat-row" v-for="chat in chats" :key="chat.name">
            <view class="chat-avatar" :class="chat.className">
              <text>{{ chat.avatarText }}</text>
              <view class="unread-dot" v-if="chat.unread" />
            </view>
            <view class="chat-main">
              <view class="chat-top">
                <text class="chat-name">{{ chat.name }}</text>
                <text class="chat-time">{{ chat.time }}</text>
              </view>
              <text class="chat-preview">{{ chat.preview }}</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <AppTabbar active="message" />
  </view>
</template>

<script setup lang="ts">
import AppTabbar from "../../components/AppTabbar.vue";

const quickItems = [
  { name: "评论我的", icon: "评", className: "yellow" },
  { name: "收到的赞", icon: "赞", className: "pink" },
  { name: "通知消息", icon: "铃", className: "blue" },
  { name: "关注我的", icon: "关", className: "green" }
];

const chats = [
  {
    name: "甜甜美美子",
    avatarText: "甜",
    preview: "今晚可以一起开黑，位置已经给你留好啦",
    time: "21:06",
    unread: true,
    className: "pink"
  },
  {
    name: "阿白·国服野王",
    avatarText: "白",
    preview: "收到订单，10 分钟后开始服务",
    time: "20:48",
    unread: false,
    className: "blue"
  },
  {
    name: "LY 电竞客服",
    avatarText: "LY",
    preview: "活动奖励已到账，请前往我的钱包查看",
    time: "昨天",
    unread: true,
    className: "green"
  }
];
</script>

<style scoped>
.page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: #f6f7fb;
}

.header {
  position: relative;
  display: flex;
  height: 174rpx;
  align-items: flex-end;
  justify-content: space-between;
  padding: 0 34rpx 26rpx;
  background: #f6f7fb;
  box-sizing: border-box;
}

.title {
  display: block;
  color: #1f2937;
  font-size: 42rpx;
  font-weight: 800;
}

.title-line {
  width: 56rpx;
  height: 6rpx;
  margin-top: 14rpx;
  border-radius: 999rpx;
  background: #1f2937;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 18rpx;
  color: #111827;
  font-size: 30rpx;
}

.header-dot {
  letter-spacing: 2rpx;
}

.header-circle {
  font-weight: 800;
}

.content {
  height: calc(100vh - 174rpx);
  box-sizing: border-box;
  padding: 0 34rpx 180rpx;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
  padding-top: 16rpx;
}

.quick-item {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 18rpx;
}

.quick-icon {
  display: flex;
  width: 94rpx;
  height: 94rpx;
  align-items: center;
  justify-content: center;
  border-radius: 999rpx;
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 800;
  box-shadow: 0 10rpx 20rpx rgba(15, 23, 42, 0.08);
}

.quick-icon.yellow {
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
}

.quick-icon.pink {
  background: linear-gradient(135deg, #fb7185, #ec4899);
}

.quick-icon.blue {
  background: linear-gradient(135deg, #818cf8, #6366f1);
}

.quick-icon.green {
  background: linear-gradient(135deg, #86efac, #22c55e);
}

.quick-name {
  display: block;
  color: #64748b;
  font-size: 24rpx;
  font-weight: 600;
}

.chat-section {
  margin-top: 56rpx;
}

.section-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.section-title {
  display: block;
  color: #1f2937;
  font-size: 32rpx;
  font-weight: 800;
}

.section-action {
  color: #94a3b8;
  font-size: 24rpx;
}

.chat-card {
  overflow: hidden;
  border-radius: 28rpx;
  background: #ffffff;
  box-shadow: 0 10rpx 28rpx rgba(15, 23, 42, 0.05);
}

.chat-row {
  display: flex;
  align-items: center;
  gap: 22rpx;
  padding: 26rpx 28rpx;
  border-bottom: 2rpx solid #f1f5f9;
}

.chat-row:last-child {
  border-bottom: none;
}

.chat-avatar {
  position: relative;
  display: flex;
  width: 88rpx;
  height: 88rpx;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 999rpx;
  color: #ffffff;
  font-size: 28rpx;
  font-weight: 800;
}

.chat-avatar.pink {
  background: linear-gradient(135deg, #f9a8d4, #ec4899);
}

.chat-avatar.blue {
  background: linear-gradient(135deg, #93c5fd, #2563eb);
}

.chat-avatar.green {
  background: linear-gradient(135deg, #86efac, #16a34a);
}

.unread-dot {
  position: absolute;
  top: 2rpx;
  right: 0;
  width: 18rpx;
  height: 18rpx;
  border: 4rpx solid #ffffff;
  border-radius: 999rpx;
  background: #ef4444;
}

.chat-main {
  min-width: 0;
  flex: 1;
}

.chat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20rpx;
}

.chat-name {
  overflow: hidden;
  color: #1f2937;
  font-size: 29rpx;
  font-weight: 800;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chat-time {
  flex-shrink: 0;
  color: #cbd5e1;
  font-size: 22rpx;
}

.chat-preview {
  display: block;
  overflow: hidden;
  margin-top: 10rpx;
  color: #94a3b8;
  font-size: 25rpx;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
