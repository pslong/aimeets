// 模拟活动数据
export const mockEvents = [
  {
    id: 1,
    title: '前端技术分享会',
    description: '探讨最新的React和Vue技术趋势，分享实战经验。我们将深入讨论现代前端开发的最佳实践，包括性能优化、状态管理、组件设计等话题。',
    startTime: '2024-01-20T14:00:00',
    endTime: '2024-01-20T17:00:00',
    location: '北京·中关村创业大街',
    registeredCount: 45,
    capacity: 100,
    price: 0,
    type: 'tech',
    status: 'active',
    organizer: '前端开发者社区',
    image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=200&fit=crop',
    requireApproval: false
  },
  {
    id: 2,
    title: '创业者聚会',
    description: '连接创业者，分享经验和资源，探讨创业机会。本次聚会将邀请知名投资人和成功创业者分享他们的经验。',
    startTime: '2024-01-25T19:00:00',
    endTime: '2024-01-25T21:00:00',
    location: '上海·陆家嘴金融中心',
    registeredCount: 32,
    capacity: 50,
    price: 50,
    type: 'business',
    status: 'active',
    organizer: '创业加速器',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=200&fit=crop',
    requireApproval: true
  },
  {
    id: 3,
    title: '摄影爱好者外拍',
    description: '一起去公园拍摄春天的美景，交流摄影技巧。适合各个水平的摄影爱好者参与，我们会有专业摄影师指导。',
    startTime: '2024-01-28T09:00:00',
    endTime: '2024-01-28T12:00:00',
    location: '深圳·莲花山公园',
    registeredCount: 18,
    capacity: 30,
    price: 0,
    type: 'hobby',
    status: 'active',
    organizer: '深圳摄影协会',
    image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=200&fit=crop',
    requireApproval: false
  },
  {
    id: 4,
    title: '产品经理沙龙',
    description: '产品思维分享，用户体验设计讨论。我们将探讨产品设计的核心理念，分享成功产品的设计思路。',
    startTime: '2024-02-05T15:30:00',
    endTime: '2024-02-05T18:00:00',
    location: '杭州·西湖区文三路',
    registeredCount: 28,
    capacity: 40,
    price: 30,
    type: 'business',
    status: 'active',
    organizer: 'PM联盟',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=200&fit=crop',
    requireApproval: true
  },
  {
    id: 5,
    title: '瑜伽体验课',
    description: '初学者友好的瑜伽体验，放松身心。专业瑜伽老师指导，提供瑜伽垫和其他必要用品。',
    startTime: '2024-02-08T10:00:00',
    endTime: '2024-02-08T11:30:00',
    location: '广州·天河区体育中心',
    registeredCount: 15,
    capacity: 25,
    price: 0,
    type: 'health',
    status: 'active',
    organizer: '健康生活馆',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=200&fit=crop',
    requireApproval: false
  }
]

// 模拟用户数据
export const mockUser = {
  id: 1,
  name: '张三',
  phone: '13800138000',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  registeredEvents: [1, 3, 5],
  createdEvents: [2, 4]
}

// 模拟报名数据
export const mockRegistrations = [
  {
    id: 1,
    eventId: 1,
    userId: 1,
    status: 'approved',
    registeredAt: '2024-01-15T10:00:00',
    answers: []
  },
  {
    id: 2,
    eventId: 3,
    userId: 1,
    status: 'approved',
    registeredAt: '2024-01-18T14:30:00',
    answers: []
  }
] 