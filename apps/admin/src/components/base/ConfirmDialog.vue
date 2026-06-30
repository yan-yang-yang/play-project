<template>
  <el-dialog v-model="visible" :title="title" width="440px" append-to-body>
    <p class="confirm-dialog__message">{{ message }}</p>
    <el-input
      v-if="requireReason"
      v-model="reason"
      type="textarea"
      :rows="3"
      maxlength="200"
      show-word-limit
      placeholder="请输入操作原因"
    />
    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button
        :type="danger ? 'danger' : 'primary'"
        :loading="loading"
        :disabled="requireReason && !reason.trim()"
        @click="emit('confirm', reason.trim())"
      >
        确认
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

const visible = defineModel<boolean>({ required: true });
const props = defineProps<{
  title: string;
  message: string;
  requireReason?: boolean;
  danger?: boolean;
  loading?: boolean;
}>();
const emit = defineEmits<{
  confirm: [reason: string];
}>();
const reason = ref("");

watch(visible, (isVisible) => {
  if (!isVisible) reason.value = "";
});

void props;
</script>

<style scoped>
.confirm-dialog__message {
  margin: 0 0 var(--xb-space-4);
  color: var(--xb-color-text-secondary);
  line-height: 1.6;
}
</style>
