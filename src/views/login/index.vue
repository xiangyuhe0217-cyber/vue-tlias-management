<script setup>
import { ref } from 'vue'
import { loginApi } from '@/api/login'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

let loginForm = ref({ username: '', password: '' })
const router = useRouter()
const loading = ref(false)

const login = async () => {
  loading.value = true
  const result = await loginApi(loginForm.value)
  loading.value = false
  if (result.code == 1) {
    ElMessage.success('登录成功，欢迎回来！')
    localStorage.setItem('loginUser', JSON.stringify(result.data))
    router.push('/index')
  } else {
    ElMessage.error(result.msg)
  }
}

const clear = () => {
  loginForm.value = {
    username: '',
    password: ''
  }
}
</script>

<template>
  <div class="login-page">
    <!-- Animated background -->
    <div class="bg-pattern"></div>

    <div class="login-card">
      <div class="card-header">
        <div class="brand-icon">
          <el-icon :size="36"><Reading /></el-icon>
        </div>
        <h1 class="brand-title">Tlias智能学习辅助系统</h1>
        <p class="brand-subtitle">Smart Learning Assistant System</p>
      </div>

      <el-form label-width="0" class="login-form">
        <el-form-item>
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            :prefix-icon="UserFilled"
            size="large"
          />
        </el-form-item>

        <el-form-item>
          <el-input
            type="password"
            v-model="loginForm.password"
            placeholder="请输入密码"
            :prefix-icon="Lock"
            size="large"
            show-password
            @keyup.enter="login"
          />
        </el-form-item>

        <el-form-item>
          <el-button
            class="login-btn"
            type="primary"
            size="large"
            @click="login"
            :loading="loading"
            round
          >
            {{ loading ? '登录中...' : '登 录' }}
          </el-button>
        </el-form-item>

        <el-form-item>
          <el-button class="reset-btn" size="large" @click="clear" round>
            重 置
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1E3A5F 0%, #2A5A8F 30%, #4F46E5 60%, #1E3A5F 100%);
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
  position: relative;
  overflow: hidden;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.bg-pattern {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(79, 70, 229, 0.15) 0%, transparent 60%);
  pointer-events: none;
}

.login-card {
  width: 420px;
  background: rgba(255, 255, 255, 0.97);
  border-radius: 16px;
  padding: 48px 40px;
  box-shadow:
    0 25px 50px -12px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  position: relative;
  z-index: 1;
  animation: cardEnter 0.6s ease;
}

@keyframes cardEnter {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.card-header {
  text-align: center;
  margin-bottom: 36px;
}

.brand-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, #4F46E5 0%, #6366F1 100%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 16px;
  box-shadow: 0 8px 24px rgba(79, 70, 229, 0.35);
}

.brand-title {
  font-family: 'Poppins', 'Microsoft YaHei', '楷体', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: #1E293B;
  margin: 0 0 8px 0;
  letter-spacing: 0.02em;
}

.brand-subtitle {
  font-size: 13px;
  color: #94A3B8;
  margin: 0;
  letter-spacing: 0.06em;
  font-weight: 500;
  text-transform: uppercase;
}

.login-form {
  margin-top: 8px;
}

.login-form :deep(.el-input__wrapper) {
  border-radius: 10px;
  padding: 4px 12px;
  box-shadow: 0 0 0 1px #E2E8F0 inset;
  transition: all 200ms ease;
}
.login-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #818CF8 inset, 0 2px 8px rgba(79, 70, 229, 0.08);
}
.login-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px #4F46E5 inset, 0 2px 12px rgba(79, 70, 229, 0.12);
}

.login-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.06em;
  background: linear-gradient(135deg, #4F46E5 0%, #6366F1 100%);
  border: none;
  box-shadow: 0 4px 16px rgba(79, 70, 229, 0.35);
  transition: all 200ms ease;
}
.login-btn:hover {
  box-shadow: 0 6px 24px rgba(79, 70, 229, 0.5);
  transform: translateY(-1px);
}

.reset-btn {
  width: 100%;
  height: 44px;
  font-size: 15px;
  border-radius: 22px;
  border: 1px solid #E2E8F0;
  color: #64748B;
  transition: all 200ms ease;
}
.reset-btn:hover {
  border-color: #818CF8;
  color: #4F46E5;
  background: #EEF2FF;
}
</style>
