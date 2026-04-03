<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import type { ResourceItem } from '../../types/resource';
import { useResourceStore } from '../../store/resourceStore'; // 确保引入了 Store
const store = useResourceStore();

const props = defineProps<{
  items: ResourceItem[];
  itemHeight: number; // 每行高度，固定为 40px
}>();

// 1. 容器引用和滚动高度
const containerRef = ref<HTMLElement | null>(null);
const scrollTop = ref(0);

// 2. 容器高度（可见区域高度）
const containerHeight = 500; 

// 3. 计算可见数量
const visibleCount = Math.ceil(containerHeight / props.itemHeight);

// 4. 计算起始索引
const startIndex = computed(() => {
  return Math.floor(scrollTop.value / props.itemHeight);
});

// 5. 计算结束索引
const endIndex = computed(() => {
  return startIndex.value + visibleCount;
});

// 6. 最终渲染的数据切片
const visibleData = computed(() => {
  return props.items.slice(startIndex.value, endIndex.value + 1);
});

// 7. 计算内容偏移量（让列表跟着滚）
const offsetY = computed(() => {
  return startIndex.value * props.itemHeight;
});

// 8. 滚动监听函数
const onScroll = () => {
  if (containerRef.value) {
    scrollTop.value = containerRef.value.scrollTop;
  }
};
</script>

<template>
  <div 
    ref="containerRef" 
    class="virtual-list-container" 
    :style="{ height: containerHeight + 'px' }"
    @scroll="onScroll"
  >
    <div 
      class="phantom-list" 
      :style="{ height: items.length * itemHeight + 'px' }"
    ></div>

    <div 
      class="actual-list" 
      :style="{ transform: `translate3d(0, ${offsetY}px, 0)` }"
    >
      <div 
        v-for="item in visibleData" 
        :key="item.id" 
        class="list-item"
        :class="{ 'is-selected': store.selectedId === item.id }"
        :style="{ height: itemHeight + 'px', lineHeight: itemHeight + 'px' }"
        @click="store.selectItem(item.id)"
      >
        <span class="item-id">{{ item.id }}</span>
        <span class="item-name">{{ item.name }}</span>
        <span class="item-type">{{ item.type }}</span>
        <span class="item-status">{{ item.status }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.virtual-list-container {
  overflow: auto;
  position: relative;
  border: 1px solid #eee;
  background: #fff;
}

.phantom-list {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  z-index: -1;
}

.actual-list {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
}

.list-item {
  display: flex;
  padding: 0 15px;
  border-bottom: 1px solid #f0f0f0;
  box-sizing: border-box;
  gap: 20px;
  /* 【修改点】增加鼠标指针和颜色渐变 */
  cursor: pointer;
  transition: background-color 0.2s;
}

/* 【修改点】鼠标悬浮时的颜色 */
.list-item:hover {
  background-color: #f5f5f5;
}

/* 【修改点】被选中时的颜色 (浅蓝色) */
.list-item.is-selected {
  background-color: #e6f7ff;
}

.item-id { color: #999; width: 120px; font-size: 12px; }
.item-name { flex: 1; font-weight: 500; }
.item-type { width: 80px; text-transform: uppercase; font-size: 12px; }
.item-status { width: 80px; }
</style>