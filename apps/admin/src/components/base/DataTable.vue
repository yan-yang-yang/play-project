<template>
  <el-table
    v-loading="loading"
    :data="rows"
    :row-key="rowKey"
    border
    @selection-change="emit('selectionChange', $event)"
  >
    <el-table-column v-if="selectable" type="selection" width="48" />
    <el-table-column
      v-for="column in columns"
      :key="column.key"
      :prop="column.key"
      :label="column.label"
      :min-width="column.minWidth"
      :width="column.width"
      :align="column.align || 'left'"
    >
      <template #default="scope">
        <slot :name="`cell-${column.key}`" :row="scope.row" :value="scope.row[column.key]">
          {{ scope.row[column.key] ?? "-" }}
        </slot>
      </template>
    </el-table-column>
    <template #empty><slot name="empty"><EmptyState /></slot></template>
  </el-table>
</template>

<script setup lang="ts">
import EmptyState from "./EmptyState.vue";

export interface DataTableColumn {
  key: string;
  label: string;
  width?: number | string;
  minWidth?: number | string;
  align?: "left" | "center" | "right";
}

withDefaults(
  defineProps<{
    rows: Array<Record<string, unknown>>;
    columns: DataTableColumn[];
    rowKey?: string;
    loading?: boolean;
    selectable?: boolean;
  }>(),
  { rowKey: "id" }
);

const emit = defineEmits<{
  selectionChange: [rows: Array<Record<string, unknown>>];
}>();
</script>
