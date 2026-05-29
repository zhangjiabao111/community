export type UserRole = 'admin' | 'volunteer' | 'user'

export interface UserInfo {
  id: string
  username: string
  name: string
  role: UserRole
  avatar?: string
  phone?: string
  email?: string
  points?: number
  createTime?: string
}

export interface LoginForm {
  username: string
  password: string
  role: UserRole
}

export interface RegisterForm {
  username: string
  password: string
  confirmPassword: string
  name: string
  phone: string
  role: UserRole
}

export interface PageParams {
  current: number
  pageSize: number
}

export interface PageResult<T> {
  list: T[]
  total: number
}

export interface Notice {
  id: string
  title: string
  content: string
  type: string
  status: number
  createTime: string
  updateTime: string
}

export interface Post {
  id: string
  title: string
  content: string
  author: string
  authorId: string
  likes: number
  comments: number
  createTime: string
  status: number
}

export interface News {
  id: string
  title: string
  content: string
  cover: string
  author: string
  views: number
  createTime: string
  status: number
}

export interface Alarm {
  id: string
  userId: string
  userName: string
  phone: string
  content: string
  location: string
  status: number
  createTime: string
  handleTime?: string
  handler?: string
}

export interface ServiceItem {
  id: string
  title: string
  content: string
  userId: string
  userName: string
  type: string
  status: number
  volunteerId?: string
  volunteerName?: string
  createTime: string
  finishTime?: string
}

export interface PointsGood {
  id: string
  name: string
  description: string
  image: string
  points: number
  stock: number
  status: number
  createTime: string
}

export interface ExchangeRecord {
  id: string
  userId: string
  userName: string
  goodsId: string
  goodsName: string
  points: number
  status: number
  createTime: string
}

export interface HealthRecord {
  id: string
  userId: string
  userName: string
  bloodPressureHigh: number
  bloodPressureLow: number
  heartRate: number
  bloodSugar: number
  weight: number
  temperature: number
  note: string
  createTime: string
}

export interface Course {
  id: string
  title: string
  description: string
  cover: string
  videoUrl: string
  category: string
  duration: string
  views: number
  status: number
  createTime: string
}

export interface MessageItem {
  id: string
  fromId: string
  fromName: string
  toId: string
  toName: string
  content: string
  replyContent?: string
  status: number
  createTime: string
  replyTime?: string
}

export interface SensitiveWord {
  id: string
  word: string
  createTime: string
}

export interface ModuleItem {
  id: string
  name: string
  icon: string
  path: string
  sort: number
  status: number
}

export interface Banner {
  id: string
  title: string
  image: string
  link: string
  sort: number
  status: number
}
