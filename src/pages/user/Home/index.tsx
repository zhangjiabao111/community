import React, { useState, useEffect } from 'react'
import { NavBar, Swiper, Grid, List, Card, Empty } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import type { Banner, News } from '@/types'

const featureEntries = [
  { label: '社区交流', icon: '💬', path: '/user/community' },
  { label: '健康记录', icon: '❤️', path: '/user/health-record' },
  { label: '养生课程', icon: '🎓', path: '/user/health-course' },
  { label: '报警求助', icon: '🚨', path: '/user/alarm' },
  { label: '志愿服务', icon: '🤝', path: '/user/services' },
  { label: '消息回复', icon: '✉️', path: '/user/message-reply' },
]

const Home: React.FC = () => {
  const navigate = useNavigate()
  const [banners, setBanners] = useState<Banner[]>([])
  const [news, setNews] = useState<News[]>([])

  useEffect(() => {
    fetchBanners()
    fetchNews()
  }, [])

  const fetchBanners = async () => {
    try {
      const data: any = await request.get('/banners')
      setBanners(data || [])
    } catch {
      setBanners([
        { id: '1', title: '关爱老人', image: 'https://via.placeholder.com/750x300/1677ff/fff?text=关爱老人+温暖社区', link: '', sort: 1, status: 1 },
        { id: '2', title: '健康生活', image: 'https://via.placeholder.com/750x300/52c41a/fff?text=健康生活+快乐养老', link: '', sort: 2, status: 1 },
        { id: '3', title: '志愿服务', image: 'https://via.placeholder.com/750x300/faad14/fff?text=志愿服务+邻里互助', link: '', sort: 3, status: 1 },
      ])
    }
  }

  const fetchNews = async () => {
    try {
      const data: any = await request.get('/news')
      setNews(data?.list || data || [])
    } catch {
      setNews([
        { id: '1', title: '社区举办重阳节活动', content: '为弘扬中华民族敬老爱老的传统美德，社区将于重阳节当天举办系列活动...', cover: '', author: '社区管理员', views: 128, createTime: '2024-03-15', status: 1 },
        { id: '2', title: '免费健康体检通知', content: '社区卫生服务中心将于本月25日开展免费健康体检活动，欢迎65岁以上老人参加...', cover: '', author: '健康中心', views: 256, createTime: '2024-03-14', status: 1 },
        { id: '3', title: '太极拳班招生啦', content: '社区太极拳培训班即日起开始报名，由专业教练授课，名额有限...', cover: '', author: '活动中心', views: 89, createTime: '2024-03-13', status: 1 },
      ])
    }
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar back={null} style={{ background: '#1677ff', color: '#fff' }}>
        社区养老互助
      </NavBar>

      {/* Banner */}
      <div style={{ padding: 0 }}>
        {banners.length > 0 && (
          <Swiper autoplay loop autoplayInterval={3000}>
            {banners.map((banner) => (
              <Swiper.Item key={banner.id}>
                <div
                  style={{
                    height: 150,
                    background: `url(${banner.image}) center/cover no-repeat`,
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 12,
                  }}
                >
                  <span style={{ color: '#fff', fontSize: 14, textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
                    {banner.title}
                  </span>
                </div>
              </Swiper.Item>
            ))}
          </Swiper>
        )}
      </div>

      {/* Feature Grid */}
      <div style={{ padding: '12px 12px 0' }}>
        <Card style={{ borderRadius: 8 }}>
          <Grid columns={3} gap={8}>
            {featureEntries.map((item) => (
              <Grid.Item key={item.label} onClick={() => navigate(item.path)}>
                <div style={{ textAlign: 'center', padding: '12px 0', cursor: 'pointer' }}>
                  <div style={{ fontSize: 28 }}>{item.icon}</div>
                  <div style={{ fontSize: 13, marginTop: 6, color: '#333' }}>{item.label}</div>
                </div>
              </Grid.Item>
            ))}
          </Grid>
        </Card>
      </div>

      {/* News List */}
      <div style={{ padding: 12 }}>
        <Card title="社区资讯" style={{ borderRadius: 8 }}>
          {news.length > 0 ? (
            <List>
              {news.map((item) => (
                <List.Item
                  key={item.id}
                  description={
                    <span style={{ fontSize: 12, color: '#999' }}>
                      {item.author} · {item.views}次浏览 · {item.createTime}
                    </span>
                  }
                  onClick={() => {}}
                >
                  {item.title}
                </List.Item>
              ))}
            </List>
          ) : (
            <Empty description="暂无资讯" />
          )}
        </Card>
      </div>
    </div>
  )
}

export default Home
