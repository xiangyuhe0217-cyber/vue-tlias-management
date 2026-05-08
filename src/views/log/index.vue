<script setup>
import { ref, onMounted } from 'vue'
import { queryPageApi } from '@/api/log'

onMounted(() => { search() })

const logList = ref([])

const search = async () => {
  const result = await queryPageApi(currentPage.value, pageSize.value)
  if (result.code == 1) {
    logList.value = result.data.rows
    total.value = result.data.total
  }
}

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)

const handleSizeChange = () => { search() }
const handleCurrentChange = () => { search() }
</script>

<template>
  <div class="page-header">
    <h1>日志管理</h1>
  </div>

  <div class="table-section table-responsive">
    <el-table :data="logList" border stripe style="width: 100%">
      <el-table-column type="index" label="序号" width="55" align="center" />
      <el-table-column prop="operateEmpId" label="操作人ID" width="100" align="center" />
      <el-table-column prop="operateTime" label="操作时间" width="175" align="center" />
      <el-table-column prop="className" label="操作类名" width="200" show-overflow-tooltip />
      <el-table-column prop="methodName" label="操作方法" width="140" align="center" />
      <el-table-column prop="methodParams" label="操作参数" min-width="200" show-overflow-tooltip />
      <el-table-column prop="returnValue" label="返回值" min-width="180" show-overflow-tooltip />
      <el-table-column prop="costTime" label="耗时(ms)" width="90" align="center">
        <template #default="scope">
          <el-tag v-if="scope.row.costTime < 100" type="success" size="small">{{ scope.row.costTime }}</el-tag>
          <el-tag v-else-if="scope.row.costTime < 500" type="warning" size="small">{{ scope.row.costTime }}</el-tag>
          <el-tag v-else type="danger" size="small">{{ scope.row.costTime }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </div>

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

.table-section {
  background: white; border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #E2E8F0; padding: 20px;
}

.table-responsive { overflow-x: auto; }
</style>
