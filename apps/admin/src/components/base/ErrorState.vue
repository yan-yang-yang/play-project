<template>
  <el-result icon="error" :title="title" :sub-title="description">
    <template #extra><el-button type="primary" @click="emit('retry')">重新加载</el-button></template>
  </el-result>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    description?: string;
  }>(),
  {
    title: "加载失败",
    description: "暂时无法获取数据，请稍后重试"
  }
);

const emit = defineEmits<{ retry: [] }>();
</script>
