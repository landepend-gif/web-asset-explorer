import type { ResourceItem } from '../types/resource';

export function generateResourceData(count = 10000): ResourceItem[] {
  const data: ResourceItem[] = [];
  const types: ResourceItem['type'][] = ['document', 'image', 'video', 'archive', 'audio'];
  
  const extensions: Record<ResourceItem['type'], string[]> = {
    document: ['.pdf', '.docx', '.xlsx'],
    image: ['.png', '.jpg', '.webp'],
    video: ['.mp4', '.avi'],
    archive: ['.zip', '.tar.gz'],
    audio: ['.mp3', '.wav']
  };
  
  const statuses: ResourceItem['status'][] = ['active', 'syncing', 'error'];

  for (let i = 0; i < count; i++) {
    // 关键修正点：使用断言确保 type 不为 undefined
    const type = types[Math.floor(Math.random() * types.length)] as ResourceItem['type'];
    const extList = extensions[type];
    const ext = extList[Math.floor(Math.random() * extList.length)];
    
    data.push({
      id: `RES-${Math.random().toString(36).substring(2, 11)}`,
      name: `Resource_${i + 1}${ext}`,
      type,
      size: Math.floor(Math.random() * 1024 * 1024 * 500),
      createTime: new Date(Date.now() - Math.random() * 31536000000).toISOString(),
      // 关键修正点：使用断言确保 status 不为 undefined
      status: statuses[Math.floor(Math.random() * statuses.length)] as ResourceItem['status']
    });
  }
  return data;
}