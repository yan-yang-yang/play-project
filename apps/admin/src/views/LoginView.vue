<template>
  <main class="login-page">
    <div class="brand-mark">
      <span class="brand-star">☆</span>
    </div>

    <section class="login-card">
      <h1>用户登录</h1>
      <p>星伴超级跟单系统</p>

      <form class="login-form" @submit.prevent="handleLogin">
        <label class="form-field">
          <span>登录名/邮箱/手机号</span>
          <input v-model.trim="form.account" autocomplete="username" placeholder="登录名/邮箱/手机号" />
        </label>

        <label class="form-field">
          <span class="password-label">
            登录密码
            <a href="#">忘记密码?</a>
          </span>
          <input
            v-model="form.password"
            autocomplete="current-password"
            placeholder="登录密码"
            type="password"
          />
        </label>

        <p v-if="errorMessage" class="form-error">{{ errorMessage }}</p>
        <button type="submit" :disabled="loading">{{ loading ? "登录中..." : "登录" }}</button>
      </form>
    </section>

    <div class="scene scene-left">
      <div class="bike-wheel first" />
      <div class="bike-wheel second" />
      <div class="person rider" />
      <div class="map-pin" />
      <div class="path-line" />
    </div>

    <div class="scene scene-right">
      <div class="person runner" />
      <div class="person jumper" />
      <div class="spark spark-one" />
      <div class="spark spark-two" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { loginAdmin } from "@/api/auth";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();
const loading = ref(false);
const errorMessage = ref("");
const form = reactive({
  account: "",
  password: ""
});

async function handleLogin() {
  errorMessage.value = "";

  if (!form.account || !form.password) {
    errorMessage.value = "请输入登录名和密码";
    return;
  }

  loading.value = true;
  try {
    const session = await loginAdmin({
      username: form.account,
      password: form.password
    });

    authStore.setSession({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      username: session.user.username,
      displayName: session.user.displayName,
      role: session.user.role
    });
    router.push("/home");
  } catch (error) {
    if (import.meta.env.DEV && form.account === "admin" && form.password === "Admin@123456") {
      authStore.setSession({
        accessToken: "mock-access-token",
        refreshToken: "mock-refresh-token",
        username: "admin",
        displayName: "星伴超级管理员",
        role: "super_admin"
      });
      router.push("/home");
      return;
    }

    errorMessage.value = error instanceof Error ? error.message : "登录失败，请稍后重试";
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.login-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at 31% 78%, rgba(252, 211, 77, 0.16), transparent 18%),
    radial-gradient(circle at 61% 81%, rgba(244, 114, 182, 0.08), transparent 9%),
    #ffffff;
}

.brand-mark {
  position: absolute;
  top: 62px;
  left: 50%;
  z-index: 2;
  width: 72px;
  height: 72px;
  transform: translateX(-50%);
  color: #5aa6ec;
  text-align: center;
}

.brand-star {
  display: block;
  transform: rotate(-10deg);
  color: transparent;
  -webkit-text-stroke: 4px #5aa6ec;
  font-size: 78px;
  font-weight: 800;
  line-height: 72px;
  text-shadow: 0 5px 0 rgba(90, 166, 236, 0.14);
}

.login-card {
  position: absolute;
  top: 146px;
  left: 50%;
  z-index: 3;
  width: 350px;
  min-height: 324px;
  padding: 34px 36px 46px;
  transform: translateX(-50%);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 6px 24px rgba(26, 45, 80, 0.08);
}

.login-card h1 {
  margin: 0;
  color: #1f2937;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
}

.login-card p {
  margin: 12px 0 28px;
  color: #c9cdd8;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
}

.login-form {
  display: grid;
  gap: 21px;
}

.form-field {
  display: grid;
  gap: 10px;
  color: #1f2937;
  font-size: 12px;
  font-weight: 700;
}

.password-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.password-label a {
  color: #2993c9;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
}

.form-field input {
  width: 100%;
  height: 33px;
  padding: 0 14px;
  border: none;
  border-radius: 2px;
  outline: none;
  background: #fafafa;
  color: #1f2937;
  font-size: 12px;
}

.form-field input::placeholder {
  color: #c5cbd8;
}

.login-form button {
  width: 100%;
  height: 34px;
  margin-top: 2px;
  border: none;
  border-radius: 4px;
  background: #69a9f2;
  color: #ffffff;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}

.login-form button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.form-error {
  margin: -8px 0 -4px;
  color: #ef4444;
  font-size: 12px;
}

.scene {
  position: absolute;
  bottom: 0;
  height: 210px;
  pointer-events: none;
}

.scene-left {
  left: 24px;
  width: 410px;
}

.scene-right {
  right: 42px;
  width: 292px;
}

.bike-wheel {
  position: absolute;
  bottom: 22px;
  width: 74px;
  height: 74px;
  border: 2px solid #9fb0bf;
  border-radius: 999px;
}

.bike-wheel::before,
.bike-wheel::after {
  position: absolute;
  inset: 14px;
  border-top: 2px solid #9fb0bf;
  content: "";
}

.bike-wheel::after {
  transform: rotate(65deg);
}

.bike-wheel.first {
  left: 54px;
}

.bike-wheel.second {
  left: 172px;
}

.person {
  position: absolute;
  width: 36px;
  height: 96px;
  border-radius: 18px 18px 4px 4px;
  background: #1996df;
}

.person::before {
  position: absolute;
  top: -24px;
  left: 10px;
  width: 23px;
  height: 23px;
  border-radius: 999px;
  background: #1996df;
  content: "";
}

.rider {
  left: 118px;
  bottom: 76px;
  height: 70px;
  transform: rotate(-16deg);
}

.runner {
  left: 28px;
  bottom: 18px;
  transform: rotate(-8deg);
}

.jumper {
  right: 48px;
  bottom: 10px;
  height: 86px;
  transform: rotate(16deg);
  background: #52c38b;
}

.jumper::before {
  background: #52c38b;
}

.map-pin {
  position: absolute;
  left: 214px;
  bottom: 118px;
  width: 25px;
  height: 35px;
  border-radius: 16px 16px 16px 0;
  transform: rotate(-45deg);
  background: #54bf91;
}

.map-pin::after {
  position: absolute;
  top: 9px;
  left: 9px;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #ffffff;
  content: "";
}

.path-line {
  position: absolute;
  left: 18px;
  bottom: 96px;
  width: 318px;
  height: 94px;
  border-top: 18px solid rgba(252, 211, 77, 0.16);
  border-radius: 50%;
}

.spark {
  position: absolute;
  width: 56px;
  height: 48px;
  border-radius: 50% 48% 60% 45%;
  background: #159fe7;
}

.spark-one {
  left: 6px;
  bottom: 100px;
}

.spark-two {
  right: 6px;
  bottom: 88px;
}
</style>
