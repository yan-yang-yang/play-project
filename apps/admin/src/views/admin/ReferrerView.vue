<template>
  <section class="panel">
    <header class="panel-header">
      <h2>推荐官管理</h2>
      <div class="actions">
        <button class="primary-button">设置返佣比例</button>
        <button class="primary-button">刷新推荐官二维码</button>
      </div>
    </header>

    <div class="filters">
      <label class="field"><span>昵称:</span><input placeholder="昵称" /></label>
      <label class="field"><span>用户编号:</span><input placeholder="用户编号" /></label>
      <label class="field"><span>姓名:</span><input placeholder="姓名" /></label>
      <label class="field"><span>手机号:</span><input placeholder="手机号" /></label>
      <label class="field">
        <span>是否已实名认证:</span>
        <select><option>请选择</option></select>
      </label>
      <label class="field percent-field">
        <span>最小返佣比例:</span>
        <div class="percent-input"><input placeholder="-" /><em>%</em><button>＋</button></div>
      </label>
      <label class="field percent-field">
        <span>最大返佣比例:</span>
        <div class="percent-input"><input placeholder="-" /><em>%</em><button>＋</button></div>
      </label>
      <button class="search-button">⌕ 搜索</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="check-col"><input type="checkbox" /></th>
            <th>头像</th>
            <th>推荐码</th>
            <th>状态</th>
            <th>实名状态</th>
            <th>昵称</th>
            <th>用户编码</th>
            <th>返佣比例</th>
            <th>拉新玩家</th>
            <th>姓名</th>
            <th>手机号</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in referrers" :key="item.code">
            <td class="check-col"><input type="checkbox" /></td>
            <td><div class="photo" :class="item.photoClass">{{ item.photoText }}</div></td>
            <td></td>
            <td><span class="green">正常</span></td>
            <td><span class="blue">已实名</span></td>
            <td>{{ item.name }}</td>
            <td>{{ item.code }}</td>
            <td>5.00%</td>
            <td>0位</td>
            <td>{{ item.realName }}</td>
            <td>{{ item.phone }}</td>
            <td><button class="op-button">▤</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
const referrers = [
  { name: "Kikyo", code: "00031997", realName: "贾佳媛", phone: "152****3565", photoText: "K", photoClass: "dark" },
  { name: "星允", code: "00031765", realName: "姚紫岳", phone: "185****3597", photoText: "允", photoClass: "cat" },
  { name: "悄悄", code: "00031754", realName: "张静", phone: "185****1404", photoText: "悄", photoClass: "gray" },
  { name: "YE", code: "00031703", realName: "杜雨涵", phone: "187****7691", photoText: "Y", photoClass: "soft" }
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
  gap: 6px;
}

.primary-button {
  height: 34px;
  padding: 0 14px;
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

.percent-input {
  display: grid;
  grid-template-columns: 1fr 34px 34px;
}

.percent-input input {
  border-radius: 4px 0 0 4px;
}

.percent-input em,
.percent-input button {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e4e8f0;
  border-left: none;
  background: rgba(255, 255, 255, 0.88);
  color: #6b7280;
  font-style: normal;
}

.percent-input button {
  border-radius: 0 4px 4px 0;
  cursor: pointer;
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

.photo.dark {
  background: linear-gradient(135deg, #111827, #4b5563);
}

.photo.cat {
  background: linear-gradient(135deg, #f3d0df, #8b5e5e);
}

.photo.gray {
  background: linear-gradient(135deg, #111827, #d1d5db);
}

.photo.soft {
  background: linear-gradient(135deg, #f9fafb, #111827);
}

.green {
  color: #4ade80;
}

.blue {
  color: #4f9cef;
}

.op-button {
  border: none;
  background: transparent;
  color: #667085;
  cursor: pointer;
}
</style>
