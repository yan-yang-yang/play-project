<template>
  <view class="page">
    <view class="nav">
      <text class="nav-back">‹</text>
      <text class="nav-title">我的</text>
      <view class="nav-actions">
        <text class="nav-dot">•••</text>
        <text class="nav-circle">◎</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="profile-panel">
        <view class="settings-button">
          <text>⚙</text>
        </view>
        <view class="profile-row">
          <view class="avatar">
            <text>yy</text>
          </view>
          <view>
            <text class="nickname">yyy</text>
            <text class="uid">UID：204969</text>
          </view>
        </view>
      </view>

      <view class="wallet-card">
        <view>
          <view class="wallet-title-row">
            <text class="wallet-title">我的钱包</text>
            <text class="wallet-eye">●</text>
          </view>
          <text class="wallet-balance">****</text>
        </view>
        <view class="recharge-button">
          <text>充值</text>
        </view>
        <view class="wallet-orb orb-one" />
        <view class="wallet-orb orb-two" />
      </view>

      <view class="card order-card">
        <view class="card-header">
          <text class="card-title">我的订单</text>
        </view>
        <view class="shortcut-grid five">
          <view class="shortcut" v-for="item in orderItems" :key="item.name">
            <view class="shortcut-icon outline">
              <text>{{ item.icon }}</text>
            </view>
            <text class="shortcut-name">{{ item.name }}</text>
          </view>
        </view>
      </view>

      <view class="card">
        <view class="card-header">
          <text class="card-title muted">功能服务</text>
        </view>
        <view class="shortcut-grid four">
          <view class="shortcut" v-for="item in serviceItems" :key="item.name">
            <view class="shortcut-icon solid" :class="item.className">
              <text>{{ item.icon }}</text>
            </view>
            <text class="shortcut-name">{{ item.name }}</text>
          </view>
        </view>
      </view>

      <view class="list-card">
        <view class="list-row" v-for="item in centerItems" :key="item.name">
          <view class="list-left">
            <view class="list-icon" :class="item.className">
              <text>{{ item.icon }}</text>
            </view>
            <text class="list-title">{{ item.name }}</text>
          </view>
          <text class="chevron">›</text>
        </view>
      </view>

      <text class="helper-text">点击了解：搭建同款小程序</text>
    </scroll-view>

    <AppTabbar active="mine" />
  </view>
</template>

<script setup lang="ts">
import AppTabbar from "../../components/AppTabbar.vue";

const orderItems = [
  { name: "待确认", icon: "￥" },
  { name: "待服务", icon: "时" },
  { name: "服务中", icon: "单" },
  { name: "已完成", icon: "✓" },
  { name: "退款单", icon: "退" }
];

const serviceItems = [
  { name: "联系客服", icon: "客", className: "green" },
  { name: "留言反馈", icon: "盾", className: "orange" },
  { name: "管事", icon: "管", className: "green" },
  { name: "成为店员", icon: "冠", className: "gold" }
];

const centerItems = [
  { name: "接单中心", icon: "接", className: "teal" },
  { name: "派单中心", icon: "派", className: "red" }
];

</script>

<style scoped>
.page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: #f6f7fb;
}

.nav {
  position: relative;
  z-index: 2;
  display: flex;
  height: 112rpx;
  align-items: flex-end;
  justify-content: center;
  padding: 0 32rpx 24rpx;
  background: #ffffff;
  box-sizing: border-box;
}

.nav-back {
  position: absolute;
  left: 32rpx;
  bottom: 18rpx;
  color: #1f2937;
  font-size: 52rpx;
  line-height: 1;
}

.nav-title {
  color: #1f2937;
  font-size: 34rpx;
  font-weight: 700;
}

.nav-actions {
  position: absolute;
  right: 24rpx;
  bottom: 18rpx;
  display: flex;
  align-items: center;
  gap: 18rpx;
  color: #1f2937;
  font-size: 30rpx;
}

.nav-dot {
  letter-spacing: 2rpx;
}

.nav-circle {
  font-weight: 700;
}

.content {
  height: calc(100vh - 112rpx);
  box-sizing: border-box;
  padding: 0 28rpx 180rpx;
}

.profile-panel {
  position: relative;
  min-height: 210rpx;
  margin: 0 -28rpx;
  padding: 36rpx 48rpx 48rpx;
  overflow: hidden;
  background:
    radial-gradient(circle at 82% 10%, rgba(124, 58, 237, 0.14), transparent 34%),
    linear-gradient(135deg, rgba(243, 232, 255, 0.9), rgba(219, 234, 254, 0.82) 58%, #f6f7fb);
  box-sizing: border-box;
}

.settings-button {
  position: absolute;
  right: 34rpx;
  top: 28rpx;
  color: #94a3b8;
  font-size: 38rpx;
}

.profile-row {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.avatar {
  display: flex;
  width: 112rpx;
  height: 112rpx;
  align-items: center;
  justify-content: center;
  border: 6rpx solid rgba(255, 255, 255, 0.8);
  border-radius: 999rpx;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: #ffffff;
  font-size: 34rpx;
  font-weight: 800;
  box-shadow: 0 12rpx 32rpx rgba(15, 23, 42, 0.1);
}

.nickname,
.uid,
.wallet-title,
.wallet-balance,
.card-title,
.shortcut-name,
.list-title,
.helper-text,
.tabbar-name {
  display: block;
}

.nickname {
  color: #1f2937;
  font-size: 34rpx;
  font-weight: 700;
}

.uid {
  margin-top: 8rpx;
  color: #64748b;
  font-size: 26rpx;
}

.wallet-card {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: 150rpx;
  align-items: center;
  justify-content: space-between;
  margin-top: -28rpx;
  padding: 30rpx 34rpx;
  overflow: hidden;
  border-radius: 18rpx 18rpx 34rpx 34rpx;
  background: linear-gradient(135deg, #0f172a, #020617);
  color: #ffffff;
  box-shadow: 0 18rpx 42rpx rgba(15, 23, 42, 0.16);
  box-sizing: border-box;
}

.wallet-title-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.wallet-title {
  font-size: 28rpx;
  font-weight: 600;
}

.wallet-eye {
  font-size: 20rpx;
  opacity: 0.86;
}

.wallet-balance {
  margin-top: 16rpx;
  font-size: 32rpx;
  font-weight: 800;
  letter-spacing: 4rpx;
}

.recharge-button {
  position: relative;
  z-index: 1;
  display: flex;
  min-width: 116rpx;
  height: 58rpx;
  align-items: center;
  justify-content: center;
  border: 2rpx solid rgba(255, 255, 255, 0.68);
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.14);
  font-size: 26rpx;
  font-weight: 700;
}

.wallet-orb {
  position: absolute;
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.08);
}

.orb-one {
  top: -58rpx;
  right: 146rpx;
  width: 190rpx;
  height: 190rpx;
}

.orb-two {
  right: -38rpx;
  bottom: -70rpx;
  width: 210rpx;
  height: 210rpx;
}

.card,
.list-card {
  margin-top: 26rpx;
  border-radius: 26rpx;
  background: #ffffff;
  box-shadow: 0 8rpx 20rpx rgba(15, 23, 42, 0.05);
}

.order-card {
  margin-top: -12rpx;
  border-radius: 0 0 26rpx 26rpx;
  box-shadow: 0 12rpx 30rpx rgba(15, 23, 42, 0.06);
}

.card-header {
  padding: 30rpx 30rpx 4rpx;
}

.card-title {
  color: #1f2937;
  font-size: 28rpx;
  font-weight: 700;
}

.card-title.muted {
  color: #94a3b8;
}

.shortcut-grid {
  display: grid;
  padding: 26rpx 22rpx 30rpx;
}

.shortcut-grid.five {
  grid-template-columns: repeat(5, 1fr);
}

.shortcut-grid.four {
  grid-template-columns: repeat(4, 1fr);
}

.shortcut {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 14rpx;
}

.shortcut-icon {
  display: flex;
  width: 58rpx;
  height: 58rpx;
  align-items: center;
  justify-content: center;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 800;
}

.shortcut-icon.outline {
  border: 4rpx solid #111827;
  color: #111827;
}

.shortcut-icon.solid {
  color: #ffffff;
}

.shortcut-icon.green {
  background: #22c55e;
}

.shortcut-icon.orange {
  background: #f97316;
}

.shortcut-icon.gold {
  background: #f59e0b;
}

.shortcut-name {
  color: #1f2937;
  font-size: 24rpx;
  font-weight: 600;
}

.list-card {
  overflow: hidden;
}

.list-row {
  display: flex;
  height: 96rpx;
  align-items: center;
  justify-content: space-between;
  padding: 0 28rpx;
  border-bottom: 2rpx solid #f1f5f9;
}

.list-row:last-child {
  border-bottom: none;
}

.list-left {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.list-icon {
  display: flex;
  width: 46rpx;
  height: 46rpx;
  align-items: center;
  justify-content: center;
  border-radius: 999rpx;
  color: #ffffff;
  font-size: 20rpx;
  font-weight: 800;
}

.list-icon.teal {
  background: #14b8a6;
}

.list-icon.red {
  background: #ef4444;
}

.list-title {
  color: #1f2937;
  font-size: 28rpx;
  font-weight: 700;
}

.chevron {
  color: #cbd5e1;
  font-size: 42rpx;
}

.helper-text {
  margin-top: 30rpx;
  color: #94a3b8;
  text-align: center;
  font-size: 24rpx;
}

</style>
