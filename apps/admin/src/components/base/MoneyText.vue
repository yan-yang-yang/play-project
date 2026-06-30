<template><span class="money-text">{{ formatted }}</span></template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    valueCent: number;
    currency?: string;
  }>(),
  { currency: "CNY" }
);

const formatted = computed(() =>
  new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: props.currency,
    minimumFractionDigits: 2
  }).format(props.valueCent / 100)
);
</script>

<style scoped>
.money-text {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
</style>
