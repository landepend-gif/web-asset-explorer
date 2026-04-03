import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ResourceItem } from '../types/resource';
import { generateResourceData } from '../mock/generator';

export const useResourceStore = defineStore('resource', () => {
  // 1. 原始数据 (10,000条)
  const allResources = ref<ResourceItem[]>(generateResourceData(10000));
  
  // 2. 搜索、筛选和选中的状态
  const searchQuery = ref('');
  const filterType = ref<ResourceItem['type'] | 'all'>('all');
  const selectedId = ref<string | null>(null); // 新增：记录当前选中的 ID

  // 3. 【过滤逻辑】只要搜索词或类型改变，结果自动更新
  const filteredResources = computed(() => {
    return allResources.value.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.value.toLowerCase());
      const matchesType = filterType.value === 'all' || item.type === filterType.value;
      return matchesSearch && matchesType;
    });
  });

  // 4. 【选中逻辑】根据 ID 获取当前选中的完整对象
  const selectedResource = computed(() => {
    return allResources.value.find(item => item.id === selectedId.value) || null;
  });

  // 5. 【操作方法】切换选中项
  const selectItem = (id: string | null) => {
    selectedId.value = id;
  };

  return {
    searchQuery,
    filterType,
    selectedId,       // 导出：用于列表高亮判断
    selectedResource, // 导出：用于详情面板显示内容
    filteredResources, 
    allResources,
    selectItem        // 导出：用于点击行时调用
  };
});