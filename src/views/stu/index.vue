<script setup>
import { ref, onMounted } from 'vue'
import { queryPageApi, addApi, queryByIdApi, updateApi, deleteApi, violationApi } from '@/api/stu'
import { queryAllApi as queryAllClazzApi } from '@/api/clazz'
import { ElMessage, ElMessageBox } from 'element-plus'

onMounted(() => {
  search()
  queryAllClazz()
})

const stuList = ref([])

const degrees = ref([
  { name: '初中', value: 1 }, { name: '高中', value: 2 },
  { name: '大专', value: 3 }, { name: '本科', value: 4 },
  { name: '硕士', value: 5 }, { name: '博士', value: 6 }
])

const clazzList = ref([])
const queryAllClazz = async () => {
  const result = await queryAllClazzApi()
  if (result.code == 1) { clazzList.value = result.data }
}

const searchStu = ref({ name: '', degree: '', clazzId: '' })

const search = async () => {
  const result = await queryPageApi(
    searchStu.value.name, searchStu.value.degree, searchStu.value.clazzId,
    currentPage.value, pageSize.value
  )
  if (result.code == 1) {
    stuList.value = result.data.rows
    total.value = result.data.total
  }
}

const clear = () => {
  searchStu.value = { name: '', degree: '', clazzId: '' }
  search()
}

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const handleSizeChange = () => { search() }
const handleCurrentChange = () => { search() }

// dialog
const dialogFormVisible = ref(false)
const formTitle = ref('')
const student = ref({})
const stuFormRef = ref()

const rules = ref({
  name: [
    { required: true, message: '请输入学员姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '长度在 2 到 10 个字符', trigger: 'blur' }
  ],
  no: [{ required: true, message: '请输入学号', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3456789]\d{9}$/, message: '请输入正确的手机号', trigger: 'change' }
  ],
  idCard: [{ required: true, message: '请输入身份证号', trigger: 'blur' }]
})

const addStu = () => {
  dialogFormVisible.value = true
  formTitle.value = '新增学员'
  student.value = { gender: '', degree: '', isCollege: '', clazzId: '' }
  if (stuFormRef.value) { stuFormRef.value.resetFields() }
}

const save = async () => {
  if (!stuFormRef.value) return
  await stuFormRef.value.validate(async (valid) => {
    if (valid) {
      let result
      if (student.value.id) {
        result = await updateApi(student.value)
      } else {
        result = await addApi(student.value)
      }
      if (result.code == 1) {
        ElMessage.success('保存成功')
        dialogFormVisible.value = false
        search()
      } else { ElMessage.error(result.msg) }
    }
  })
}

const edit = async (id) => {
  const result = await queryByIdApi(id)
  formTitle.value = '编辑学员'
  if (stuFormRef.value) { stuFormRef.value.resetFields() }
  if (result.code == 1) {
    student.value = result.data
    dialogFormVisible.value = true
  } else { ElMessage.error(result.msg) }
}

const del = (id) => {
  ElMessageBox.confirm('确认删除该学员吗?', '提示', {
    confirmButtonText: '确认', cancelButtonText: '取消', type: 'warning'
  })
    .then(async () => {
      const result = await deleteApi(id)
      if (result.code == 1) { ElMessage.success('删除成功'); search() }
      else { ElMessage.error(result.msg) }
    })
    .catch(() => { ElMessage.info('已取消删除') })
}

// violation
const violationDialogVisible = ref(false)
const violationId = ref()
const violationScore = ref(0)

const openViolation = (id) => {
  violationId.value = id
  violationScore.value = 0
  violationDialogVisible.value = true
}

const submitViolation = async () => {
  const result = await violationApi(violationId.value, violationScore.value)
  if (result.code == 1) {
    ElMessage.success('违纪处理成功')
    violationDialogVisible.value = false
    search()
  } else { ElMessage.error(result.msg) }
}

const genders = ref([{ name: '男', value: 1 }, { name: '女', value: 2 }])
const collegeOptions = ref([{ name: '是', value: 1 }, { name: '否', value: 0 }])
</script>

<template>
  <div class="page-header">
    <h1>学员管理</h1>
  </div>

  <!-- Search -->
  <div class="search-section">
    <el-form :inline="true" :model="searchStu">
      <el-form-item label="姓名">
        <el-input v-model="searchStu.name" placeholder="请输入学员姓名" clearable />
      </el-form-item>
      <el-form-item label="学历">
        <el-select v-model="searchStu.degree" placeholder="请选择学历" clearable>
          <el-option v-for="d in degrees" :key="d.value" :label="d.name" :value="d.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="班级">
        <el-select v-model="searchStu.clazzId" placeholder="请选择班级" clearable>
          <el-option v-for="c in clazzList" :key="c.id" :label="c.name" :value="c.id" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="search"><el-icon><Search /></el-icon>查询</el-button>
        <el-button @click="clear"><el-icon><RefreshLeft /></el-icon>清空</el-button>
      </el-form-item>
    </el-form>
  </div>

  <!-- Actions -->
  <div class="action-bar">
    <el-button type="primary" @click="addStu"><el-icon><Plus /></el-icon>新增学员</el-button>
  </div>

  <!-- Table -->
  <div class="table-section table-responsive">
    <el-table :data="stuList" border stripe style="width: 100%">
      <el-table-column type="index" label="序号" width="55" align="center" />
      <el-table-column prop="name" label="姓名" width="80" align="center" />
      <el-table-column prop="no" label="学号" width="120" align="center" />
      <el-table-column prop="gender" label="性别" width="60" align="center">
        <template #default="scope">
          <el-tag v-if="scope.row.gender == 1" size="small">男</el-tag>
          <el-tag v-else type="danger" size="small">女</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="phone" label="手机号" width="130" align="center" />
      <el-table-column prop="degree" label="学历" width="70" align="center">
        <template #default="scope">
          <span v-if="scope.row.degree == 1">初中</span>
          <span v-else-if="scope.row.degree == 2">高中</span>
          <span v-else-if="scope.row.degree == 3">大专</span>
          <span v-else-if="scope.row.degree == 4">本科</span>
          <span v-else-if="scope.row.degree == 5">硕士</span>
          <span v-else-if="scope.row.degree == 6">博士</span>
        </template>
      </el-table-column>
      <el-table-column prop="clazzName" label="班级" width="80" align="center" />
      <el-table-column prop="violationCount" label="违纪次数" width="80" align="center" />
      <el-table-column prop="violationScore" label="违纪扣分" width="80" align="center" />
      <el-table-column prop="updateTime" label="最后操作时间" width="170" align="center" />
      <el-table-column label="操作" width="280" align="center">
        <template #default="scope">
          <el-button type="warning" size="small" @click="openViolation(scope.row.id)"><el-icon><WarningFilled /></el-icon>违纪</el-button>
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
  <el-dialog v-model="dialogFormVisible" :title="formTitle" width="680">
    <el-form :model="student" :rules="rules" ref="stuFormRef" label-width="80px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="姓名" prop="name">
            <el-input v-model="student.name" placeholder="请输入学员姓名" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="学号" prop="no">
            <el-input v-model="student.no" placeholder="请输入学号" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="性别" prop="gender">
            <el-select v-model="student.gender" placeholder="请选择性别" style="width:100%">
              <el-option v-for="g in genders" :key="g.value" :label="g.name" :value="g.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="student.phone" placeholder="请输入手机号" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="身份证号" prop="idCard">
            <el-input v-model="student.idCard" placeholder="请输入身份证号" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="来源院校">
            <el-select v-model="student.isCollege" placeholder="是否来自院校" style="width:100%">
              <el-option v-for="c in collegeOptions" :key="c.value" :label="c.name" :value="c.value" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="学历">
            <el-select v-model="student.degree" placeholder="请选择学历" style="width:100%">
              <el-option v-for="d in degrees" :key="d.value" :label="d.name" :value="d.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="毕业时间">
            <el-date-picker v-model="student.graduationDate" type="date" style="width:100%" placeholder="选择日期" value-format="YYYY-MM-DD" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="联系地址">
            <el-input v-model="student.address" placeholder="请输入联系地址" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="班级">
            <el-select v-model="student.clazzId" placeholder="请选择班级" style="width:100%">
              <el-option v-for="c in clazzList" :key="c.id" :label="c.name" :value="c.id" />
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

  <!-- Violation Dialog -->
  <el-dialog v-model="violationDialogVisible" title="违纪处理" width="420">
    <el-form label-width="80px">
      <el-form-item label="扣分">
        <el-input-number v-model="violationScore" :min="0" :max="100" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="violationDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitViolation">确认</el-button>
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

.table-responsive { overflow-x: auto; }
</style>
