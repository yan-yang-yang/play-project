<template>
  <main class="login-page">
    <section class="brand-panel">
      <div class="brand-content">
        <span class="brand-badge">✦</span>
        <p class="eyebrow">PLAYMATE OPERATIONS</p>
        <h1>让每一次陪伴<br />都有可靠的交付</h1>
        <p class="brand-description">统一管理玩家、陪玩师、游戏服务、订单履约与结算。</p>
        <div class="brand-metrics">
          <div><strong>统一</strong><span>业务工作台</span></div>
          <div><strong>安全</strong><span>权限与审计</span></div>
          <div><strong>高效</strong><span>运营协作</span></div>
        </div>
      </div>
    </section>

    <section class="form-panel">
      <form class="login-card" @submit.prevent="handleLogin">
        <div class="mobile-brand"><span>✦</span> 星伴管理系统</div>
        <p class="welcome">欢迎回来</p>
        <h2>登录运营管理后台</h2>
        <p class="hint">请输入后台管理员账号继续</p>

        <label>
          <span>账号</span>
          <el-input v-model.trim="form.username" size="large" placeholder="用户名或邮箱" clearable />
        </label>
        <label>
          <span>密码</span>
          <el-input
            v-model="form.password"
            size="large"
            type="password"
            placeholder="请输入登录密码"
            show-password
          />
        </label>
        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
        <el-button class="submit-button" type="primary" native-type="submit" :loading="loading">
          登录
        </el-button>
        <p class="dev-tip">开发预览：admin / Admin@123456</p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { loginAdmin } from "../api/auth";
import { useAuthStore } from "../stores/auth";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const loading = ref(false);
const errorMessage = ref("");
const form = reactive({
  username: "",
  password: ""
});

async function handleLogin() {
  errorMessage.value = "";
  if (!form.username || !form.password) {
    errorMessage.value = "请输入账号和密码";
    return;
  }

  loading.value = true;
  try {
    authStore.setSession(await loginAdmin(form));
    await router.replace(String(route.query.redirect || "/dashboard"));
  } catch (error) {
    if (import.meta.env.DEV && form.username === "admin" && form.password === "Admin@123456") {
      authStore.setMockSession();
      await router.replace(String(route.query.redirect || "/dashboard"));
      return;
    }
    errorMessage.value = error instanceof Error ? error.message : "登录失败，请稍后重试";
  } finally {
    loading.value = false;
  }
}
</script>
