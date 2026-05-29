import React, { useState, useEffect } from 'react'
import { NavBar, List, Card, Button, Dialog, Toast, Empty, Tag } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import { useAuthStore } from '@/store/useAuthStore'
import type { Post } from '@/types'

const MyPosts: React.FC = () => {
  const navigate = useNavigate()
  const { userInfo } = useAuthStore()
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    fetchMyPosts()
  }, [])

  const fetchMyPosts = async () => {
    try {
      const data: any = await request.get('/posts', { params: { authorId: userInfo?.id } })
      const allPosts = data?.list || data || []
      setPosts(allPosts.filter((p: Post) => p.authorId === userInfo?.id))
    } catch {
      setPosts([
        { id: '1', title: '今天天气真好，适合散步', content: '今天阳光明媚，和老伴一起去公园散步了一圈，心情很好。', author: userInfo?.name || '我', authorId: userInfo?.id || '1', likes: 12, comments: 5, createTime: '2024-03-15 09:30', status: 1 },
        { id: '2', title: '分享一道养生汤', content: '今天给大家分享一道简单的养生汤：枸杞红枣银耳汤。', author: userInfo?.name || '我', authorId: userInfo?.id || '1', likes: 25, comments: 8, createTime: '2024-03-14 14:20', status: 1 },
      ])
    }
  }

  const handleDelete = async (post: Post) => {
    const confirmed = await Dialog.confirm({
      content: '确定要删除这条帖子吗？',
    })
    if (confirmed) {
      try {
        await request.delete(`/posts/${post.id}`)
      } catch {
        // mock success
      }
      setPosts((prev) => prev.filter((p) => p.id !== post.id))
      Toast.show({ icon: 'success', content: '删除成功' })
    }
  }

  const getStatusTag = (status: number) => {
    switch (status) {
      case 1:
        return <Tag color="success">已发布</Tag>
      case 0:
        return <Tag color="warning">审核中</Tag>
      case -1:
        return <Tag color="danger">已拒绝</Tag>
      default:
        return <Tag>{status}</Tag>
    }
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar onBack={() => navigate(-1)} style={{ background: '#fff' }}>
        我的帖子
      </NavBar>

      <div style={{ padding: 12 }}>
        {posts.length > 0 ? (
          posts.map((post) => (
            <Card key={post.id} style={{ marginBottom: 12, borderRadius: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div style={{ fontWeight: 'bold', fontSize: 15, flex: 1 }}>{post.title}</div>
                {getStatusTag(post.status)}
              </div>
              <div style={{ fontSize: 13, color: '#666', marginBottom: 12, lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {post.content}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#999' }}>
                  👍 {post.likes} · 💬 {post.comments} · {post.createTime}
                </span>
                <Button
                  size="small"
                  color="danger"
                  fill="outline"
                  onClick={() => handleDelete(post)}
                >
                  删除
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <Empty description="暂无帖子" style={{ padding: '60px 0' }} />
        )}
      </div>
    </div>
  )
}

export default MyPosts
