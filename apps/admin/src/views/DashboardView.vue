<template>
  <div class="dashboard">
    <el-row :gutter="16">
      <el-col v-for="card in cards" :key="card.title" :span="6">
        <el-card shadow="never">
          <div class="card-title">{{ card.title }}</div>
          <div class="card-value">{{ card.value }}</div>
        </el-card>
      </el-col>
    </el-row>

    <el-card class="todo-card" shadow="never">
      <template #header>基础架构已就绪</template>
      <el-timeline>
        <el-timeline-item>后续接入管理员登录与 RBAC 权限</el-timeline-item>
        <el-timeline-item>后续接入用户、陪玩师、订单、财务模块</el-timeline-item>
        <el-timeline-item>后续接入数据看板和操作日志</el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const cards = [
  {
    title: "今日订单",
    value: "0"
  },
  {
    title: "今日成交",
    value: "0.00"
  },
  {
    title: "待审核陪玩师",
    value: "0"
  },
  {
    title: "待处理投诉",
    value: "0"
  }
];
</script>

<style scoped>
.dashboard {
  display: grid;
  gap: 16px;
}

.card-title {
  color: #64748b;
  font-size: 14px;
}

.card-value {
  margin-top: 8px;
  color: #111827;
  font-size: 28px;
  font-weight: 700;
}

.todo-card {
  margin-top: 8px;
}
</style>
