import React, { useState, useEffect } from 'react'
import { NavBar, Tabs, Card, Empty } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import type { Course } from '@/types'

const categories = ['全部', '太极拳', '八段锦', '养生操', '经络按摩', '食疗养生']

const HealthCourse: React.FC = () => {
  const navigate = useNavigate()
  const [courses, setCourses] = useState<Course[]>([])
  const [activeCategory, setActiveCategory] = useState('全部')

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const data: any = await request.get('/courses')
      setCourses(data?.list || data || [])
    } catch {
      setCourses([
        { id: '1', title: '24式简化太极拳教学', description: '适合初学者的太极拳入门课程', cover: 'https://via.placeholder.com/300x180/1677ff/fff?text=太极拳', videoUrl: '', category: '太极拳', duration: '45分钟', views: 1280, status: 1, createTime: '2024-03-10' },
        { id: '2', title: '八段锦完整教学', description: '传统八段锦完整动作演示', cover: 'https://via.placeholder.com/300x180/52c41a/fff?text=八段锦', videoUrl: '', category: '八段锦', duration: '30分钟', views: 980, status: 1, createTime: '2024-03-08' },
        { id: '3', title: '中老年养生操', description: '简单易学的养生操课程', cover: 'https://via.placeholder.com/300x180/faad14/fff?text=养生操', videoUrl: '', category: '养生操', duration: '25分钟', views: 756, status: 1, createTime: '2024-03-06' },
        { id: '4', title: '经络穴位按摩入门', description: '常用穴位按摩技巧', cover: 'https://via.placeholder.com/300x180/eb2f96/fff?text=经络按摩', videoUrl: '', category: '经络按摩', duration: '35分钟', views: 620, status: 1, createTime: '2024-03-05' },
        { id: '5', title: '四季食疗养生', description: '根据季节调整饮食', cover: 'https://via.placeholder.com/300x180/722ed1/fff?text=食疗养生', videoUrl: '', category: '食疗养生', duration: '40分钟', views: 890, status: 1, createTime: '2024-03-03' },
        { id: '6', title: '陈式太极拳精要', description: '陈式太极拳核心动作讲解', cover: 'https://via.placeholder.com/300x180/1677ff/fff?text=陈式太极', videoUrl: '', category: '太极拳', duration: '50分钟', views: 560, status: 1, createTime: '2024-03-01' },
        { id: '7', title: '五禽戏教学', description: '模仿五种动物的健身功法', cover: 'https://via.placeholder.com/300x180/52c41a/fff?text=五禽戏', videoUrl: '', category: '养生操', duration: '35分钟', views: 430, status: 1, createTime: '2024-02-28' },
      ])
    }
  }

  const filteredCourses = activeCategory === '全部'
    ? courses
    : courses.filter((c) => c.category === activeCategory)

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar onBack={() => navigate(-1)} style={{ background: '#fff' }}>
        健康养生课程
      </NavBar>

      {/* Category Tabs */}
      <Tabs
        activeKey={activeCategory}
        onChange={(key) => setActiveCategory(key)}
        style={{ background: '#fff' }}
      >
        {categories.map((cat) => (
          <Tabs.Tab key={cat} title={cat} />
        ))}
      </Tabs>

      {/* Course List */}
      <div style={{ padding: 12 }}>
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <Card key={course.id} style={{ marginBottom: 12, borderRadius: 8 }} onClick={() => {}}>
              <div style={{ display: 'flex', gap: 12 }}>
                <img
                  src={course.cover}
                  alt={course.title}
                  style={{ width: 120, height: 80, borderRadius: 6, objectFit: 'cover' }}
                />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 'bold', marginBottom: 4 }}>{course.title}</div>
                    <div style={{ fontSize: 12, color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {course.description}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#999' }}>
                    <span>时长: {course.duration}</span>
                    <span>{course.views}次观看</span>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Empty description="暂无课程" style={{ padding: '60px 0' }} />
        )}
      </div>
    </div>
  )
}

export default HealthCourse
