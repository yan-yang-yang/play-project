<template>
  <el-container class="layout">
    <el-aside width="220px" class="aside">
      <div class="brand">陪玩后台</div>
      <el-menu router default-active="/">
        <el-menu-item index="/">工作台</el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">后台管理系统</el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout {
  min-height: 100vh;
}

.aside {
  border-right: 1px solid #e5e7eb;
  background: #ffffff;
}

.brand {
  height: 56px;
  padding-left: 20px;
  color: #111827;
  font-size: 18px;
  font-weight: 700;
  line-height: 56px;
}

.header {
  border-bottom: 1px solid #e5e7eb;
  background: #ffffff;
  line-height: 60px;
}
</style>
