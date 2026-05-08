<script setup>
import { ref, onMounted } from 'vue'
import { queryAllApi, addApi, queryByIdApi, updateApi, deleteApi } from '@/api/dept'
import { ElMessage, ElMessageBox } from 'element-plus'

onMounted(() => { search() })

const deptList = ref([])

const search = async () => {
  const result = await queryAllApi()
  if (result.code == 1) {
    deptList.value = result.data
  }
}

// dialog
const dialogFormVisible = ref(false)
const formTitle = ref('')
const dept = ref({ name: '' })
const deptFormRef = ref()

const rules = ref({
  name: [
    { required: true, message: '请输入部门名称', trigger: 'blur' },
    { min: 2, max: 10, message: '部门名称长度必须在2到10个字符之间', trigger: 'blur' }
  ]
})

const addDept = () => {
  dialogFormVisible.value = true
  formTitle.value = '新增部门'
  dept.value = { name: '' }
  if (deptFormRef.value) { deptFormRef.value.resetFields() }
}

const save = async () => {
  if (!deptFormRef.value) return
  await deptFormRef.value.validate(async (valid) => {
    if (valid) {
      let result
      if (dept.value.id) {
        result = await updateApi(dept.value)
      } else {
        result = await addApi(dept.value)
      }
      if (result.code == 1) {
        ElMessage.success('保存成功')
        dialogFormVisible.value = false
        search()
      } else {
        ElMessage.error(result.msg)
      }
    }
  })
}

const edit = async (id) => {
  const result = await queryByIdApi(id)
  formTitle.value = '编辑部门'
  if (deptFormRef.value) { deptFormRef.value.resetFields() }
  if (result.code == 1) {
    dept.value = result.data
    dialogFormVisible.value = true
  } else {
    ElMessage.error(result.msg)
  }
}

const del = async (id) => {
  ElMessageBox.confirm('确认删除该部门吗?', '提示', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      const result = await deleteApi(id)
      if (result.code == 1) {
        ElMessage.success('删除成功')
        search()
      } else {
        ElMessage.error(result.msg)
      }
    })
    .catch(() => { ElMessage.info('已取消删除') })
}
</script>

<template>
  <div class="page-header">
    <h1>部门管理</h1>
  </div>

  <div class="action-bar">
    <el-button type="primary" @click="addDept">
      <el-icon><Plus /></el-icon>新增部门
    </el-button>
  </div>

  <div class="table-section">
    <el-table :data="deptList" border stripe style="width: 100%">
      <el-table-column type="index" label="序号" width="80" align="center" />
      <el-table-column prop="name" label="部门名称" min-width="200" align="center" />
      <el-table-column prop="updateTime" label="最后操作时间" min-width="200" align="center" />
      <el-table-column label="操作" width="200" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" @click="edit(scope.row.id)">
            <el-icon><EditPen /></el-icon>编辑
          </el-button>
          <el-button type="danger" size="small" @click="del(scope.row.id)">
            <el-icon><DeleteFilled /></el-icon>删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>

  <el-dialog v-model="dialogFormVisible" :title="formTitle" width="480">
    <el-form :model="dept" :rules="rules" ref="deptFormRef" label-width="80px">
      <el-form-item label="部门名称" prop="name">
        <el-input v-model="dept.name" placeholder="请输入部门名称" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="save">确认</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}
.page-header h1 {
  margin: 0;
  position: relative;
  padding-left: 16px;
  font-size: 22px;
  font-weight: 700;
}
.page-header h1::before {
  content: '';
  position: absolute;
  left: 0;
  top: 2px;
  bottom: 2px;
  width: 4px;
  background: #4F46E5;
  border-radius: 2px;
}

.action-bar {
  margin-bottom: 16px;
}

.table-section {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #E2E8F0;
  padding: 20px;
}
</style>
