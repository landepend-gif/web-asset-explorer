<script setup lang="ts">
import { useResourceStore } from './store/resourceStore';
import VirtualList from './components/VirtualList/index.vue';
import FilterBar from './components/FilterBar.vue';
import ResourceCharts from './components/ResourceCharts.vue'; // 1. 引入图表组件
import DetailPanel from './components/DetailPanel.vue';

const store = useResourceStore();
</script>

<template>
  <div class="app-container">
    <h1>Web 资源管理系统</h1>
    <ResourceCharts />
    <FilterBar />
    <VirtualList :items="store.filteredResources" :itemHeight="40" />

    <DetailPanel />
  </div>
</template>