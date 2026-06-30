<template>
  <section class="placeholder-card">
    <span>BUILDING</span>
    <h1>{{ route.meta.title || "功能建设中" }}</h1>
    <p>若依前端迁移骨架已经就位，该业务模块将在后续批次接入真实接口。</p>
    <el-button type="primary" plain @click="router.push('/dashboard')">返回工作台</el-button>
  </section>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
</script>
