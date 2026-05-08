<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'

const loginName = ref('')
const router = useRouter()

onMounted(() => {
  const loginUser = JSON.parse(localStorage.getItem('loginUser'))
  if (loginUser && loginUser.name) {
    loginName.value = loginUser.name
  }
})

const logout = () => {
  ElMessageBox.confirm('确定要退出登录吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      ElMessage.success('退出登录成功')
      localStorage.removeItem('loginUser')
      router.push('/login')
    })
    .catch(() => {
      ElMessage.info('取消退出登录')
    })
}
</script>

<template>
  <div class="common-layout">
    <el-container>
      <!-- Header -->
      <el-header class="app-header">
        <div class="header-left">
          <div class="logo-icon">
            <el-icon :size="28"><Reading /></el-icon>
          </div>
          <span class="app-title">Tlias智能学习辅助系统</span>
        </div>
        <div class="header-right">
          <div class="user-info">
            <div class="avatar-circle">
              <el-icon><UserFilled /></el-icon>
            </div>
            <span class="user-name">{{ loginName }}</span>
          </div>
          <span class="header-divider">|</span>
          <a class="header-link" href="javascript:void(0);">
            <el-icon><Setting /></el-icon>
            <span>修改密码</span>
          </a>
          <span class="header-divider">|</span>
          <a class="header-link logout-link" href="javascript:void(0);" @click="logout">
            <el-icon><SwitchButton /></el-icon>
            <span>退出登录</span>
          </a>
        </div>
      </el-header>

      <el-container class="main-container">
        <!-- Sidebar -->
        <el-aside class="app-sidebar">
          <div class="sidebar-inner">
            <el-menu
              :default-active="$route.path"
              router
              :default-openeds="['/manage', '/system', '/report']"
            >
              <el-menu-item index="/index">
                <el-icon><HomeFilled /></el-icon>
                <span>首页</span>
              </el-menu-item>

              <el-sub-menu index="/manage">
                <template #title>
                  <el-icon><Menu /></el-icon>
                  <span>班级学员管理</span>
                </template>
                <el-menu-item index="/clazz">
                  <el-icon><HelpFilled /></el-icon>
                  <span>班级管理</span>
                </el-menu-item>
                <el-menu-item index="/stu">
                  <el-icon><UserFilled /></el-icon>
                  <span>学员管理</span>
                </el-menu-item>
              </el-sub-menu>

              <el-sub-menu index="/system">
                <template #title>
                  <el-icon><Tools /></el-icon>
                  <span>系统信息管理</span>
                </template>
                <el-menu-item index="/dept">
                  <el-icon><HelpFilled /></el-icon>
                  <span>部门管理</span>
                </el-menu-item>
                <el-menu-item index="/emp">
                  <el-icon><UserFilled /></el-icon>
                  <span>员工管理</span>
                </el-menu-item>
              </el-sub-menu>

              <el-sub-menu index="/report">
                <template #title>
                  <el-icon><Histogram /></el-icon>
                  <span>数据统计管理</span>
                </template>
                <el-menu-item index="/empReport">
                  <el-icon><InfoFilled /></el-icon>
                  <span>员工信息统计</span>
                </el-menu-item>
                <el-menu-item index="/stuReport">
                  <el-icon><Share /></el-icon>
                  <span>学员信息统计</span>
                </el-menu-item>
                <el-menu-item index="/log">
                  <el-icon><Document /></el-icon>
                  <span>日志信息统计</span>
                </el-menu-item>
              </el-sub-menu>
            </el-menu>
          </div>
        </el-aside>

        <!-- Main Content -->
        <el-main class="app-main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped>
/* === Header === */
.app-header {
  background: linear-gradient(135deg, #1E3A5F 0%, #2A5A8F 40%, #1E3A5F 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 64px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  color: white;
  backdrop-filter: blur(10px);
}

.app-title {
  font-family: 'Poppins', 'Microsoft YaHei', '楷体', sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: white;
  letter-spacing: 0.04em;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 13px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.avatar-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 14px;
  backdrop-filter: blur(10px);
}

.user-name {
  font-weight: 500;
  color: white;
}

.header-divider {
  color: rgba(255, 255, 255, 0.3);
}

.header-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 150ms ease;
}
.header-link:hover {
  background: rgba(255, 255, 255, 0.12);
  color: white;
}

.logout-link:hover {
  background: rgba(239, 68, 68, 0.3);
  color: #FECACA;
}

/* === Main Container === */
.main-container {
  height: calc(100vh - 64px);
}

/* === Sidebar === */
.app-sidebar {
  width: 220px !important;
  background: linear-gradient(180deg, #F8FAFC 0%, #EEF2FF 100%);
  border-right: 1px solid #E2E8F0;
  overflow-y: auto;
}

.sidebar-inner {
  padding: 12px 0;
}

/* Custom menu styling */
.app-sidebar :deep(.el-menu) {
  background: transparent;
  border-right: none;
}

.app-sidebar :deep(.el-menu-item) {
  margin: 2px 8px;
  border-radius: 8px;
  font-size: 14px;
  height: 44px;
  line-height: 44px;
  color: #334155;
  transition: all 150ms ease;
}
.app-sidebar :deep(.el-menu-item:hover) {
  background: rgba(79, 70, 229, 0.08);
  color: #4F46E5;
}
.app-sidebar :deep(.el-menu-item.is-active) {
  background: linear-gradient(135deg, #4F46E5 0%, #6366F1 100%);
  color: white;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(79, 70, 229, 0.35);
}
.app-sidebar :deep(.el-menu-item .el-icon) {
  font-size: 18px;
}

.app-sidebar :deep(.el-sub-menu__title) {
  font-size: 13px;
  color: #64748B;
  letter-spacing: 0.04em;
  margin: 4px 8px;
  border-radius: 8px;
  height: 44px;
  line-height: 44px;
}
.app-sidebar :deep(.el-sub-menu__title:hover) {
  background: rgba(79, 70, 229, 0.05);
  color: #4F46E5;
}

/* === Main Content === */
.app-main {
  background: #F1F5F9;
  padding: 24px;
  overflow-y: auto;
}
</style>
