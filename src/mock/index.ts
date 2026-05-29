import Mock from 'mockjs'

const Random = Mock.Random

Random.extend({
  phone: function () {
    const phonePrefix = ['132', '135', '137', '138', '170', '186', '188', '189']
    return this.pick(phonePrefix) + Mock.mock(/\d{8}/)
  },
})

const users = [
  { id: '1', username: 'admin', password: '123456', name: '系统管理员', role: 'admin', phone: '13800000001', points: 0 },
  { id: '2', username: 'volunteer1', password: '123456', name: '张志愿', role: 'volunteer', phone: '13800000002', points: 120 },
  { id: '3', username: 'volunteer2', password: '123456', name: '李帮扶', role: 'volunteer', phone: '13800000003', points: 85 },
  { id: '4', username: 'user1', password: '123456', name: '王大爷', role: 'user', phone: '13800000004', points: 30 },
  { id: '5', username: 'user2', password: '123456', name: '李奶奶', role: 'user', phone: '13800000005', points: 45 },
]

Mock.mock('/api/auth/login', 'post', (options: any) => {
  const { username, password, role } = JSON.parse(options.body)
  const user = users.find((u) => u.username === username && u.password === password && u.role === role)
  if (user) {
    return { code: 200, data: { token: `token_${user.id}_${Date.now()}`, userInfo: { ...user, password: undefined } }, msg: '登录成功' }
  }
  return { code: 400, data: null, msg: '用户名或密码错误' }
})

Mock.mock('/api/auth/register', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  const exists = users.find((u) => u.username === body.username)
  if (exists) {
    return { code: 400, data: null, msg: '用户名已存在' }
  }
  const newUser = { id: String(users.length + 1), ...body, points: 0 }
  users.push(newUser)
  return { code: 200, data: { ...newUser, password: undefined }, msg: '注册成功' }
})

Mock.mock(/\/api\/users(\?.*)?$/, 'get', () => {
  const list = users.map((u) => ({ ...u, password: undefined, createTime: Random.datetime() }))
  return { code: 200, data: { list, total: list.length }, msg: 'success' }
})

Mock.mock('/api/users', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  const newUser = { id: String(users.length + 1), ...body, points: 0 }
  users.push(newUser)
  return { code: 200, data: newUser, msg: '添加成功' }
})

Mock.mock(/\/api\/users\/\d+/, 'put', (options: any) => {
  const body = JSON.parse(options.body)
  return { code: 200, data: body, msg: '更新成功' }
})

Mock.mock(/\/api\/users\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 公告
const notices = Mock.mock({
  'list|12': [{
    'id|+1': 1,
    title: '@ctitle(8, 20)',
    content: '@cparagraph(2, 5)',
    'type|1': ['通知', '公告', '活动'],
    'status|1': [0, 1],
    createTime: '@datetime',
    updateTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/notices(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: notices, total: notices.length }, msg: 'success' }
})

Mock.mock('/api/notices', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  notices.unshift({ id: notices.length + 1, ...body, createTime: Random.datetime(), updateTime: Random.datetime() })
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/notices\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/notices\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 社区帖子
const posts = Mock.mock({
  'list|20': [{
    'id|+1': 1,
    title: '@ctitle(5, 15)',
    content: '@cparagraph(3, 8)',
    author: '@cname',
    authorId: '@id',
    'likes|0-100': 0,
    'comments|0-50': 0,
    createTime: '@datetime',
    'status|1': [0, 1, 2],
  }],
}).list

Mock.mock(/\/api\/posts(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: posts, total: posts.length }, msg: 'success' }
})

Mock.mock('/api/posts', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  posts.unshift({ id: posts.length + 1, ...body, likes: 0, comments: 0, createTime: Random.datetime(), status: 1 })
  return { code: 200, data: null, msg: '发布成功' }
})

Mock.mock(/\/api\/posts\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/posts\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 新闻
const news = Mock.mock({
  'list|15': [{
    'id|+1': 1,
    title: '@ctitle(8, 20)',
    content: '@cparagraph(5, 10)',
    cover: '@image("300x200", "#4A90E2", "#fff", "新闻")',
    author: '@cname',
    'views|10-5000': 0,
    createTime: '@datetime',
    'status|1': [0, 1],
  }],
}).list

Mock.mock(/\/api\/news(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: news, total: news.length }, msg: 'success' }
})

Mock.mock('/api/news', 'post', () => {
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/news\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/news\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 报警信息
const alarms = Mock.mock({
  'list|8': [{
    'id|+1': 1,
    userId: '@id',
    userName: '@cname',
    phone: /1[3-9]\d{9}/,
    content: '@ctitle(10, 30)',
    location: '@county(true)',
    'status|1': [0, 1, 2],
    createTime: '@datetime',
    handleTime: '@datetime',
    handler: '@cname',
  }],
}).list

Mock.mock(/\/api\/alarms(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: alarms, total: alarms.length }, msg: 'success' }
})

Mock.mock('/api/alarms', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  alarms.unshift({ id: alarms.length + 1, ...body, status: 0, createTime: Random.datetime() })
  return { code: 200, data: null, msg: '报警信息已发布' }
})

Mock.mock(/\/api\/alarms\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '处理成功' }
})

// 服务
const services = Mock.mock({
  'list|15': [{
    'id|+1': 1,
    title: '@ctitle(5, 15)',
    content: '@cparagraph(1, 3)',
    userId: '@id',
    userName: '@cname',
    'type|1': ['陪伴', '家务', '就医', '购物', '维修'],
    'status|1': [0, 1, 2, 3],
    volunteerId: '@id',
    volunteerName: '@cname',
    createTime: '@datetime',
    finishTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/services(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: services, total: services.length }, msg: 'success' }
})

Mock.mock('/api/services', 'post', (options: any) => {
  const body = JSON.parse(options.body)
  services.unshift({ id: services.length + 1, ...body, status: 0, createTime: Random.datetime() })
  return { code: 200, data: null, msg: '发布成功' }
})

Mock.mock(/\/api\/services\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

// 积分商品
const pointsGoods = Mock.mock({
  'list|10': [{
    'id|+1': 1,
    name: '@ctitle(3, 8)',
    description: '@ctitle(10, 20)',
    image: '@image("200x200", "#50B347", "#fff", "商品")',
    'points|10-500': 0,
    'stock|0-100': 0,
    'status|1': [0, 1],
    createTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/points-goods(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: pointsGoods, total: pointsGoods.length }, msg: 'success' }
})

Mock.mock('/api/points-goods', 'post', () => {
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/points-goods\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/points-goods\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 兑换记录
const exchangeRecords = Mock.mock({
  'list|8': [{
    'id|+1': 1,
    userId: '@id',
    userName: '@cname',
    goodsId: '@id',
    goodsName: '@ctitle(3, 6)',
    'points|10-200': 0,
    'status|1': [0, 1, 2],
    createTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/exchange-records(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: exchangeRecords, total: exchangeRecords.length }, msg: 'success' }
})

Mock.mock('/api/exchange-records', 'post', () => {
  return { code: 200, data: null, msg: '兑换成功' }
})

// 健康记录
const healthRecords = Mock.mock({
  'list|20': [{
    'id|+1': 1,
    userId: '@id',
    userName: '@cname',
    'bloodPressureHigh|100-180': 0,
    'bloodPressureLow|60-100': 0,
    'heartRate|50-120': 0,
    'bloodSugar|3-12': 0,
    'weight|40-90': 0,
    'temperature|35-38': 0,
    note: '@ctitle(5, 15)',
    createTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/health-records(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: healthRecords, total: healthRecords.length }, msg: 'success' }
})

Mock.mock('/api/health-records', 'post', () => {
  return { code: 200, data: null, msg: '记录成功' }
})

// 健身养生课程
const courses = Mock.mock({
  'list|12': [{
    'id|+1': 1,
    title: '@ctitle(5, 12)',
    description: '@cparagraph(1, 3)',
    cover: '@image("300x200", "#FF6B6B", "#fff", "课程")',
    videoUrl: 'https://example.com/video.mp4',
    'category|1': ['太极拳', '八段锦', '养生操', '经络按摩', '食疗养生'],
    duration: '@integer(10, 60)分钟',
    'views|10-3000': 0,
    'status|1': [0, 1],
    createTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/courses(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: courses, total: courses.length }, msg: 'success' }
})

Mock.mock('/api/courses', 'post', () => {
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/courses\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/courses\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 消息
const messages = Mock.mock({
  'list|12': [{
    'id|+1': 1,
    fromId: '@id',
    fromName: '@cname',
    toId: '@id',
    toName: '@cname',
    content: '@ctitle(10, 30)',
    replyContent: '@ctitle(10, 20)',
    'status|1': [0, 1],
    createTime: '@datetime',
    replyTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/messages(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: messages, total: messages.length }, msg: 'success' }
})

Mock.mock(/\/api\/messages\/\d+\/reply/, 'post', () => {
  return { code: 200, data: null, msg: '回复成功' }
})

// 敏感词
const sensitiveWords = Mock.mock({
  'list|10': [{
    'id|+1': 1,
    'word|1': ['敏感词1', '敏感词2', '违禁词', '不良用语', '攻击性词汇'],
    createTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/sensitive-words(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: sensitiveWords, total: sensitiveWords.length }, msg: 'success' }
})

Mock.mock('/api/sensitive-words', 'post', () => {
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/sensitive-words\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 模块管理
const modules = Mock.mock({
  'list|8': [{
    'id|+1': 1,
    'name|1': ['社区交流', '健康记录', '养生课程', '报警求助', '积分商城', '新闻资讯', '志愿服务', '留言板'],
    icon: 'AppstoreOutlined',
    path: '/module/@id',
    'sort|+1': 1,
    'status|1': [0, 1],
  }],
}).list

Mock.mock(/\/api\/modules(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: modules, total: modules.length }, msg: 'success' }
})

Mock.mock('/api/modules', 'post', () => {
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/modules\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/modules\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 首页图片/轮播
const banners = Mock.mock({
  'list|5': [{
    'id|+1': 1,
    title: '@ctitle(5, 10)',
    image: '@image("750x300", "#4A90E2", "#fff", "轮播图")',
    link: '/news/@id',
    'sort|+1': 1,
    'status|1': [0, 1],
  }],
}).list

Mock.mock(/\/api\/banners(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: banners, total: banners.length }, msg: 'success' }
})

Mock.mock('/api/banners', 'post', () => {
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/banners\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/banners\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 留言板
const messageBoard = Mock.mock({
  'list|10': [{
    'id|+1': 1,
    userName: '@cname',
    content: '@cparagraph(1, 3)',
    reply: '@cparagraph(1, 2)',
    'status|1': [0, 1],
    createTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/message-board(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: messageBoard, total: messageBoard.length }, msg: 'success' }
})

Mock.mock(/\/api\/message-board\/\d+\/reply/, 'post', () => {
  return { code: 200, data: null, msg: '回复成功' }
})

Mock.mock(/\/api\/message-board\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 帮助服务
const helpServices = Mock.mock({
  'list|10': [{
    'id|+1': 1,
    title: '@ctitle(5, 12)',
    content: '@cparagraph(2, 4)',
    'category|1': ['生活帮助', '医疗服务', '心理咨询', '法律援助', '家政服务'],
    phone: /1[3-9]\d{9}/,
    address: '@county(true)',
    'status|1': [0, 1],
    createTime: '@datetime',
  }],
}).list

Mock.mock(/\/api\/help-services(\?.*)?$/, 'get', () => {
  return { code: 200, data: { list: helpServices, total: helpServices.length }, msg: 'success' }
})

Mock.mock('/api/help-services', 'post', () => {
  return { code: 200, data: null, msg: '添加成功' }
})

Mock.mock(/\/api\/help-services\/\d+/, 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

Mock.mock(/\/api\/help-services\/\d+/, 'delete', () => {
  return { code: 200, data: null, msg: '删除成功' }
})

// 服务看板统计
Mock.mock('/api/dashboard/volunteer-stats', 'get', () => {
  return {
    code: 200,
    data: {
      totalOrders: Mock.mock('@integer(10, 100)'),
      completedOrders: Mock.mock('@integer(5, 50)'),
      pendingOrders: Mock.mock('@integer(1, 20)'),
      totalPoints: Mock.mock('@integer(50, 500)'),
      monthlyData: Array.from({ length: 6 }, (_, i) => ({
        month: `${i + 1}月`,
        orders: Mock.mock('@integer(3, 20)'),
        points: Mock.mock('@integer(10, 80)'),
      })),
    },
    msg: 'success',
  }
})

// 修改密码
Mock.mock('/api/auth/change-password', 'post', () => {
  return { code: 200, data: null, msg: '密码修改成功' }
})

// 个人信息更新
Mock.mock('/api/auth/profile', 'put', () => {
  return { code: 200, data: null, msg: '更新成功' }
})

export {}
