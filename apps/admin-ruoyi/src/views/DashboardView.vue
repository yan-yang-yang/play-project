<template>
  <section class="dashboard">
    <header class="page-header">
      <div>
        <p>运营工作台</p>
        <h1>早上好，{{ authStore.displayName }}</h1>
        <span>今天也一起把陪玩服务做得更稳一点。</span>
      </div>
      <div class="date-card">
        <small>{{ weekday }}</small>
        <strong>{{ dateText }}</strong>
      </div>
    </header>

    <div class="metric-grid">
      <article v-for="metric in metrics" :key="metric.label" class="metric-card">
        <span class="metric-icon" :style="{ background: metric.background, color: metric.color }">
          <el-icon><component :is="metric.icon" /></el-icon>
        </span>
        <div><p>{{ metric.label }}</p><strong>{{ metric.value }}</strong><small>{{ metric.tip }}</small></div>
      </article>
    </div>

    <div class="dashboard-grid">
      <article class="todo-card">
        <div class="card-heading"><div><p>待办事项</p><h2>需要你关注</h2></div><span>6 项</span></div>
        <button v-for="item in todos" :key="item.title" type="button" @click="router.push(item.path)">
          <span class="todo-dot" :class="item.level" />
          <span><strong>{{ item.title }}</strong><small>{{ item.description }}</small></span>
          <em>{{ item.count }}</em>
          <b>›</b>
        </button>
      </article>

      <article class="quick-card">
        <div class="card-heading"><div><p>快捷入口</p><h2>常用操作</h2></div></div>
        <div class="quick-grid">
          <button v-for="item in shortcuts" :key="item.title" type="button" @click="router.push(item.path)">
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.title }}</span>
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { Coin, List, Monitor, UserFilled } from "@element-plus/icons-vue";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();
const now = new Date();
const weekday = new Intl.DateTimeFormat("zh-CN", { weekday: "long" }).format(now);
const dateText = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric" }).format(now);

const metrics = computed(() => [
  { label: "今日订单", value: "128", tip: "较昨日 +12.4%", icon: List, background: "#eaf2ff", color: "#4078e0" },
  { label: "待审核陪玩师", value: "16", tip: "3 项即将超时", icon: UserFilled, background: "#fff3e7", color: "#e48736" },
  { label: "进行中服务", value: "42", tip: "履约正常", icon: Monitor, background: "#eaf9f3", color: "#2b9b70" },
  { label: "今日成交额", value: "¥ 26,580", tip: "较昨日 +8.2%", icon: Coin, background: "#f2edff", color: "#7656d6" }
]);

const todos = [
  { title: "陪玩师入驻审核", description: "有新的实名认证资料等待处理", count: "16", level: "warning", path: "/user/esports-elites" },
  { title: "异常订单处理", description: "退款或履约异常需要人工介入", count: "4", level: "danger", path: "/trade/orders" },
  { title: "游戏服务配置", description: "部分服务项目尚未设置价格", count: "7", level: "info", path: "/game/list" }
];

const shortcuts = [
  { title: "玩家管理", icon: UserFilled, path: "/user/players" },
  { title: "陪玩师审核", icon: Monitor, path: "/user/esports-elites" },
  { title: "订单管理", icon: List, path: "/trade/orders" },
  { title: "结算管理", icon: Coin, path: "/trade/settlement" }
];
</script>
