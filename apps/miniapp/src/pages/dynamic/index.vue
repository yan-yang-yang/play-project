<template>
  <view class="page">
    <view class="nav">
      <text class="nav-back">‹</text>
      <text class="nav-title">动态广场</text>
      <view class="nav-actions">
        <text class="nav-dot">•••</text>
        <text class="nav-circle">◎</text>
      </view>
    </view>

    <view class="tabs">
      <view class="tab active">
        <text>全部</text>
        <view class="tab-dot" />
      </view>
      <view class="tab">
        <text>关注</text>
      </view>
    </view>

    <scroll-view class="content" scroll-y>
      <view class="feed-card" v-for="post in posts" :key="post.id">
        <view class="post-header">
          <view class="author">
            <view class="avatar">
              <text>{{ post.avatarText }}</text>
            </view>
            <view>
              <text class="nickname">{{ post.nickname }}</text>
              <text class="date">{{ post.date }}</text>
            </view>
          </view>
          <view class="follow">
            <text class="follow-heart">♡</text>
            <text>关注</text>
          </view>
        </view>

        <text class="post-text">{{ post.text }}</text>

        <view class="media-grid" :class="{ video: post.type === 'video' }">
          <view class="media-item" v-for="item in post.media" :key="item">
            <text>{{ item }}</text>
            <view class="play-mask" v-if="post.type === 'video'">
              <text>▶</text>
            </view>
          </view>
        </view>

        <view class="post-footer">
          <view />
          <view class="like">
            <text class="like-icon">♥</text>
            <text>{{ post.likes }}</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <AppTabbar active="dynamic" />
  </view>
</template>

<script setup lang="ts">
import AppTabbar from "../../components/AppTabbar.vue";

const posts = [
  {
    id: 1,
    nickname: "可恩²",
    avatarText: "可",
    date: "2026.04.11",
    text:
      "LY电竞周年活动来袭！时间：4.10-5.15，外宣包人即可进群抽奖：iPhone 17 Pro、iPad Air、Apple Watch 等大奖，成功派出还能领取保底奖励。",
    media: ["奖品", "名单", "规则"],
    likes: 5,
    type: "image"
  },
  {
    id: 2,
    nickname: "可恩²",
    avatarText: "可",
    date: "2026.04.07",
    text: "LY电竞 新年单量奖励发放完毕，本月汇报单量为1003，总奖励金额为¥7595。没有白走的路，每一步坚持都算数。",
    media: ["LY CLUB"],
    likes: 18,
    type: "video"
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

.nav {
  position: relative;
  z-index: 2;
  display: flex;
  height: 112rpx;
  align-items: flex-end;
  justify-content: center;
  padding: 0 32rpx 22rpx;
  background: #ffffff;
  box-sizing: border-box;
}

.nav-back {
  position: absolute;
  left: 32rpx;
  bottom: 16rpx;
  color: #111827;
  font-size: 54rpx;
  line-height: 1;
}

.nav-title {
  color: #111827;
  font-size: 34rpx;
  font-weight: 800;
}

.nav-actions {
  position: absolute;
  right: 24rpx;
  bottom: 18rpx;
  display: flex;
  align-items: center;
  gap: 18rpx;
  color: #111827;
  font-size: 30rpx;
}

.nav-dot {
  letter-spacing: 2rpx;
}

.nav-circle {
  font-weight: 800;
}

.tabs {
  position: relative;
  z-index: 1;
  display: flex;
  height: 64rpx;
  align-items: center;
  justify-content: center;
  gap: 76rpx;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 8rpx 24rpx rgba(15, 23, 42, 0.04);
}

.tab {
  position: relative;
  color: #1f2937;
  font-size: 30rpx;
  font-weight: 700;
}

.tab.active {
  color: #10b981;
}

.tab-dot {
  position: absolute;
  left: 50%;
  bottom: -18rpx;
  width: 10rpx;
  height: 10rpx;
  margin-left: -5rpx;
  border-radius: 999rpx;
  background: #10b981;
}

.content {
  height: calc(100vh - 176rpx);
  box-sizing: border-box;
  padding: 26rpx 28rpx 180rpx;
}

.feed-card {
  margin-bottom: 28rpx;
  padding: 28rpx;
  border-radius: 24rpx;
  background: #ffffff;
  box-shadow: 0 10rpx 28rpx rgba(15, 23, 42, 0.05);
}

.post-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 18rpx;
}

.author {
  display: flex;
  align-items: center;
  gap: 18rpx;
}

.avatar {
  display: flex;
  width: 92rpx;
  height: 92rpx;
  align-items: center;
  justify-content: center;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #111827, #64748b);
  color: #ffffff;
  font-size: 34rpx;
  font-weight: 800;
}

.nickname,
.date,
.post-text {
  display: block;
}

.nickname {
  color: #1f2937;
  font-size: 28rpx;
  font-weight: 800;
}

.date {
  margin-top: 6rpx;
  color: #cbd5e1;
  font-size: 26rpx;
  font-weight: 600;
}

.follow {
  display: flex;
  align-items: center;
  gap: 8rpx;
  color: #94a3b8;
  font-size: 26rpx;
}

.follow-heart {
  font-size: 34rpx;
}

.post-text {
  color: #111827;
  font-size: 29rpx;
  font-weight: 600;
  line-height: 1.45;
}

.media-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10rpx;
  margin-top: 22rpx;
}

.media-grid.video {
  grid-template-columns: 220rpx;
}

.media-item {
  position: relative;
  display: flex;
  height: 136rpx;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 10rpx;
  background: linear-gradient(135deg, #fef3c7, #fce7f3);
  color: #9f1239;
  font-size: 26rpx;
  font-weight: 800;
}

.media-grid.video .media-item {
  width: 220rpx;
  height: 300rpx;
  background: linear-gradient(180deg, #fb923c, #fed7aa);
  color: #ffffff;
}

.play-mask {
  position: absolute;
  left: 50%;
  top: 50%;
  display: flex;
  width: 92rpx;
  height: 92rpx;
  align-items: center;
  justify-content: center;
  margin: -46rpx 0 0 -46rpx;
  border: 6rpx solid rgba(255, 255, 255, 0.9);
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.22);
  font-size: 34rpx;
}

.post-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20rpx;
}

.like {
  display: flex;
  align-items: center;
  gap: 8rpx;
  color: #cbd5e1;
  font-size: 26rpx;
  font-weight: 700;
}

.like-icon {
  font-size: 30rpx;
}
</style>
