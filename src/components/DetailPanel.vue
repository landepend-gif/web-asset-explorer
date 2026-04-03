<script setup lang="ts">
import { useResourceStore } from '../store/resourceStore';

const store = useResourceStore();

// 辅助函数：格式化文件大小
const formatSize = (bytes: number) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
</script>

<template>
  <transition name="slide">
    <div v-if="store.selectedResource" class="detail-panel">
      <div class="panel-header">
        <h3>资源详细信息</h3>
        <button class="close-btn" @click="store.selectItem(null)">✕</button>
      </div>

      <div class="panel-body">
        <div class="big-icon">
          {{ store.selectedResource.type === 'image' ? '🖼️' : '📄' }}
        </div>

        <div class="info-item">
          <label>资源名称</label>
          <div class="value">{{ store.selectedResource.name }}</div>
        </div>

        <div class="info-item">
          <label>唯一标识 (ID)</label>
          <div class="value code">{{ store.selectedResource.id }}</div>
        </div>

        <div class="info-item">
          <label>资源类型</label>
          <div class="value tag">{{ store.selectedResource.type.toUpperCase() }}</div>
        </div>

        <div class="info-item">
          <label>文件大小</label>
          <div class="value">{{ formatSize(store.selectedResource.size) }}</div>
        </div>

        <div class="info-item">
          <label>创建时间</label>
          <div class="value">{{ new Date(store.selectedResource.createTime).toLocaleString() }}</div>
        </div>

        <div class="info-item">
          <label>当前状态</label>
          <div :class="['status-badge', store.selectedResource.status]">
            {{ store.selectedResource.status.toUpperCase() }}
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.detail-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 100vh;
  background: white;
  box-shadow: -10px 0 30px rgba(0,0,0,0.1);
  z-index: 1000;
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 16px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #999;
}

.big-icon {
  font-size: 64px;
  text-align: center;
  margin: 40px 0;
}

.info-item {
  margin-bottom: 24px;
}

.info-item label {
  display: block;
  font-size: 12px;
  color: #8c8c8c;
  margin-bottom: 8px;
}

.value {
  font-size: 14px;
  color: #262626;
  font-weight: 500;
  word-break: break-all;
}

.code { font-family: monospace; color: #eb2f96; background: #fff0f6; padding: 2px 4px; }
.tag { color: #1890ff; }

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
}
.active { background: #f6ffed; color: #52c41a; border: 1px solid #b7eb8f; }
.syncing { background: #e6f7ff; color: #1890ff; border: 1px solid #91d5ff; }
.error { background: #fff1f0; color: #f5222d; border: 1px solid #ffa39e; }

/* 动画效果 */
.slide-enter-active, .slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(100%);
}
</style>