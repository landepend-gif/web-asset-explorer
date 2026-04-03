<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import * as echarts from 'echarts';
import { useResourceStore } from '../store/resourceStore';

const store = useResourceStore();
const chartRef = ref<HTMLElement | null>(null);
let myChart: echarts.ECharts | null = null;

// 1. 【核心算法】将 10,000 条数据按类型进行归类计数
const chartData = computed(() => {
  const stats: Record<string, number> = {};
  store.allResources.forEach(item => {
    stats[item.type] = (stats[item.type] || 0) + 1;
  });

  // 转化为 ECharts 需要的数组格式
  return Object.keys(stats).map(key => ({
    name: key.toUpperCase(),
    value: stats[key]
  }));
});

// 2. 初始化并渲染图表
const initChart = () => {
  if (!chartRef.value) return;
  
  myChart = echarts.init(chartRef.value);
  const option = {
    title: {
      text: '资源类型分布',
      left: 'center',
      top: 'center',
      textStyle: { fontSize: 14, color: '#666' }
    },
    tooltip: { trigger: 'item' },
    legend: { bottom: '0', left: 'center' },
    series: [
      {
        name: '资源数量',
        type: 'pie',
        radius: ['40%', '70%'], // 环形设计
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 16, fontWeight: 'bold' }
        },
        data: chartData.value // 使用计算后的数据
      }
    ]
  };
  myChart.setOption(option);
  myChart.on('click', (params) => {
    if (params.name) {
      // params.name 就是被点击的色块名字，比如 'IMAGE'
      const clickedType = params.name.toLowerCase() as any;
      
      // 做一个高级交互：如果当前已经是这个类型，再次点击就取消筛选（恢复全部）
      if (store.filterType === clickedType) {
        store.filterType = 'all';
      } else {
        store.filterType = clickedType; // 赋值给全局仓库，触发自动过滤
      }
    }
  });
};

// 3. 生命周期钩子
onMounted(() => {
  initChart();
  // 窗口缩放时自适应
  window.addEventListener('resize', () => myChart?.resize());
});

// 4. 监听数据变化（如果未来支持动态删除/增加，图表会跟着变）
watch(chartData, () => {
  myChart?.setOption({
    series: [{ data: chartData.value }]
  });
});
</script>

<template>
  <div class="charts-wrapper">
    <div ref="chartRef" class="chart-container"></div>
    
    <div class="chart-info">
      <div v-for="item in chartData" :key="item.name" class="info-item">
        <span class="dot"></span>
        <span class="label">{{ item.name }}</span>
        <span class="count">{{ item.value }} 个</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.charts-wrapper {
  display: flex;
  align-items: center;
  background: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  height: 260px;
}

.chart-container {
  flex: 2;
  height: 100%;
}

.chart-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-left: 20px;
  border-left: 1px solid #eee;
}

.info-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.label { color: #888; }
.count { font-weight: bold; color: #333; }
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1890ff;
  margin-top: 6px;
}
</style>