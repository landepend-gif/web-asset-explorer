// 定义资源对象的类型结构
export interface ResourceItem {
  id: string;          // 唯一ID
  name: string;        // 文件名
  type: 'document' | 'image' | 'video' | 'archive' | 'audio'; // 资源分类
  size: number;        // 大小(Byte)
  createTime: string;  // 创建时间
  status: 'active' | 'syncing' | 'error'; // 状态
}