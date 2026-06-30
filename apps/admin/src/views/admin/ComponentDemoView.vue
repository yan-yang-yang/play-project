<template>
  <div class="component-demo">
    <PageHeader
      title="后台组件验收"
      description="用于第一批 B1 工程基线验收：统一筛选、表格、状态、金额、脱敏、空状态和确认弹窗。"
    >
      <el-button @click="showError = !showError">切换错误态</el-button>
      <el-button type="primary" @click="confirmVisible = true">审核通过示例</el-button>
    </PageHeader>

    <FilterForm :model="filters" :loading="loading" @search="handleSearch" @reset="handleReset">
      <el-form-item label="陪玩师">
        <el-input v-model="filters.keyword" clearable placeholder="昵称 / 手机号" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="filters.status" clearable placeholder="全部状态" style="width: 150px">
          <el-option label="待审核" value="pending" />
          <el-option label="已通过" value="approved" />
          <el-option label="已驳回" value="rejected" />
        </el-select>
      </el-form-item>
    </FilterForm>

    <ErrorState
      v-if="showError"
      title="数据加载失败"
      description="这是统一错误态示例，后续业务页面直接复用。"
      @retry="showError = false"
    />

    <DataTable
      v-else
      :rows="filteredRows"
      :columns="columns"
      :loading="loading"
      row-key="id"
      selectable
      @selection-change="selectedCount = $event.length"
    >
      <template #cell-status="{ row }">
        <StatusTag
          :label="statusMap[String(row.status)].label"
          :tone="statusMap[String(row.status)].tone"
        />
      </template>

      <template #cell-phone="{ row }">
        <SensitiveText :value="String(row.phone)" revealable />
      </template>

      <template #cell-incomeCent="{ row }">
        <MoneyText :value-cent="Number(row.incomeCent)" />
      </template>
    </DataTable>

    <div class="component-demo__footer">
      <span>已选 {{ selectedCount }} 条</span>
      <span>当前样例数据 {{ filteredRows.length }} 条</span>
    </div>

    <ConfirmDialog
      v-model="confirmVisible"
      title="确认审核通过"
      message="通过后该陪玩师可以上架服务并开始接单。"
      @confirm="handleConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import {
  ConfirmDialog,
  DataTable,
  ErrorState,
  FilterForm,
  MoneyText,
  PageHeader,
  SensitiveText,
  StatusTag,
  type DataTableColumn
} from "@/components/base";

const loading = ref(false);
const showError = ref(false);
const confirmVisible = ref(false);
const selectedCount = ref(0);

const filters = reactive({
  keyword: "",
  status: ""
});

const columns: DataTableColumn[] = [
  { key: "nickname", label: "陪玩师", minWidth: 140 },
  { key: "status", label: "审核状态", width: 120, align: "center" },
  { key: "phone", label: "手机号", width: 180 },
  { key: "game", label: "擅长游戏", minWidth: 140 },
  { key: "incomeCent", label: "累计收入", width: 140, align: "right" }
];

const rows = [
  {
    id: "p_1001",
    nickname: "小鹿不迷路",
    status: "pending",
    phone: "13800138001",
    game: "王者荣耀",
    incomeCent: 128800
  },
  {
    id: "p_1002",
    nickname: "星河陪练",
    status: "approved",
    phone: "13900139002",
    game: "英雄联盟",
    incomeCent: 986600
  },
  {
    id: "p_1003",
    nickname: "野区猫猫",
    status: "rejected",
    phone: "13700137003",
    game: "和平精英",
    incomeCent: 0
  }
];

const statusMap: Record<string, { label: string; tone: "success" | "warning" | "danger" }> = {
  pending: { label: "待审核", tone: "warning" },
  approved: { label: "已通过", tone: "success" },
  rejected: { label: "已驳回", tone: "danger" }
};

const filteredRows = computed(() =>
  rows.filter((row) => {
    const keywordMatched =
      !filters.keyword || row.nickname.includes(filters.keyword) || row.phone.includes(filters.keyword);
    const statusMatched = !filters.status || row.status === filters.status;

    return keywordMatched && statusMatched;
  })
);

function handleSearch() {
  loading.value = true;
  window.setTimeout(() => {
    loading.value = false;
  }, 300);
}

function handleReset() {
  filters.keyword = "";
  filters.status = "";
}

function handleConfirm() {
  confirmVisible.value = false;
}
</script>

<style scoped>
.component-demo {
  position: relative;
  z-index: 1;
  display: grid;
  gap: var(--xb-space-5);
  padding: var(--xb-space-6);
  border: 1px solid var(--xb-color-border);
  border-radius: var(--xb-radius-lg);
  background: rgba(255, 255, 255, 0.9);
  box-shadow: var(--xb-shadow-card);
}

.component-demo__footer {
  display: flex;
  justify-content: space-between;
  color: var(--xb-color-text-secondary);
  font-size: 13px;
}
</style>
