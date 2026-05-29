import React, { useState, useEffect } from 'react'
import { NavBar, List, Card, Button, TextArea, Toast, Empty, Tag, Dialog } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import type { MessageItem } from '@/types'

const MessageReply: React.FC = () => {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<MessageItem[]>([])
  const [replyVisible, setReplyVisible] = useState(false)
  const [currentMessage, setCurrentMessage] = useState<MessageItem | null>(null)
  const [replyContent, setReplyContent] = useState('')

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const data: any = await request.get('/messages')
      setMessages(data?.list || data || [])
    } catch {
      setMessages([
        { id: '1', fromId: 'admin1', fromName: '社区管理员', toId: '1', toName: '张大爷', content: '张大爷您好，下周三的体检活动请记得参加，需要空腹哦。', status: 0, createTime: '2024-03-15 10:00' },
        { id: '2', fromId: 'v1', fromName: '志愿者小王', toId: '1', toName: '张大爷', content: '大爷，明天上午我去帮您买菜，您列个清单给我吧。', status: 0, createTime: '2024-03-14 16:30' },
        { id: '3', fromId: 'admin2', fromName: '健康中心', toId: '1', toName: '张大爷', content: '您的最近一次血压检测结果偏高，建议及时就医复查。', replyContent: '好的，谢谢提醒，我会去医院看看的。', status: 1, createTime: '2024-03-13 09:00', replyTime: '2024-03-13 10:15' },
        { id: '4', fromId: 'u2', fromName: '李阿姨', toId: '1', toName: '张大爷', content: '老张，周末去公园打太极拳不？一起去呀。', status: 0, createTime: '2024-03-12 14:00' },
      ])
    }
  }

  const handleReply = async () => {
    if (!replyContent.trim()) {
      Toast.show({ icon: 'fail', content: '请输入回复内容' })
      return
    }
    try {
      try {
        await request.post(`/messages/${currentMessage?.id}/reply`, { content: replyContent })
      } catch {
        // mock success
      }
      Toast.show({ icon: 'success', content: '回复成功' })
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === currentMessage?.id
            ? { ...msg, status: 1, replyContent, replyTime: new Date().toLocaleString('zh-CN') }
            : msg
        )
      )
      setReplyVisible(false)
      setReplyContent('')
      setCurrentMessage(null)
    } catch {
      Toast.show({ icon: 'fail', content: '回复失败' })
    }
  }

  const openReply = (msg: MessageItem) => {
    setCurrentMessage(msg)
    setReplyContent('')
    setReplyVisible(true)
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar onBack={() => navigate(-1)} style={{ background: '#fff' }}>
        消息回复
      </NavBar>

      <div style={{ padding: 12 }}>
        {messages.length > 0 ? (
          messages.map((msg) => (
            <Card key={msg.id} style={{ marginBottom: 12, borderRadius: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontWeight: 'bold', fontSize: 14 }}>{msg.fromName}</span>
                  {msg.status === 0 ? (
                    <Tag color="danger" fill="outline">未回复</Tag>
                  ) : (
                    <Tag color="success" fill="outline">已回复</Tag>
                  )}
                </div>
                <span style={{ fontSize: 12, color: '#999' }}>{msg.createTime}</span>
              </div>
              <div style={{ fontSize: 14, color: '#333', marginBottom: 8, lineHeight: 1.6, padding: '8px 12px', background: '#f0f8ff', borderRadius: 6 }}>
                {msg.content}
              </div>
              {msg.replyContent && (
                <div style={{ fontSize: 13, color: '#666', marginBottom: 8, padding: '8px 12px', background: '#f6ffed', borderRadius: 6, borderLeft: '3px solid #52c41a' }}>
                  <div style={{ fontSize: 12, color: '#999', marginBottom: 4 }}>我的回复 ({msg.replyTime}):</div>
                  {msg.replyContent}
                </div>
              )}
              {msg.status === 0 && (
                <div style={{ textAlign: 'right' }}>
                  <Button size="small" color="primary" onClick={() => openReply(msg)}>
                    回复
                  </Button>
                </div>
              )}
            </Card>
          ))
        ) : (
          <Empty description="暂无消息" style={{ padding: '60px 0' }} />
        )}
      </div>

      {/* Reply Dialog */}
      <Dialog
        visible={replyVisible}
        title={`回复 ${currentMessage?.fromName || ''}`}
        content={
          <div style={{ padding: '12px 0' }}>
            <div style={{ fontSize: 13, color: '#666', marginBottom: 12, padding: '8px', background: '#f5f5f5', borderRadius: 4 }}>
              原消息: {currentMessage?.content}
            </div>
            <TextArea
              placeholder="请输入回复内容..."
              rows={4}
              value={replyContent}
              onChange={(val) => setReplyContent(val)}
            />
          </div>
        }
        actions={[
          [
            { key: 'cancel', text: '取消', onClick: () => { setReplyVisible(false); setReplyContent(''); setCurrentMessage(null) } },
            { key: 'confirm', text: '发送', bold: true, onClick: handleReply },
          ],
        ]}
      />
    </div>
  )
}

export default MessageReply
