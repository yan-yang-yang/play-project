<template>
  <section class="panel">
    <header class="panel-header">
      <h2>{{ config.panelTitle }}</h2>
      <div class="actions" v-if="config.actions.length">
        <button
          v-for="action in config.actions"
          :key="action.label"
          :class="action.type === 'danger' ? 'danger-button' : 'primary-button'"
        >
          {{ action.label }}
        </button>
      </div>
    </header>

    <div class="filters" :class="{ dense: config.filters.length > 8 }" v-if="config.filters.length">
      <label class="field" v-for="field in config.filters" :key="field.label">
        <span>{{ field.label }}:</span>
        <select v-if="field.type === 'select'">
          <option>{{ field.placeholder }}</option>
        </select>
        <div class="date-input" v-else-if="field.type === 'date'">
          <input :placeholder="field.placeholder" />
          <em>▦</em>
        </div>
        <input v-else :placeholder="field.placeholder" />
      </label>
      <button class="search-button">⌕ 搜索</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="check-col"><input type="checkbox" /></th>
            <th v-for="column in config.columns" :key="column.key">{{ column.label }}</th>
          </tr>
        </thead>
        <tbody v-if="config.rows.length">
          <tr v-for="(row, rowIndex) in config.rows" :key="rowIndex">
            <td class="check-col"><input type="checkbox" /></td>
            <td v-for="column in config.columns" :key="column.key">
              <div v-if="column.type === 'cover'" class="cover">{{ row[column.key] }}</div>
              <span v-else-if="column.type === 'green'" class="green">{{ row[column.key] }}</span>
              <span v-else-if="column.type === 'blue'" class="blue">{{ row[column.key] }}</span>
              <span v-else-if="column.type === 'actions'" class="op-col">{{ row[column.key] }}</span>
              <span v-else>{{ row[column.key] }}</span>
            </td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td class="empty-cell" :colspan="config.columns.length + 1">暂无数据</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

interface FieldConfig {
  label: string;
  placeholder: string;
  type?: "input" | "select" | "date";
}

interface ColumnConfig {
  key: string;
  label: string;
  type?: "cover" | "green" | "blue" | "actions";
}

interface PageConfig {
  panelTitle: string;
  actions: Array<{ label: string; type?: "primary" | "danger" }>;
  filters: FieldConfig[];
  columns: ColumnConfig[];
  rows: Array<Record<string, string>>;
}

const route = useRoute();

const cover = "封面";

const pageConfigs: Record<string, PageConfig> = {
  gameCategories: {
    panelTitle: "游戏分类管理",
    actions: [
      { label: "＋ 新增" },
      { label: "删除", type: "danger" }
    ],
    filters: [],
    columns: [
      { key: "index", label: "序号" },
      { key: "cover", label: "封面图", type: "cover" },
      { key: "name", label: "名称" },
      { key: "gameCount", label: "游戏数量" },
      { key: "createdAt", label: "添加时间" },
      { key: "actions", label: "操作", type: "actions" }
    ],
    rows: [
      { index: "1", cover, name: "语音聊天", gameCount: "1个", createdAt: "2026-05-01 04:20:23", actions: "∕  小" },
      { index: "2", cover, name: "无限契约", gameCount: "1个", createdAt: "2026-04-28 21:01:55", actions: "∕  小" },
      { index: "3", cover, name: "三角洲", gameCount: "1个", createdAt: "2026-05-01 05:02:55", actions: "∕  小" }
    ]
  },
  gameList: {
    panelTitle: "游戏管理",
    actions: [
      { label: "＋ 新增" },
      { label: "删除", type: "danger" }
    ],
    filters: [
      { label: "所属分类", placeholder: "请选择", type: "select" },
      { label: "游戏名称", placeholder: "游戏名称" }
    ],
    columns: [
      { key: "index", label: "序号" },
      { key: "status", label: "状态", type: "green" },
      { key: "cover", label: "封面图", type: "cover" },
      { key: "category", label: "分类" },
      { key: "name", label: "游戏名称" },
      { key: "serviceCount", label: "服务项" },
      { key: "linkCount", label: "购买链接" },
      { key: "actions", label: "操作", type: "actions" }
    ],
    rows: [
      { index: "3", status: "发布", cover, category: "三角洲", name: "三角洲行动", serviceCount: "13个", linkCount: "0个", actions: "∕  ♢  ▯  小" },
      { index: "2", status: "发布", cover, category: "语音聊天", name: "语聊", serviceCount: "12个", linkCount: "3个", actions: "∕  ♢  ▯  小" },
      { index: "1", status: "发布", cover, category: "无限契约", name: "无限契约", serviceCount: "29个", linkCount: "0个", actions: "∕  ♢  ▯  小" }
    ]
  },
  gamePurchaseLinks: {
    panelTitle: "购买链接管理",
    actions: [
      { label: "＋ 新增" },
      { label: "删除", type: "danger" }
    ],
    filters: [
      { label: "游戏名称", placeholder: "游戏名称" },
      { label: "服务项名称", placeholder: "服务项名称" },
      { label: "使用玩家专属服务码", placeholder: "使用玩家专属服务码" },
      { label: "使用玩家昵称", placeholder: "使用玩家昵称" },
      { label: "使用玩家手机号", placeholder: "使用玩家手机号" }
    ],
    columns: [
      { key: "serial", label: "下单小程序码" },
      { key: "qr", label: "下单二维码" },
      { key: "link", label: "购买链接", type: "blue" },
      { key: "game", label: "游戏名称" },
      { key: "service", label: "服务项" },
      { key: "price", label: "自定义价格" },
      { key: "usage", label: "使用情况", type: "green" },
      { key: "user", label: "" },
      { key: "actions", label: "操作", type: "actions" }
    ],
    rows: [
      { serial: "已过期", qr: "已过期", link: "复制", game: "语聊", service: "连麦聊天-0.5H", price: "￥0.01", usage: "已使用", user: "7ne", actions: "▯" },
      { serial: "已过期", qr: "已过期", link: "复制", game: "语聊", service: "文字聊天-0.5H", price: "￥1.00", usage: "已使用", user: "筱（", actions: "▯" },
      { serial: "已过期", qr: "已过期", link: "复制", game: "语聊", service: "挂麦挂机-0.5H", price: "￥1.00", usage: "已使用", user: "巧乐兹", actions: "▯" }
    ]
  },
  gameTempServices: {
    panelTitle: "游戏临时服务管理",
    actions: [
      { label: "＋ 新增" },
      { label: "删除", type: "danger" }
    ],
    filters: [
      { label: "游戏名称", placeholder: "游戏名称" },
      { label: "服务项名称", placeholder: "服务项名称" }
    ],
    columns: [
      { key: "cover", label: "封面图" },
      { key: "mark", label: "标记" },
      { key: "game", label: "游戏名称" },
      { key: "service", label: "服务名称" },
      { key: "price", label: "价格" },
      { key: "ratio", label: "抽佣比例" },
      { key: "added", label: "添加" },
      { key: "actions", label: "操作" }
    ],
    rows: []
  },
  gameTasks: {
    panelTitle: "游戏任务管理",
    actions: [
      { label: "＋ 创建售后单" },
      { label: "＋ 暂玩乐下单" },
      { label: "确认任务单" }
    ],
    filters: [
      { label: "任务类型", placeholder: "请选择", type: "select" },
      { label: "任务状态", placeholder: "请选择", type: "select" },
      { label: "任务支付方式", placeholder: "请选择", type: "select" },
      { label: "了解我们的渠道", placeholder: "请选择", type: "select" },
      { label: "所属玩家", placeholder: "所属玩家" },
      { label: "分配电竞精英包含", placeholder: "分配电竞精英包含" },
      { label: "游戏名称", placeholder: "游戏名称" },
      { label: "服务项名称", placeholder: "服务项名称" },
      { label: "任务单号", placeholder: "任务单号" },
      { label: "订单号", placeholder: "订单号" },
      { label: "下单起始时间", placeholder: "", type: "date" },
      { label: "下单截止时间", placeholder: "", type: "date" },
      { label: "是否正在申请验收", placeholder: "请选择", type: "select" },
      { label: "确认情况", placeholder: "请选择", type: "select" },
      { label: "是否已评价", placeholder: "请选择", type: "select" },
      { label: "派单客服姓名", placeholder: "派单客服姓名" },
      { label: "排序方式", placeholder: "请选择", type: "select" }
    ],
    columns: [
      { key: "status", label: "任务状态", type: "blue" },
      { key: "confirm", label: "确认情况" },
      { key: "type", label: "任务类型", type: "blue" },
      { key: "pay", label: "支付方式", type: "green" },
      { key: "refund", label: "退款笔数" },
      { key: "waiting", label: "待验收", type: "green" },
      { key: "settlement", label: "电竞精英结算情况" },
      { key: "rating", label: "评价" },
      { key: "game", label: "游戏" },
      { key: "actions", label: "操作", type: "actions" }
    ],
    rows: [
      { status: "进行中", confirm: "N/A", type: "常规", pay: "微信支付", refund: "0笔", waiting: "0个", settlement: "已申请0/未申请1", rating: "N/A", game: "娱乐\n无限", actions: "▤" },
      { status: "已完成", confirm: "N/A", type: "常规", pay: "微信支付", refund: "0笔", waiting: "0个", settlement: "已申请0/未申请1", rating: "N/A", game: "连麦\n三角", actions: "▤" }
    ]
  },
  gameEliteWorkload: {
    panelTitle: "电竞精英工作量统计",
    actions: [],
    filters: [
      { label: "代号", placeholder: "代号" },
      { label: "相关游戏", placeholder: "请选择", type: "select" },
      { label: "派单起始时间", placeholder: "", type: "date" },
      { label: "派单截止时间", placeholder: "", type: "date" },
      { label: "排序方式", placeholder: "请选择", type: "select" }
    ],
    columns: [
      { key: "alias", label: "代号" },
      { key: "memberCode", label: "会员编号" },
      { key: "dispatchCount", label: "派单次数" },
      { key: "amount", label: "结算金额" }
    ],
    rows: [
      { alias: "悄悄", memberCode: "00031754", dispatchCount: "0次", amount: "0.00元" },
      { alias: "褪色", memberCode: "00031575", dispatchCount: "0次", amount: "0.00元" },
      { alias: "蚊蚊", memberCode: "00031307", dispatchCount: "0次", amount: "0.00元" },
      { alias: "清", memberCode: "00031312", dispatchCount: "0次", amount: "0.00元" },
      { alias: "So", memberCode: "00031303", dispatchCount: "0次", amount: "0.00元" },
      { alias: "柒", memberCode: "00031277", dispatchCount: "0次", amount: "0.00元" }
    ]
  }
};

const config = computed(() => pageConfigs[String(route.name)] || pageConfigs.gameCategories);
</script>

<style scoped>
.panel {
  position: relative;
  z-index: 1;
  overflow: hidden;
  border: 1px solid #eef1f6;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 3px 14px rgba(31, 41, 55, 0.03);
}

.panel-header {
  display: flex;
  min-height: 62px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 28px;
  border-bottom: 1px solid #edf0f5;
}

.panel-header h2 {
  margin: 0;
  color: #1f2937;
  font-size: 16px;
  font-weight: 800;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.primary-button,
.danger-button {
  height: 34px;
  padding: 0 16px;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}

.primary-button {
  background: #4f8ff7;
}

.danger-button {
  background: #ec407a;
}

.filters {
  display: grid;
  grid-template-columns: repeat(4, minmax(150px, 1fr));
  gap: 14px 16px;
  padding: 26px 28px 18px;
}

.filters.dense {
  grid-template-columns: repeat(4, minmax(140px, 1fr));
}

.field {
  display: grid;
  gap: 9px;
  color: #1f2937;
  font-size: 12px;
  font-weight: 700;
}

.field input,
.field select {
  width: 100%;
  height: 34px;
  padding: 0 12px;
  border: 1px solid #e4e8f0;
  border-radius: 4px;
  outline: none;
  background: rgba(255, 255, 255, 0.88);
  color: #6b7280;
  font-size: 12px;
}

.date-input {
  display: grid;
  grid-template-columns: 1fr 34px;
}

.date-input input {
  border-radius: 4px 0 0 4px;
}

.date-input em {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e4e8f0;
  border-left: none;
  border-radius: 0 4px 4px 0;
  background: #f4f6fa;
  color: #9ca3af;
  font-style: normal;
}

.search-button {
  width: 86px;
  height: 34px;
  align-self: end;
  border: none;
  border-radius: 4px;
  background: #eef5ff;
  color: #2f80ed;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}

.table-wrap {
  padding: 0 28px 28px;
  overflow-x: auto;
}

table {
  width: 100%;
  min-width: 860px;
  border-collapse: collapse;
  background: rgba(255, 255, 255, 0.74);
  color: #1f2937;
  font-size: 12px;
}

th,
td {
  height: 54px;
  padding: 0 12px;
  border: 1px solid #edf0f5;
  text-align: center;
  white-space: pre-line;
}

th {
  height: 42px;
  background: rgba(248, 250, 253, 0.88);
  color: #374151;
  font-weight: 800;
  white-space: nowrap;
}

.check-col {
  width: 40px;
}

.cover {
  display: inline-flex;
  width: 36px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border: 1px solid #f1d9ec;
  border-radius: 3px;
  background: linear-gradient(135deg, #fff7ed, #fce7f3);
  color: #ec4899;
  font-size: 10px;
  font-weight: 800;
}

.green {
  color: #4ade80;
}

.blue {
  color: #4f9cef;
}

.op-col {
  color: #667085;
  letter-spacing: 8px;
}

.empty-cell {
  height: 130px;
  color: #9ca3af;
}
</style>
