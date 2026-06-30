<template>
  <section class="panel">
    <header class="panel-header">
      <h2>电竞精英管理</h2>
      <div class="actions">
        <button class="primary-button">＋ 选秀</button>
        <button class="primary-button">审核绑定申请</button>
        <button class="primary-button">
          调整等级
          <span>⌄</span>
        </button>
        <button class="primary-button">设置成收押金</button>
        <button class="primary-button">设置晋级</button>
        <button class="danger-button">解绑</button>
      </div>
    </header>

    <div class="filters">
      <label class="field">
        <span>代号:</span>
        <input placeholder="代号" />
      </label>
      <label class="field">
        <span>用户编号:</span>
        <input placeholder="用户编号" />
      </label>
      <label class="field">
        <span>绑定状态:</span>
        <select>
          <option>请选择</option>
        </select>
      </label>
      <label class="field">
        <span>押金状态:</span>
        <select>
          <option>请选择</option>
        </select>
      </label>
      <label class="field">
        <span>相关游戏（已设置等级）:</span>
        <select>
          <option>请选择</option>
        </select>
      </label>
      <button class="search-button">⌕ 搜索</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="check-col"><input type="checkbox" /></th>
            <th>头像</th>
            <th>标记</th>
            <th>绑定状态</th>
            <th>绑定方式</th>
            <th>结算</th>
            <th>代号</th>
            <th>押金</th>
            <th>等级</th>
            <th>默认抽佣比例</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in elites" :key="item.code">
            <td class="check-col"><input type="checkbox" /></td>
            <td><div class="photo" :class="item.photoClass">{{ item.photoText }}</div></td>
            <td>常规</td>
            <td><span class="blue">等待绑定</span></td>
            <td>由电竞精英申请</td>
            <td><span class="green">允许</span></td>
            <td>
              <div>{{ item.alias }}</div>
              <small>{{ item.code }}</small>
            </td>
            <td>N/A</td>
            <td>0个</td>
            <td>未设置</td>
            <td class="op-col"><button>∕</button><button>▤</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
const elites = [
  { alias: "悄悄", code: "00031754", photoText: "悄", photoClass: "gray" },
  { alias: "褪色", code: "00031757", photoText: "褪", photoClass: "blue" },
  { alias: "蚊蚊", code: "00031307", photoText: "蚊", photoClass: "soft" },
  { alias: "清", code: "00031312", photoText: "清", photoClass: "gold" }
];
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
  gap: 6px;
}

.primary-button,
.danger-button {
  height: 34px;
  padding: 0 13px;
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
}

table {
  width: 100%;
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
  white-space: nowrap;
}

th {
  height: 42px;
  background: rgba(248, 250, 253, 0.88);
  color: #374151;
  font-weight: 800;
}

.check-col {
  width: 40px;
}

.photo {
  display: inline-flex;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  color: #ffffff;
  font-weight: 800;
}

.photo.gray {
  background: linear-gradient(135deg, #111827, #d1d5db);
}

.photo.blue {
  background: linear-gradient(135deg, #bfdbfe, #60a5fa);
}

.photo.soft {
  background: linear-gradient(135deg, #f9fafb, #111827);
}

.photo.gold {
  background: linear-gradient(135deg, #fde68a, #92400e);
}

.blue {
  color: #4f9cef;
}

.green {
  color: #4ade80;
}

small {
  display: block;
  margin-top: 2px;
  color: #9ca3af;
}

.op-col button {
  margin: 0 4px;
  border: none;
  background: transparent;
  color: #667085;
  cursor: pointer;
}
</style>
