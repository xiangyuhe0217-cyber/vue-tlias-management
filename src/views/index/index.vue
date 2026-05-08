<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const loginName = ref('')
const currentTime = ref('')

onMounted(() => {
  const loginUser = JSON.parse(localStorage.getItem('loginUser'))
  if (loginUser && loginUser.name) {
    loginName.value = loginUser.name
  }
  const hour = new Date().getHours()
  currentTime.value = hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好'
})

const quickLinks = ref([
  { icon: 'HelpFilled', title: '班级管理', desc: '管理班级信息与课程安排', path: '/clazz', color: '#4F46E5' },
  { icon: 'UserFilled', title: '学员管理', desc: '查看与管理学员档案', path: '/stu', color: '#10B981' },
  { icon: 'Histogram', title: '数据统计', desc: '查看员工与学员数据报表', path: '/empReport', color: '#F59E0B' },
  { icon: 'UserFilled', title: '员工管理', desc: '管理员工信息与工作经历', path: '/emp', color: '#3B82F6' }
])
</script>

<template>
  <div class="home-page">
    <div class="welcome-section">
      <h1 class="welcome-title">{{ currentTime }}，{{ loginName }}</h1>
      <p class="welcome-subtitle">欢迎回到Tlias智能学习辅助系统，祝您工作愉快</p>
    </div>

    <div class="quick-links">
      <div
        v-for="link in quickLinks"
        :key="link.path"
        class="quick-link-card"
        @click="router.push(link.path)"
      >
        <div class="link-icon" :style="{ background: link.color }">
          <el-icon :size="24"><component :is="link.icon" /></el-icon>
        </div>
        <div class="link-info">
          <h3>{{ link.title }}</h3>
          <p>{{ link.desc }}</p>
        </div>
        <el-icon class="link-arrow"><ArrowRight /></el-icon>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-icon" style="background: #EEF2FF; color: #4F46E5;">
          <el-icon :size="22"><OfficeBuilding /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-label">班级管理</span>
          <span class="stat-desc">班级信息CRUD操作</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #ECFDF5; color: #10B981;">
          <el-icon :size="22"><UserFilled /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-label">学员管理</span>
          <span class="stat-desc">学员档案与违纪处理</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #FFF7ED; color: #F59E0B;">
          <el-icon :size="22"><Histogram /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-label">数据统计</span>
          <span class="stat-desc">多维度可视化报表</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #EFF6FF; color: #3B82F6;">
          <el-icon :size="22"><Tools /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-label">系统管理</span>
          <span class="stat-desc">部门与员工管理</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  animation: fadeIn 0.4s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.welcome-section {
  margin-bottom: 32px;
}

.welcome-title {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: #1E293B;
}

.welcome-subtitle {
  font-size: 15px;
  color: #64748B;
  margin: 0;
}

/* Quick Links */
.quick-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}

.quick-link-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: white;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  transition: all 200ms ease;
}
.quick-link-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  border-color: #818CF8;
  transform: translateY(-2px);
}

.link-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.link-info {
  flex: 1;
}
.link-info h3 {
  font-size: 15px;
  font-weight: 600;
  color: #1E293B;
  margin: 0 0 4px 0;
}
.link-info p {
  font-size: 13px;
  color: #94A3B8;
  margin: 0;
}

.link-arrow {
  color: #CBD5E1;
  font-size: 18px;
  transition: all 200ms ease;
}
.quick-link-card:hover .link-arrow {
  color: #4F46E5;
  transform: translateX(4px);
}

/* Stats Row */
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  transition: all 200ms ease;
}
.stat-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  border-color: #CBD5E1;
}

.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-info {
  display: flex;
  flex-direction: column;
}
.stat-label {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}
.stat-desc {
  font-size: 12px;
  color: #94A3B8;
  margin-top: 2px;
}
</style>
