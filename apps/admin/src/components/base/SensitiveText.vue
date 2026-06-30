<template>
  <span>{{ visible ? value : maskedValue }}</span>
  <el-button v-if="revealable" link type="primary" @click="visible = !visible">
    {{ visible ? "隐藏" : "查看" }}
  </el-button>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const props = withDefaults(
  defineProps<{
    value: string;
    visibleStart?: number;
    visibleEnd?: number;
    revealable?: boolean;
  }>(),
  {
    visibleStart: 3,
    visibleEnd: 4,
    revealable: false
  }
);

const visible = ref(false);
const maskedValue = computed(() => {
  if (props.value.length <= props.visibleStart + props.visibleEnd) return "***";
  const start = props.value.slice(0, props.visibleStart);
  const end = props.visibleEnd ? props.value.slice(-props.visibleEnd) : "";
  return `${start}${"*".repeat(Math.min(6, props.value.length - props.visibleStart - props.visibleEnd))}${end}`;
});
</script>
