import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Tag, Space } from 'antd'
import { MessageOutlined } from '@ant-design/icons'
import request from '@/utils/request'

const MessageReply: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })
  const [form] = Form.useForm()

  useEffect(() => {
    fetchData()
  }, [pagination.current, pagination.pageSize])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await request.get('/messages', {
        params: { page: pagination.current, pageSize: pagination.pageSize },
      })
      setData(res?.list || getMockData())
      setPagination(prev => ({ ...prev, total: res?.total || 30 }))
    } catch {
      setData(getMockData())
      setPagination(prev => ({ ...prev, total: 30 }))
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => [
    { id: 1, sender: '张三', receiver: '管理员', content: '请问如何预约体检？', reply: '您可以在健康管理模块中预约。', status: 'replied', time: '2024-01-15 10:00:00' },
    { id: 2, sender: '李四', receiver: '管理员', content: '志愿者服务时间是什么时候？', reply: '', status: 'pending', time: '2024-01-15 11:00:00' },
    { id: 3, sender: '王五', receiver: '管理员', content: '社区活动在哪里报名？', reply: '请关注公告栏的最新通知。', status: 'replied', time: '2024-01-14 09:00:00' },
    { id: 4, sender: '赵六', receiver: '管理员', content: '我的积分为什么没有增加？', reply: '', status: 'pending', time: '2024-01-14 14:00:00' },
    { id: 5, sender: '孙七', receiver: '管理员', content: '如何修改个人信息？', reply: '请在个人中心页面修改。', status: 'replied', time: '2024-01-13 16:00:00' },
  ]

  const handleReply = (record: any) => {
    setEditingItem(record)
    form.setFieldsValue({ reply: record.reply || '' })
    setModalVisible(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      await request.put(`/messages/${editingItem.id}/reply`, { reply: values.reply })
      message.success('回复成功')
      setModalVisible(false)
      fetchData()
    } catch {
      // Form validation failed or request error
    }
  }

  const getStatusTag = (status: string) => {
    const map: Record<string, { color: string; text: string }> = {
      replied: { color: 'green', text: '已回复' },
      pending: { color: 'orange', text: '待回复' },
    }
    const item = map[status] || { color: 'default', text: status }
    return <Tag color={item.color}>{item.text}</Tag>
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '发送人', dataIndex: 'sender', key: 'sender' },
    { title: '接收人', dataIndex: 'receiver', key: 'receiver' },
    { title: '内容', dataIndex: 'content', key: 'content', ellipsis: true },
    { title: '回复内容', dataIndex: 'reply', key: 'reply', ellipsis: true, render: (text: string) => text || '-' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (status: string) => getStatusTag(status) },
    { title: '时间', dataIndex: 'time', key: 'time' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<MessageOutlined />} onClick={() => handleReply(record)}>
            {record.status === 'replied' ? '修改回复' : '回复'}
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showTotal: total => `共 ${total} 条`,
          onChange: (page, pageSize) => setPagination({ current: page, pageSize, total: pagination.total }),
        }}
      />

      <Modal
        title="回复消息"
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        destroyOnClose
      >
        {editingItem && (
          <div style={{ marginBottom: 16, padding: 12, background: '#f5f5f5', borderRadius: 4 }}>
            <p style={{ margin: 0 }}><strong>发送人：</strong>{editingItem.sender}</p>
            <p style={{ margin: '8px 0 0' }}><strong>内容：</strong>{editingItem.content}</p>
          </div>
        )}
        <Form form={form} layout="vertical">
          <Form.Item name="reply" label="回复内容" rules={[{ required: true, message: '请输入回复内容' }]}>
            <Input.TextArea rows={4} placeholder="请输入回复内容" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default MessageReply
