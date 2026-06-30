<template>
  <el-empty :description="description" :image-size="72">
    <slot />
  </el-empty>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ description?: string }>(), { description: "暂无数据" });
</script>
