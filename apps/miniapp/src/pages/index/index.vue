<template>
  <view class="page">
    <view class="header">
      <view class="header-row">
        <view>
          <text class="greeting">晚上好，召唤师</text>
          <text class="header-title">发现新队友</text>
        </view>
        <view class="avatar-placeholder">
          <text class="avatar-icon">我</text>
        </view>
      </view>

      <view class="search-box">
        <text class="search-icon">搜</text>
        <input class="search-input" placeholder="搜索游戏、昵称或技能" placeholder-class="search-placeholder" />
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="banner">
        <view class="banner-copy">
          <text class="banner-title">今晚想找谁一起开黑？</text>
          <text class="banner-desc">热门陪玩师正在线，邀你极速上分</text>
          <view class="banner-button">
            <text>立即匹配</text>
          </view>
        </view>
        <text class="banner-mark">GAME</text>
      </view>

      <view class="category-grid">
        <view class="category-item" v-for="item in categories" :key="item.name">
          <view class="category-icon" :class="item.className">
            <text>{{ item.icon }}</text>
          </view>
          <text class="category-name">{{ item.name }}</text>
        </view>
      </view>

      <view class="section">
        <view class="section-header">
          <text class="section-title">推荐陪玩师</text>
          <text class="section-link">查看全部 ></text>
        </view>

        <view class="player-list">
          <view class="player-card" v-for="player in players" :key="player.name">
            <view class="player-avatar" :class="player.avatarClass">
              <text class="player-avatar-text">{{ player.avatarText }}</text>
              <view class="online-dot" />
            </view>

            <view class="player-info">
              <view class="player-top">
                <text class="player-name">{{ player.name }}</text>
                <text class="player-price">¥{{ player.price }}<text class="price-unit">/小时</text></text>
              </view>

              <view class="player-meta">
                <text class="rating">★ {{ player.rating }}</text>
                <text class="orders">{{ player.orders }} 接单</text>
              </view>

              <view class="tag-row">
                <text class="tag" :class="player.tagClass" v-for="tag in player.tags" :key="tag">{{ tag }}</text>
              </view>

              <view class="action-row">
                <view class="order-button">
                  <text>立即下单</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="apply-card">
        <view class="apply-left">
          <view class="apply-icon">
            <text>奖</text>
          </view>
          <view>
            <text class="apply-title">成为陪玩师</text>
            <text class="apply-desc">入驻平台，开启收益</text>
          </view>
        </view>
        <text class="apply-arrow">></text>
      </view>
    </scroll-view>

    <AppTabbar active="home" />
  </view>
</template>

<script setup lang="ts">
import AppTabbar from "../../components/AppTabbar.vue";

const categories = [
  { name: "王者荣耀", icon: "王", className: "purple" },
  { name: "和平精英", icon: "枪", className: "blue" },
  { name: "语音聊天", icon: "麦", className: "orange" },
  { name: "更多", icon: "全", className: "slate" }
];

const players = [
  {
    name: "甜甜美美子",
    price: 35,
    rating: "4.9",
    orders: "120+",
    tags: ["金牌辅助", "声音甜美"],
    tagClass: "purple",
    avatarText: "甜",
    avatarClass: "purple"
  },
  {
    name: "阿白·国服野王",
    price: 50,
    rating: "5.0",
    orders: "350+",
    tags: ["国服认证", "效率上分"],
    tagClass: "blue",
    avatarText: "白",
    avatarClass: "blue"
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
  z-index: 2;
  padding: 80rpx 32rpx 24rpx;
  background: #f6f7fb;
}

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.greeting,
.header-title,
.banner-title,
.banner-desc,
.category-name,
.section-title,
.section-link,
.player-name,
.player-price,
.apply-title,
.apply-desc,
.tabbar-name {
  display: block;
}

.greeting {
  color: #64748b;
  font-size: 24rpx;
}

.header-title {
  margin-top: 4rpx;
  color: #1f2937;
  font-size: 36rpx;
  font-weight: 700;
}

.avatar-placeholder {
  display: flex;
  width: 80rpx;
  height: 80rpx;
  align-items: center;
  justify-content: center;
  border: 2rpx solid #e5e7eb;
  border-radius: 999rpx;
  background: #ffffff;
}

.avatar-icon {
  color: #94a3b8;
  font-size: 28rpx;
  font-weight: 700;
}

.search-box {
  display: flex;
  height: 88rpx;
  align-items: center;
  border-radius: 999rpx;
  background: #ffffff;
  box-shadow: 0 4rpx 12rpx rgba(15, 23, 42, 0.04);
}

.search-icon {
  margin-left: 32rpx;
  color: #94a3b8;
  font-size: 26rpx;
}

.search-input {
  flex: 1;
  height: 88rpx;
  padding: 0 28rpx 0 16rpx;
  color: #1f2937;
  font-size: 28rpx;
}

.search-placeholder {
  color: #94a3b8;
}

.content {
  height: calc(100vh - 224rpx);
  box-sizing: border-box;
  padding: 0 32rpx 180rpx;
}

.banner {
  position: relative;
  min-height: 260rpx;
  overflow: hidden;
  padding: 40rpx;
  border-radius: 36rpx;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  color: #ffffff;
}

.banner-copy {
  position: relative;
  z-index: 1;
}

.banner-title {
  font-size: 40rpx;
  font-weight: 700;
  line-height: 1.25;
}

.banner-desc {
  margin-top: 12rpx;
  font-size: 26rpx;
  opacity: 0.86;
}

.banner-button {
  display: inline-flex;
  width: 176rpx;
  height: 64rpx;
  align-items: center;
  justify-content: center;
  margin-top: 32rpx;
  border-radius: 999rpx;
  background: #ffffff;
  color: #7c3aed;
  font-size: 26rpx;
  font-weight: 700;
}

.banner-mark {
  position: absolute;
  right: -22rpx;
  bottom: 8rpx;
  color: rgba(255, 255, 255, 0.12);
  font-size: 88rpx;
  font-weight: 800;
  letter-spacing: 4rpx;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28rpx;
  margin-top: 48rpx;
}

.category-item {
  display: flex;
  align-items: center;
  flex-direction: column;
}

.category-icon {
  display: flex;
  width: 96rpx;
  height: 96rpx;
  align-items: center;
  justify-content: center;
  border-radius: 28rpx;
  background: #ffffff;
  box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.06);
  font-size: 32rpx;
  font-weight: 700;
}

.category-icon.purple {
  color: #7c3aed;
}

.category-icon.blue {
  color: #2563eb;
}

.category-icon.orange {
  color: #f97316;
}

.category-icon.slate {
  color: #64748b;
}

.category-name {
  margin-top: 16rpx;
  color: #1f2937;
  font-size: 24rpx;
  font-weight: 600;
}

.section {
  margin-top: 64rpx;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28rpx;
}

.section-title {
  color: #1f2937;
  font-size: 36rpx;
  font-weight: 700;
}

.section-link {
  color: #64748b;
  font-size: 26rpx;
}

.player-list {
  display: flex;
  flex-direction: column;
  gap: 28rpx;
}

.player-card {
  display: flex;
  gap: 28rpx;
  padding: 32rpx;
  border-radius: 32rpx;
  background: #ffffff;
  box-shadow: 0 6rpx 16rpx rgba(15, 23, 42, 0.06);
}

.player-avatar {
  position: relative;
  display: flex;
  width: 160rpx;
  height: 160rpx;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 28rpx;
}

.player-avatar.purple {
  background: linear-gradient(135deg, #f3e8ff, #dbeafe);
  color: #7c3aed;
}

.player-avatar.blue {
  background: linear-gradient(135deg, #dbeafe, #f3e8ff);
  color: #2563eb;
}

.player-avatar-text {
  font-size: 48rpx;
  font-weight: 800;
}

.online-dot {
  position: absolute;
  right: -6rpx;
  bottom: -6rpx;
  width: 28rpx;
  height: 28rpx;
  border: 4rpx solid #ffffff;
  border-radius: 999rpx;
  background: #22c55e;
  animation: pulse 2s infinite;
}

.player-info {
  min-width: 0;
  flex: 1;
}

.player-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16rpx;
}

.player-name {
  color: #1f2937;
  font-size: 32rpx;
  font-weight: 700;
  line-height: 1.25;
}

.player-price {
  flex-shrink: 0;
  color: #f97316;
  font-size: 32rpx;
  font-weight: 800;
}

.price-unit {
  font-size: 22rpx;
  font-weight: 400;
}

.player-meta {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-top: 8rpx;
}

.rating {
  color: #f59e0b;
  font-size: 24rpx;
  font-weight: 700;
}

.orders {
  color: #94a3b8;
  font-size: 24rpx;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-top: 16rpx;
}

.tag {
  padding: 4rpx 16rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.tag.purple {
  background: #f3e8ff;
  color: #7c3aed;
}

.tag.blue {
  background: #dbeafe;
  color: #2563eb;
}

.action-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 22rpx;
}

.order-button {
  display: flex;
  height: 56rpx;
  align-items: center;
  justify-content: center;
  padding: 0 28rpx;
  border-radius: 999rpx;
  background: #7c3aed;
  color: #ffffff;
  font-size: 24rpx;
  font-weight: 700;
}

.apply-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 60rpx;
  padding: 28rpx 32rpx;
  border: 2rpx solid #e5e7eb;
  border-radius: 28rpx;
  background: #ffffff;
}

.apply-left {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.apply-icon {
  display: flex;
  width: 80rpx;
  height: 80rpx;
  align-items: center;
  justify-content: center;
  border-radius: 999rpx;
  background: #f3e8ff;
  color: #7c3aed;
  font-size: 30rpx;
  font-weight: 800;
}

.apply-title {
  color: #1f2937;
  font-size: 28rpx;
  font-weight: 700;
}

.apply-desc {
  margin-top: 6rpx;
  color: #64748b;
  font-size: 24rpx;
}

.apply-arrow {
  color: #94a3b8;
  font-size: 32rpx;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.45;
  }

  100% {
    opacity: 1;
  }
}
</style>
