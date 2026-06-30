<template>
  <el-tag :type="tagType" effect="light" round>{{ label }}</el-tag>
</template>

<script setup lang="ts">
import { computed } from "vue";

type StatusTone = "success" | "warning" | "danger" | "info" | "primary";

const props = withDefaults(
  defineProps<{
    label: string;
    tone?: StatusTone;
  }>(),
  { tone: "info" }
);

const tagType = computed(() => (props.tone === "primary" ? undefined : props.tone));
</script>
