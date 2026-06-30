<template>
  <section class="panel">
    <header class="panel-header">
      <h2>员工管理</h2>
      <button class="primary-button">＋ 新增</button>
    </header>

    <div class="filters">
      <label class="field"><span>员工姓名:</span><input placeholder="员工姓名" /></label>
      <label class="field"><span>用户编号:</span><input placeholder="用户编号" /></label>
      <label class="field"><span>手机号:</span><input placeholder="手机号" /></label>
      <label class="field"><span>邮箱:</span><input placeholder="邮箱" /></label>
      <button class="search-button">⌕ 搜索</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="check-col"><input type="checkbox" /></th>
            <th>绑定状态</th>
            <th>员工姓名</th>
            <th>用户编号</th>
            <th>手机号</th>
            <th>角色</th>
            <th>绑定状态更新时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in employees" :key="item.code">
            <td class="check-col"><input type="checkbox" /></td>
            <td><span :class="item.statusClass">{{ item.status }}</span></td>
            <td>{{ item.name }}</td>
            <td>{{ item.code }}</td>
            <td>{{ item.phone }}</td>
            <td>{{ item.role }}</td>
            <td>{{ item.updatedAt }}</td>
            <td class="op-col"><button>∕</button><button>⌕</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
const employees = [
  { status: "已绑定", statusClass: "green", name: "淡", code: "00029814", phone: "17732860375", role: "客服", updatedAt: "2026-05-11 09:58:30" },
  { status: "已绑定", statusClass: "green", name: "江隐", code: "00028590", phone: "17306926107", role: "客服", updatedAt: "2026-05-10 22:04:12" },
  { status: "等待绑定", statusClass: "blue", name: "澄澄", code: "00028576", phone: "13112504591", role: "客服", updatedAt: "2026-05-10 21:47:32" },
  { status: "等待绑定", statusClass: "blue", name: "克林", code: "00027880", phone: "13138402903", role: "客服", updatedAt: "2026-05-10 21:47:08" },
  { status: "已绑定", statusClass: "green", name: "椰子", code: "00027775", phone: "15276421774", role: "人事管理", updatedAt: "2026-05-03 01:33:29" },
  { status: "已绑定", statusClass: "green", name: "Kira", code: "00026985", phone: "18760167910", role: "财务管理", updatedAt: "2026-05-11 22:28:37" }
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
  padding: 14px 28px;
  border-bottom: 1px solid #edf0f5;
}

.panel-header h2 {
  margin: 0;
  color: #1f2937;
  font-size: 16px;
  font-weight: 800;
}

.primary-button {
  height: 34px;
  padding: 0 16px;
  border: none;
  border-radius: 4px;
  background: #4f8ff7;
  color: #ffffff;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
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

.field input {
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

.green {
  color: #4ade80;
}

.blue {
  color: #4f9cef;
}

.op-col button {
  margin: 0 5px;
  border: none;
  background: transparent;
  color: #667085;
  cursor: pointer;
}
</style>
