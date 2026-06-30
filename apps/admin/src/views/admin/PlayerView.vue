<template>
  <section class="panel">
    <header class="panel-header">
      <h2>玩家管理</h2>
      <button class="primary-button">
        变更会员等级
        <span>⌄</span>
      </button>
    </header>

    <div class="filters">
      <label class="field">
        <span>会员等级:</span>
        <select>
          <option>请选择</option>
        </select>
      </label>

      <label class="field">
        <span>专属服务码:</span>
        <input placeholder="专属服务码" />
      </label>

      <label class="field">
        <span>昵称:</span>
        <input placeholder="昵称" />
      </label>

      <label class="field">
        <span>别名:</span>
        <input placeholder="别名" />
      </label>

      <label class="field">
        <span>手机号:</span>
        <input placeholder="手机号" />
      </label>

      <button class="search-button">⌕ 搜索</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th class="check-col"><input type="checkbox" /></th>
            <th>头像</th>
            <th>状态</th>
            <th>下单次数</th>
            <th>专属服务码</th>
            <th>手机号</th>
            <th>昵称</th>
            <th>别名</th>
            <th>会员等级</th>
            <th>折扣</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="player in players" :key="player.code">
            <td class="check-col"><input type="checkbox" /></td>
            <td>
              <div class="photo" :class="player.photoClass">{{ player.photoText }}</div>
            </td>
            <td><span class="status">正常</span></td>
            <td>0次</td>
            <td>{{ player.code }}</td>
            <td>{{ player.phone }}</td>
            <td>{{ player.name }}</td>
            <td>N/A</td>
            <td>默认</td>
            <td>0.00折</td>
            <td><button class="edit-button">∕</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
const players = [
  {
    code: "00031997",
    phone: "15203533565",
    name: "Kikyo",
    photoText: "K",
    photoClass: "dark"
  },
  {
    code: "00031765",
    phone: "18577393597",
    name: "星允",
    photoText: "允",
    photoClass: "cat"
  },
  {
    code: "00031754",
    phone: "18551071404",
    name: "悄悄",
    photoText: "悄",
    photoClass: "gray"
  },
  {
    code: "00031703",
    phone: "18744417691",
    name: "YE",
    photoText: "Y",
    photoClass: "soft"
  }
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
  height: 62px;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  border-bottom: 1px solid #edf0f5;
}

.panel-header h2 {
  margin: 0;
  color: #1f2937;
  font-size: 16px;
  font-weight: 800;
}

.primary-button {
  display: inline-flex;
  height: 34px;
  align-items: center;
  gap: 7px;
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

.field input::placeholder {
  color: #c5cad5;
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

input[type="checkbox"] {
  width: 14px;
  height: 14px;
  accent-color: #4f8ff7;
}

.photo {
  display: inline-flex;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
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

.status {
  color: #4ade80;
  font-weight: 700;
}

.edit-button {
  border: none;
  background: transparent;
  color: #667085;
  cursor: pointer;
  font-size: 18px;
  transform: rotate(-25deg);
}
</style>
