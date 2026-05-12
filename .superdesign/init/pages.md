# Pages

## `/pages/index/index` Home Page

Entry: `apps/miniapp/src/pages/index/index.vue`

Dependencies:

- `apps/miniapp/src/pages/index/index.vue`
- `apps/miniapp/src/App.vue`
- `apps/miniapp/src/pages.json`

Full source:

```vue
<template>
  <view class="page">
    <view class="hero">
      <text class="title">陪玩小程序</text>
      <text class="subtitle">先搭好首页、登录、列表和订单的基础入口</text>
    </view>

    <view class="grid">
      <view class="card" v-for="item in entries" :key="item.title">
        <text class="card-title">{{ item.title }}</text>
        <text class="card-desc">{{ item.desc }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const entries = [
  {
    title: "找陪玩",
    desc: "后续接入分类、筛选、详情"
  },
  {
    title: "我的订单",
    desc: "后续接入下单和订单状态"
  },
  {
    title: "陪玩师入驻",
    desc: "后续接入资料提交和审核"
  }
];
</script>

<style scoped>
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
</style>
```

