<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { getEmpJobDataApi, getEmpGenderDataApi } from '@/api/report'

onMounted(() => {
  loadJobData()
  loadGenderData()
})

// Job statistics
const jobChartRef = ref()
let jobChart

const loadJobData = async () => {
  const result = await getEmpJobDataApi()
  if (result.code == 1) {
    const { jobList, dataList } = result.data
    if (!jobChart) jobChart = echarts.init(jobChartRef.value)
    jobChart.setOption({
      title: {
        text: '员工职位分布',
        left: 'center',
        top: 10,
        textStyle: { fontSize: 16, fontWeight: 600, color: '#1E293B', fontFamily: 'Poppins, Microsoft YaHei, sans-serif' }
      },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { top: 60, left: 40, right: 40, bottom: 40 },
      xAxis: {
        type: 'category',
        data: jobList,
        axisLine: { lineStyle: { color: '#E2E8F0' } },
        axisLabel: { color: '#64748B', fontSize: 13 },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#94A3B8' },
        splitLine: { lineStyle: { color: '#F1F5F9' } }
      },
      series: [{
        name: '人数',
        type: 'bar',
        data: dataList,
        barWidth: '50%',
        itemStyle: {
          borderRadius: [6, 6, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#6366F1' },
            { offset: 1, color: '#4F46E5' }
          ])
        },
        emphasis: {
          itemStyle: { color: '#818CF8' }
        }
      }]
    })
  }
}

// Gender statistics
const genderChartRef = ref()
let genderChart

const loadGenderData = async () => {
  const result = await getEmpGenderDataApi()
  if (result.code == 1) {
    const genderData = result.data
    if (!genderChart) genderChart = echarts.init(genderChartRef.value)
    genderChart.setOption({
      title: {
        text: '员工性别分布',
        left: 'center',
        top: 10,
        textStyle: { fontSize: 16, fontWeight: 600, color: '#1E293B', fontFamily: 'Poppins, Microsoft YaHei, sans-serif' }
      },
      tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
      legend: { bottom: 0, textStyle: { color: '#64748B' } },
      series: [{
        name: '性别',
        type: 'pie',
        radius: ['50%', '75%'],
        center: ['50%', '48%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 3 },
        label: { show: true, position: 'outside', formatter: '{b}\n{d}%' },
        emphasis: {
          scaleSize: 8,
          label: { show: true, fontSize: 16, fontWeight: 'bold' }
        },
        data: genderData.map((item, idx) => ({
          name: item.name,
          value: item.value,
          itemStyle: {
            color: idx === 0
              ? new echarts.graphic.LinearGradient(0, 0, 1, 1, [{ offset: 0, color: '#6366F1' }, { offset: 1, color: '#4F46E5' }])
              : new echarts.graphic.LinearGradient(0, 0, 1, 1, [{ offset: 0, color: '#F472B6' }, { offset: 1, color: '#EC4899' }])
          }
        }))
      }]
    })
  }
}
</script>

<template>
  <div class="page-header">
    <h1>员工信息统计</h1>
  </div>

  <el-row :gutter="24">
    <el-col :span="12">
      <div class="chart-section">
        <div ref="jobChartRef" style="height:400px"></div>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="chart-section">
        <div ref="genderChartRef" style="height:400px"></div>
      </div>
    </el-col>
  </el-row>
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

.chart-section {
  background: white; border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  border: 1px solid #E2E8F0; padding: 24px;
  transition: box-shadow 250ms ease;
}
.chart-section:hover {
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}
</style>
