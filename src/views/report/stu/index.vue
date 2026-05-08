<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { getStudentDegreeDataApi, getStudentCountDataApi } from '@/api/report'

onMounted(() => {
  loadDegreeData()
  loadCountData()
})

// Degree statistics
const degreeChartRef = ref()
let degreeChart

const degreeColors = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6']

const loadDegreeData = async () => {
  const result = await getStudentDegreeDataApi()
  if (result.code == 1) {
    const degreeData = result.data
    if (!degreeChart) degreeChart = echarts.init(degreeChartRef.value)
    degreeChart.setOption({
      title: {
        text: '学员学历分布',
        left: 'center',
        top: 10,
        textStyle: { fontSize: 16, fontWeight: 600, color: '#1E293B', fontFamily: 'Poppins, Microsoft YaHei, sans-serif' }
      },
      tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
      legend: { bottom: 0, textStyle: { color: '#64748B' } },
      series: [{
        name: '学历',
        type: 'pie',
        radius: ['45%', '72%'],
        center: ['50%', '48%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 3 },
        label: { show: true, position: 'outside', formatter: '{b}\n{d}%' },
        emphasis: {
          scaleSize: 8,
          label: { show: true, fontSize: 16, fontWeight: 'bold' }
        },
        data: degreeData.map((item, idx) => ({
          name: item.name,
          value: item.value,
          itemStyle: { color: degreeColors[idx % degreeColors.length] }
        }))
      }]
    })
  }
}

// Class count statistics
const countChartRef = ref()
let countChart

const loadCountData = async () => {
  const result = await getStudentCountDataApi()
  if (result.code == 1) {
    const { clazzList, dataList } = result.data
    if (!countChart) countChart = echarts.init(countChartRef.value)
    countChart.setOption({
      title: {
        text: '班级人数统计',
        left: 'center',
        top: 10,
        textStyle: { fontSize: 16, fontWeight: 600, color: '#1E293B', fontFamily: 'Poppins, Microsoft YaHei, sans-serif' }
      },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { top: 60, left: 60, right: 40, bottom: 60 },
      xAxis: {
        type: 'category',
        data: clazzList,
        axisLine: { lineStyle: { color: '#E2E8F0' } },
        axisLabel: { color: '#64748B', fontSize: 12, rotate: 25 },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        minInterval: 1,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#94A3B8' },
        splitLine: { lineStyle: { color: '#F1F5F9' } }
      },
      series: [{
        name: '人数',
        type: 'bar',
        data: dataList,
        barWidth: '45%',
        itemStyle: {
          borderRadius: [6, 6, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#10B981' },
            { offset: 1, color: '#059669' }
          ])
        },
        emphasis: {
          itemStyle: { color: '#34D399' }
        }
      }]
    })
  }
}
</script>

<template>
  <div class="page-header">
    <h1>学员信息统计</h1>
  </div>

  <el-row :gutter="24">
    <el-col :span="12">
      <div class="chart-section">
        <div ref="degreeChartRef" style="height:400px"></div>
      </div>
    </el-col>
    <el-col :span="12">
      <div class="chart-section">
        <div ref="countChartRef" style="height:400px"></div>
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
