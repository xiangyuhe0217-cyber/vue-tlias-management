<script setup>
import { ref, onMounted, watch } from 'vue'
import { queryPageApi, addApi, queryByIdApi, updateApi, deleteApi } from '@/api/clazz'
import { ElMessage, ElMessageBox } from 'element-plus'

onMounted(() => { search() })

const clazzList = ref([])

const searchClazz = ref({ name: '', date: [], begin: '', end: '' })

const search = async () => {
  const result = await queryPageApi(
    searchClazz.value.name, searchClazz.value.begin, searchClazz.value.end,
    currentPage.value, pageSize.value
  )
  if (result.code == 1) {
    clazzList.value = result.data.rows
    total.value = result.data.total
  }
}

const clear = () => {
  searchClazz.value = { name: '', date: [], begin: '', end: '' }
  search()
}

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const handleSizeChange = () => { search() }
const handleCurrentChange = () => { search() }

watch(() => searchClazz.value.date, (val) => {
  if (val && val.length == 2) {
    searchClazz.value.begin = val[0]
    searchClazz.value.end = val[1]
  } else {
    searchClazz.value.begin = ''
    searchClazz.value.end = ''
  }
})

const dialogFormVisible = ref(false)
const formTitle = ref('')
const clazz = ref({})
const clazzFormRef = ref()

const rules = ref({
  name: [
    { required: true, message: '请输入班级名称', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  room: [{ required: true, message: '请输入班级教室', trigger: 'blur' }]
})

const addClazz = () => {
  dialogFormVisible.value = true
  formTitle.value = '新增班级'
  clazz.value = {}
  if (clazzFormRef.value) { clazzFormRef.value.resetFields() }
}

const save = async () => {
  if (!clazzFormRef.value) return
  await clazzFormRef.value.validate(async (valid) => {
    if (valid) {
      let result
      if (clazz.value.id) {
        result = await updateApi(clazz.value)
      } else {
        result = await addApi(clazz.value)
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
  formTitle.value = '编辑班级'
  if (clazzFormRef.value) { clazzFormRef.value.resetFields() }
  if (result.code == 1) {
    clazz.value = result.data
    dialogFormVisible.value = true
  } else {
    ElMessage.error(result.msg)
  }
}

const del = async (id) => {
  ElMessageBox.confirm('确认删除该班级吗?', '提示', {
    confirmButtonText: '确认', cancelButtonText: '取消', type: 'warning'
  })
    .then(async () => {
      const result = await deleteApi(id)
      if (result.code == 1) {
        ElMessage.success('删除成功')
        search()
      } else { ElMessage.error(result.msg) }
    })
    .catch(() => { ElMessage.info('已取消删除') })
}

const subjects = ref([
  { name: 'Java', value: 1 },
  { name: '前端', value: 2 },
  { name: 'Python', value: 3 },
  { name: '大数据', value: 4 },
  { name: 'UI/UX', value: 5 }
])
</script>

<template>
  <div class="page-header">
    <h1>班级管理</h1>
  </div>

  <!-- Search -->
  <div class="search-section">
    <el-form :inline="true" :model="searchClazz">
      <el-form-item label="班级名称">
        <el-input v-model="searchClazz.name" placeholder="请输入班级名称" clearable />
      </el-form-item>
      <el-form-item label="开课时间">
        <el-date-picker
          v-model="searchClazz.date" type="daterange"
          range-separator="到" start-placeholder="开始日期" end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="search"><el-icon><Search /></el-icon>查询</el-button>
        <el-button @click="clear"><el-icon><RefreshLeft /></el-icon>清空</el-button>
      </el-form-item>
    </el-form>
  </div>

  <!-- Actions -->
  <div class="action-bar">
    <el-button type="primary" @click="addClazz"><el-icon><Plus /></el-icon>新增班级</el-button>
  </div>

  <!-- Table -->
  <div class="table-section">
    <el-table :data="clazzList" border stripe style="width: 100%">
      <el-table-column type="index" label="序号" width="60" align="center" />
      <el-table-column prop="name" label="班级名称" width="140" align="center" />
      <el-table-column prop="room" label="教室" width="100" align="center" />
      <el-table-column prop="beginDate" label="开课时间" width="120" align="center" />
      <el-table-column prop="endDate" label="结课时间" width="120" align="center" />
      <el-table-column prop="masterName" label="班主任" width="90" align="center" />
      <el-table-column prop="status" label="状态" width="100" align="center">
        <template #default="scope">
          <el-tag v-if="scope.row.status === '未开班'" type="info" size="small">未开班</el-tag>
          <el-tag v-else-if="scope.row.status === '在读'" type="success" size="small">在读</el-tag>
          <el-tag v-else type="warning" size="small">已结课</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="updateTime" label="最后操作时间" width="170" align="center" />
      <el-table-column label="操作" width="200" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" @click="edit(scope.row.id)"><el-icon><EditPen /></el-icon>编辑</el-button>
          <el-button type="danger" size="small" @click="del(scope.row.id)"><el-icon><DeleteFilled /></el-icon>删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>

  <!-- Pagination -->
  <div style="display:flex; justify-content: flex-end; margin-top:16px">
    <el-pagination
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :page-sizes="[5, 10, 15, 20]"
      background
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>

  <!-- Dialog -->
  <el-dialog v-model="dialogFormVisible" :title="formTitle" width="580">
    <el-form :model="clazz" :rules="rules" ref="clazzFormRef" label-width="80px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="班级名称" prop="name">
            <el-input v-model="clazz.name" placeholder="请输入班级名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="教室" prop="room">
            <el-input v-model="clazz.room" placeholder="请输入教室" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="开课时间">
            <el-date-picker v-model="clazz.beginDate" type="date" style="width:100%" placeholder="选择日期" value-format="YYYY-MM-DD" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结课时间">
            <el-date-picker v-model="clazz.endDate" type="date" style="width:100%" placeholder="选择日期" value-format="YYYY-MM-DD" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="班主任ID">
            <el-input-number v-model="clazz.masterId" :min="1" style="width:100%" placeholder="请输入班主任ID" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="学科">
            <el-select v-model="clazz.subject" placeholder="请选择学科" style="width:100%">
              <el-option v-for="s in subjects" :key="s.value" :label="s.name" :value="s.value" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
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
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 24px;
}
.page-header h1 {
  margin: 0; padding-left: 16px; position: relative;
  font-size: 22px; font-weight: 700;
}
.page-header h1::before {
  content: ''; position: absolute;
  left: 0; top: 2px; bottom: 2px;
  width: 4px; background: #4F46E5; border-radius: 2px;
}

.search-section {
  background: white; border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #E2E8F0; padding: 16px 20px 4px; margin-bottom: 16px;
}

.action-bar { display: flex; gap: 10px; margin-bottom: 16px; }

.table-section {
  background: white; border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #E2E8F0; padding: 20px;
}
</style>
