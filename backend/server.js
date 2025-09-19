const express = require('express')
const cors = require('cors')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 5000

// 中间件
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// 模拟数据库
let events = [
  {
    id: 1,
    title: '前端技术分享会',
    description: '探讨最新的React和Vue技术趋势，分享实战经验',
    date: '2024-01-20T14:00:00Z',
    endDate: '2024-01-20T17:30:00Z',
    location: '北京·中关村创业大街3号楼5层会议室',
    attendees: 45,
    capacity: 100,
    price: 0,
    type: 'tech',
    status: 'active',
    organizer: '前端开发者社区',
    organizerId: 1,
    tags: ['前端', 'React', 'Vue', '技术分享'],
    requirements: [
      '请携带笔记本电脑',
      '提前安装Node.js环境',
      '准备好学习的心态'
    ],
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: '创业者聚会',
    description: '连接创业者，分享经验和资源，探讨创业机会',
    date: '2024-01-25T19:00:00Z',
    endDate: '2024-01-25T21:30:00Z',
    location: '上海·陆家嘴金融中心',
    attendees: 32,
    capacity: 50,
    price: 50,
    type: 'business',
    status: 'active',
    organizer: '创业加速器',
    organizerId: 2,
    tags: ['创业', '商务', '网络'],
    createdAt: new Date().toISOString()
  }
]

let users = [
  {
    id: 1,
    username: 'admin',
    name: '管理员',
    phone: '13800138000',
    email: 'admin@example.com',
    password: '$2a$10$example', // 实际应用中需要加密
    joinDate: '2023-12-01'
  }
]

let registrations = []

// API路由

// 获取所有活动
app.get('/api/events', (req, res) => {
  const { search, type, price } = req.query
  let filteredEvents = [...events]

  // 搜索过滤
  if (search) {
    filteredEvents = filteredEvents.filter(event => 
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.description.toLowerCase().includes(search.toLowerCase())
    )
  }

  // 类型过滤
  if (type && type !== 'all') {
    filteredEvents = filteredEvents.filter(event => event.type === type)
  }

  // 价格过滤
  if (price && price !== 'all') {
    if (price === 'free') {
      filteredEvents = filteredEvents.filter(event => event.price === 0)
    } else if (price === 'paid') {
      filteredEvents = filteredEvents.filter(event => event.price > 0)
    }
  }

  res.json({
    success: true,
    data: filteredEvents,
    total: filteredEvents.length
  })
})

// 获取单个活动详情
app.get('/api/events/:id', (req, res) => {
  const eventId = parseInt(req.params.id)
  const event = events.find(e => e.id === eventId)
  
  if (!event) {
    return res.status(404).json({
      success: false,
      message: '活动不存在'
    })
  }

  res.json({
    success: true,
    data: event
  })
})

// 创建新活动
app.post('/api/events', (req, res) => {
  const {
    title,
    description,
    dateRange,
    location,
    price = 0,
    capacity = 50,
    requireApproval = false,
    waitlistEnabled = true,
    registrationDeadline
  } = req.body

  // 简单验证
  if (!title || !description || !dateRange || !location) {
    return res.status(400).json({
      success: false,
      message: '请填写必要信息'
    })
  }

  const newEvent = {
    id: events.length + 1,
    title,
    description,
    date: dateRange[0],
    endDate: dateRange[1],
    location,
    attendees: 0,
    capacity: parseInt(capacity),
    price: parseFloat(price),
    type: 'general',
    status: 'active',
    organizer: '当前用户', // 实际应用中从token获取
    organizerId: 1,
    tags: [],
    requireApproval,
    waitlistEnabled,
    registrationDeadline,
    createdAt: new Date().toISOString()
  }

  events.push(newEvent)

  res.status(201).json({
    success: true,
    data: newEvent,
    message: '活动创建成功'
  })
})

// 活动报名
app.post('/api/events/:id/register', (req, res) => {
  const eventId = parseInt(req.params.id)
  const { name, phone, email, note } = req.body

  const event = events.find(e => e.id === eventId)
  if (!event) {
    return res.status(404).json({
      success: false,
      message: '活动不存在'
    })
  }

  if (event.attendees >= event.capacity) {
    return res.status(400).json({
      success: false,
      message: '活动名额已满'
    })
  }

  // 简单验证
  if (!name || !phone) {
    return res.status(400).json({
      success: false,
      message: '请填写姓名和手机号'
    })
  }

  const registration = {
    id: registrations.length + 1,
    eventId,
    name,
    phone,
    email,
    note,
    status: event.requireApproval ? 'pending' : 'approved',
    registeredAt: new Date().toISOString()
  }

  registrations.push(registration)

  // 如果不需要审核，直接增加参与人数
  if (!event.requireApproval) {
    event.attendees += 1
  }

  res.json({
    success: true,
    data: registration,
    message: '报名成功'
  })
})

// 用户登录
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body

  // 简单验证（实际应用中需要密码加密验证）
  const user = users.find(u => u.username === username)
  
  if (!user) {
    return res.status(401).json({
      success: false,
      message: '用户名或密码错误'
    })
  }

  // 返回用户信息（实际应用中应返回JWT token）
  res.json({
    success: true,
    data: {
      id: user.id,
      username: user.username,
      name: user.name,
      phone: user.phone,
      email: user.email
    },
    token: 'mock_jwt_token',
    message: '登录成功'
  })
})

// 微信登录（模拟）
app.post('/api/auth/wechat', (req, res) => {
  // 模拟微信登录
  setTimeout(() => {
    res.json({
      success: true,
      data: {
        id: 1,
        username: 'wechat_user',
        name: '微信用户',
        phone: '138****8888',
        email: ''
      },
      token: 'mock_wechat_token',
      message: '微信登录成功'
    })
  }, 1000)
})

// 文件上传
const multer = require('multer')
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({ storage })

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: '没有文件上传'
    })
  }

  res.json({
    success: true,
    data: {
      filename: req.file.filename,
      url: `/uploads/${req.file.filename}`
    },
    message: '文件上传成功'
  })
})

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '服务运行正常',
    timestamp: new Date().toISOString()
  })
})

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    success: false,
    message: '服务器内部错误'
  })
})

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: '接口不存在'
  })
})

app.listen(PORT, () => {
  console.log(`🚀 聚会吧后端服务启动成功！`)
  console.log(`📍 服务地址: http://localhost:${PORT}`)
  console.log(`📚 API文档: http://localhost:${PORT}/api/health`)
}) 