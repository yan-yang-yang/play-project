<template>
  <header class="page-header">
    <div>
      <h1>{{ title }}</h1>
      <p v-if="description">{{ description }}</p>
    </div>
    <div class="page-header__actions">
      <slot />
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
}>();
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--xb-space-4);
}

h1 {
  margin: 0;
  color: var(--xb-color-text);
  font-size: 20px;
  line-height: 28px;
}

p {
  margin: var(--xb-space-1) 0 0;
  color: var(--xb-color-text-secondary);
  font-size: 13px;
}

.page-header__actions {
  display: flex;
  align-items: center;
  gap: var(--xb-space-2);
}
</style>
