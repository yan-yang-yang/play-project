<template>
  <el-form class="filter-form" :model="model" inline @submit.prevent="emit('search')">
    <div class="filter-form__fields"><slot /></div>
    <div class="filter-form__actions">
      <slot name="actions">
        <el-button @click="emit('reset')">重置</el-button>
        <el-button type="primary" native-type="submit" :loading="loading">查询</el-button>
      </slot>
    </div>
  </el-form>
</template>

<script setup lang="ts">
defineProps<{
  model: Record<string, unknown>;
  loading?: boolean;
}>();

const emit = defineEmits<{
  search: [];
  reset: [];
}>();
</script>

<style scoped>
.filter-form {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--xb-space-4);
  padding: var(--xb-space-4);
  border: 1px solid var(--xb-color-border);
  border-radius: var(--xb-radius-md);
  background: var(--xb-color-surface);
}

.filter-form__fields,
.filter-form__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--xb-space-3);
}

:deep(.el-form-item) {
  margin: 0;
}
</style>
