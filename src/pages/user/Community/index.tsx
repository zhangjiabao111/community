import React, { useState, useEffect } from 'react'
import { NavBar, List, Card, Tag, PullToRefresh, FloatingBubble, Empty } from 'antd-mobile'
import { AddOutline } from 'antd-mobile-icons'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import type { Post } from '@/types'

const Community: React.FC = () => {
  const navigate = useNavigate()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const data: any = await request.get('/posts')
      setPosts(data?.list || data || [])
    } catch {
      setPosts([
        { id: '1', title: '今天天气真好，适合散步', content: '今天阳光明媚，和老伴一起去公园散步了一圈，心情很好。推荐大家多出门走走...', author: '张大爷', authorId: '1', likes: 12, comments: 5, createTime: '2024-03-15 09:30', status: 1 },
        { id: '2', title: '分享一道养生汤', content: '今天给大家分享一道简单的养生汤：枸杞红枣银耳汤，做法简单，适合老年人喝...', author: '李阿姨', authorId: '2', likes: 25, comments: 8, createTime: '2024-03-14 14:20', status: 1 },
        { id: '3', title: '社区太极拳班真不错', content: '报名参加了社区的太极拳班，教练很耐心，学了一周感觉身体灵活多了...', author: '王大爷', authorId: '3', likes: 18, comments: 6, createTime: '2024-03-13 16:00', status: 1 },
        { id: '4', title: '寻找象棋搭子', content: '退休后闲来无事，想找几个象棋爱好者切磋切磋，有兴趣的朋友联系我...', author: '赵叔叔', authorId: '4', likes: 8, comments: 12, createTime: '2024-03-12 10:15', status: 1 },
        { id: '5', title: '感谢志愿者小王', content: '今天志愿者小王帮我修好了水管，非常感谢！社区的志愿服务真的很暖心...', author: '孙奶奶', authorId: '5', likes: 30, comments: 10, createTime: '2024-03-11 11:45', status: 1 },
      ])
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (time: string) => {
    const date = new Date(time)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    if (minutes < 60) return `${minutes}分钟前`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}小时前`
    return time.split(' ')[0]
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh', paddingBottom: 60 }}>
      <NavBar back={null} style={{ background: '#1677ff', color: '#fff' }}>
        社区交流
      </NavBar>

      <PullToRefresh onRefresh={fetchPosts}>
        <div style={{ padding: 12 }}>
          {posts.length > 0 ? (
            posts.map((post) => (
              <Card
                key={post.id}
                style={{ marginBottom: 12, borderRadius: 8 }}
                onClick={() => {}}
              >
                <div style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 8 }}>{post.title}</div>
                <div style={{ fontSize: 14, color: '#666', marginBottom: 12, lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {post.content}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#999' }}>
                  <span>{post.author}</span>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span>👍 {post.likes}</span>
                    <span>💬 {post.comments}</span>
                    <span>{formatTime(post.createTime)}</span>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Empty description="暂无帖子" style={{ padding: '40px 0' }} />
          )}
        </div>
      </PullToRefresh>

      <FloatingBubble
        style={{
          '--initial-position-bottom': '24px',
          '--initial-position-right': '24px',
          '--edge-distance': '24px',
        }}
        onClick={() => navigate('/user/publish-post')}
      >
        <AddOutline fontSize={24} />
      </FloatingBubble>
    </div>
  )
}

export default Community
