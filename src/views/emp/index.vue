<script setup>
import { ref, reactive, toRefs, onMounted, watch } from 'vue'
import { queryPageApi, addApi, queryInfoApi, updateApi, deleteApi } from '@/api/emp'
import { queryAllApi as queryAllDeptApi } from '@/api/dept'
import { ElMessage, ElMessageBox } from 'element-plus'

const token = ref('')

const jobs = ref([
  { name: '班主任', value: 1 }, { name: '讲师', value: 2 },
  { name: '学工主管', value: 3 }, { name: '教研主管', value: 4 },
  { name: '咨询师', value: 5 }, { name: '其他', value: 6 }
])
const genders = ref([{ name: '男', value: 1 }, { name: '女', value: 2 }])
const depts = ref([])

onMounted(() => {
  search()
  queryAllDepts()
  getToken()
})

const getToken = () => {
  const loginUser = JSON.parse(localStorage.getItem('loginUser'))
  if (loginUser && loginUser.token) {
    token.value = loginUser.token
  }
}

const queryAllDepts = async () => {
  const result = await queryAllDeptApi()
  if (result.code == 1) {
    depts.value = result.data
  }
}

const searchEmp = ref({
  name: '', gender: '', date: '', begin: '', end: ''
})

watch(() => searchEmp.value.date, (val) => {
  if (val && val.length == 2) {
    searchEmp.value.begin = val[0]
    searchEmp.value.end = val[1]
  } else {
    searchEmp.value.begin = ''
    searchEmp.value.end = ''
  }
})

const search = async () => {
  const result = await queryPageApi(
    searchEmp.value.name, searchEmp.value.gender,
    searchEmp.value.begin, searchEmp.value.end,
    currentPage.value, pageSize.value
  )
  if (result.code == 1) {
    empList.value = result.data.rows
    total.value = result.data.total
  }
}

const clear = () => {
  searchEmp.value = { name: '', gender: '', date: [], begin: '', end: '' }
  search()
}

const empList = ref([{}])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const handleSizeChange = () => { search() }
const handleCurrentChange = () => { search() }

const employee = ref({
  username: '', name: '', gender: '', phone: '', job: '',
  salary: '', deptId: '', entryDate: '', image: '', exprList: []
})

const dialogVisible = ref(false)
const dialogTitle = ref('新增员工')

const handleAvatarSuccess = (response) => {
  employee.value.image = response.data
}

const beforeAvatarUpload = (rawFile) => {
  if (rawFile.type !== 'image/jpeg' && rawFile.type !== 'image/png') {
    ElMessage.error('只支持上传图片')
    return false
  } else if (rawFile.size / 1024 / 1024 > 10) {
    ElMessage.error('只能上传10M以内图片')
    return false
  }
  return true
}

const addEmp = () => {
  dialogVisible.value = true
  dialogTitle.value = '新增员工'
  employee.value = {
    username: '', name: '', gender: '', phone: '', job: '',
    salary: '', deptId: '', entryDate: '', image: '', exprList: []
  }
  if (employeeFormRef.value) { employeeFormRef.value.resetFields() }
}

const addExprItem = () => {
  employee.value.exprList.push({
    company: '', job: '', begin: '', end: '', exprDate: []
  })
}

const deleteExprItem = (index) => {
  employee.value.exprList.splice(index, 1)
}

watch(() => employee.value.exprList, () => {
  if (employee.value.exprList.length > 0) {
    employee.value.exprList.forEach((item) => {
      item.begin = item.exprDate[0]
      item.end = item.exprDate[1]
    })
  }
}, { deep: true })

const save = async () => {
  if (!employeeFormRef.value) return
  await employeeFormRef.value.validate(async (valid) => {
    if (valid) {
      let result
      if (employee.value.id) {
        result = await updateApi(employee.value)
      } else {
        result = await addApi(employee.value)
      }
      if (result.code == 1) {
        ElMessage.success('保存成功')
        dialogVisible.value = false
        search()
      } else {
        ElMessage.error(result.msg)
      }
    }
  })
}

const employeeFormRef = ref()
const rules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 10, message: '长度在 2 到 10 个字符', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 2, max: 10, message: '长度在 2 到 10 个字符', trigger: 'blur' }
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3456789]\d{9}$/, message: '请输入正确的手机号', trigger: 'change' }
  ]
})

const edit = async (id) => {
  const result = await queryInfoApi(id)
  if (result.code == 1) {
    dialogVisible.value = true
    dialogTitle.value = '修改员工'
    employee.value = result.data
    if (employee.value.exprList.length > 0) {
      employee.value.exprList.forEach((item) => {
        item.exprDate = [item.begin, item.end]
      })
    }
  } else {
    ElMessage.error(result.msg)
  }
}

const deleteById = (id) => {
  ElMessageBox.confirm('确认删除该员工吗?', '提示', {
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

const selectedIds = ref([])
const handleSelectionChange = (val) => {
  selectedIds.value = val.map((item) => item.id)
}

const deleteEmp = async () => {
  ElMessageBox.confirm('确认删除选中的员工吗?', '提示', {
    confirmButtonText: '确认', cancelButtonText: '取消', type: 'warning'
  })
    .then(async () => {
      if (selectedIds.value && selectedIds.value.length > 0) {
        const result = await deleteApi(selectedIds.value)
        if (result.code == 1) {
          ElMessage.success('删除成功')
          search()
        } else { ElMessage.error(result.msg) }
      } else {
        ElMessage.error('请选择员工')
      }
    })
    .catch(() => { ElMessage.info('已取消删除') })
}
</script>

<template>
  <div class="page-header">
    <h1>员工管理</h1>
  </div>

  <!-- Search -->
  <div class="search-section">
    <el-form :inline="true" :model="searchEmp">
      <el-form-item label="姓名">
        <el-input v-model="searchEmp.name" placeholder="请输入员工姓名" clearable />
      </el-form-item>
      <el-form-item label="性别">
        <el-select v-model="searchEmp.gender" placeholder="请选择性别" clearable>
          <el-option label="男" value="1" />
          <el-option label="女" value="2" />
        </el-select>
      </el-form-item>
      <el-form-item label="入职时间">
        <el-date-picker
          v-model="searchEmp.date" type="daterange"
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
    <el-button type="primary" @click="addEmp"><el-icon><Plus /></el-icon>新增员工</el-button>
    <el-button type="danger" @click="deleteEmp"><el-icon><Delete /></el-icon>批量删除</el-button>
  </div>

  <!-- Table -->
  <div class="table-section">
    <el-table :data="empList" border stripe style="width: 100%" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column prop="name" label="姓名" width="100" align="center" />
      <el-table-column prop="gender" label="性别" width="80" align="center">
        <template #default="scope">
          <el-tag v-if="scope.row.gender == 1" type="">男</el-tag>
          <el-tag v-else type="danger">女</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="image" label="头像" width="80" align="center">
        <template #default="scope">
          <img :src="scope.row.image" height="36" style="border-radius:50%" />
        </template>
      </el-table-column>
      <el-table-column prop="deptName" label="所属部门" width="120" align="center" />
      <el-table-column prop="job" label="职位" width="100" align="center">
        <template #default="scope">
          <span v-if="scope.row.job == 1">班主任</span>
          <span v-else-if="scope.row.job == 2">讲师</span>
          <span v-else-if="scope.row.job == 3">学工主管</span>
          <span v-else-if="scope.row.job == 4">教研主管</span>
          <span v-else-if="scope.row.job == 5">咨询师</span>
          <span v-else>其他</span>
        </template>
      </el-table-column>
      <el-table-column prop="entryDate" label="入职时间" width="120" align="center" />
      <el-table-column prop="updateTime" label="最后操作时间" width="170" align="center" />
      <el-table-column label="操作" width="200" align="center">
        <template #default="scope">
          <el-button type="primary" size="small" @click="edit(scope.row.id)"><el-icon><EditPen /></el-icon>编辑</el-button>
          <el-button type="danger" size="small" @click="deleteById(scope.row.id)"><el-icon><Delete /></el-icon>删除</el-button>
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
  <el-dialog v-model="dialogVisible" :title="dialogTitle" width="750">
    <el-form :model="employee" :rules="rules" ref="employeeFormRef" label-width="80px">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="用户名" prop="username">
            <el-input v-model="employee.username" placeholder="请输入员工用户名" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="姓名" prop="name">
            <el-input v-model="employee.name" placeholder="请输入员工姓名" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="性别" prop="gender">
            <el-select v-model="employee.gender" placeholder="请选择性别" style="width:100%">
              <el-option v-for="g in genders" :key="g.value" :label="g.name" :value="g.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="employee.phone" placeholder="请输入员工手机号" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="职位">
            <el-select v-model="employee.job" placeholder="请选择职位" style="width:100%">
              <el-option v-for="j in jobs" :key="j.value" :label="j.name" :value="j.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="薪资">
            <el-input v-model="employee.salary" placeholder="请输入员工薪资" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="所属部门">
            <el-select v-model="employee.deptId" placeholder="请选择部门" style="width:100%">
              <el-option v-for="d in depts" :key="d.id" :label="d.name" :value="d.id" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="入职日期">
            <el-date-picker
              v-model="employee.entryDate" type="date" style="width:100%"
              placeholder="选择日期" value-format="YYYY-MM-DD"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="头像">
            <el-upload
              class="avatar-uploader"
              action="/api/upload"
              :headers="{ 'token': token }"
              :show-file-list="false"
              :on-success="handleAvatarSuccess"
              :before-upload="beforeAvatarUpload"
            >
              <img v-if="employee.image" :src="employee.image" class="avatar" />
              <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
            </el-upload>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="24">
          <el-form-item label="工作经历">
            <el-button type="success" size="small" @click="addExprItem">+ 添加工作经历</el-button>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="3" v-for="(expr, index) in employee.exprList" :key="index">
        <el-col :span="10">
          <el-form-item size="small" label="时间" label-width="80px">
            <el-date-picker type="daterange" v-model="expr.exprDate" range-separator="至"
              start-placeholder="开始" end-placeholder="结束" value-format="YYYY-MM-DD" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item size="small" label="公司" label-width="60px">
            <el-input placeholder="公司名称" v-model="expr.company" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item size="small" label="职位" label-width="60px">
            <el-input placeholder="职位" v-model="expr.job" />
          </el-form-item>
        </el-col>
        <el-col :span="2">
          <el-form-item size="small" label-width="0px">
            <el-button type="danger" @click="deleteExprItem(index)">- 删除</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </span>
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
  padding-left: 16px;
  position: relative;
  font-size: 22px;
  font-weight: 700;
}
.page-header h1::before {
  content: '';
  position: absolute;
  left: 0; top: 2px; bottom: 2px;
  width: 4px;
  background: #4F46E5;
  border-radius: 2px;
}

.search-section {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #E2E8F0;
  padding: 16px 20px 4px;
  margin-bottom: 16px;
}

.action-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.table-section {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  border: 1px solid #E2E8F0;
  padding: 20px;
}

.avatar { height: 40px; border-radius: 50%; }
.avatar-uploader .el-upload {
  border: 1px dashed #E2E8F0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 200ms ease;
}
.avatar-uploader .el-upload:hover { border-color: #4F46E5; }
.avatar-uploader-icon {
  font-size: 28px;
  color: #94A3B8;
  width: 78px;
  height: 78px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #E2E8F0;
  border-radius: 8px;
}
</style>
