<template>
  <section class="placeholder-panel">
    <h2>{{ title }}</h2>
    <p>页面路由已接入，具体内容后续继续搭建。</p>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const title = computed(() => String(route.meta.title || "功能页面"));
</script>

<style scoped>
.placeholder-panel {
  position: relative;
  z-index: 1;
  min-height: 300px;
  padding: 42px;
  border: 1px solid #eef1f6;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 3px 14px rgba(31, 41, 55, 0.03);
}

.placeholder-panel h2 {
  margin: 0;
  color: #1f2937;
  font-size: 18px;
  font-weight: 800;
}

.placeholder-panel p {
  margin: 12px 0 0;
  color: #9ca3af;
  font-size: 13px;
}
</style>
