<script setup lang="ts">
import { useResourceStore } from '../store/resourceStore';

const store = useResourceStore();
const types = ['all', 'document', 'image', 'video', 'archive', 'audio'];
</script>

<template>
  <div class="filter-bar">
    <div class="search-input">
      <span class="icon">🔍</span>
      <input 
        v-model="store.searchQuery" 
        type="text" 
        placeholder="搜索文件名..."
      />
    </div>

    <div class="filter-select">
      <label>资源类型：</label>
      <select v-model="store.filterType">
        <option v-for="t in types" :key="t" :value="t">
          {{ t.toUpperCase() }}
        </option>
      </select>
    </div>

    <div class="stats">
      找到 <strong>{{ store.filteredResources.length }}</strong> 项
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.search-input {
  flex: 1;
  display: flex;
  align-items: center;
  background: white;
  border: 1px solid #ddd;
  padding: 5px 10px;
  border-radius: 4px;
}

.search-input input {
  border: none;
  outline: none;
  width: 100%;
  padding: 5px;
}

.filter-select select {
  padding: 5px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.stats {
  font-size: 14px;
  color: #666;
}
</style>