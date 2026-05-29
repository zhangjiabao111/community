import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Tag, Space } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import request from '@/utils/request'

const MessageBoard: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [replyVisible, setReplyVisible] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [form] = Form.useForm()
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })

  const fetchData = async (page = 1, pageSize = 10) => {
    setLoading(true)
    try {
      const res: any = await request.get('/message-board', {
        params: { page, pageSize },
      })
      setData(res.list || res.records || res)
      setPagination((prev) => ({
        ...prev,
        current: page,
        pageSize,
        total: res.total || (res.list || res.records || res).length,
      }))
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleReply = (record: any) => {
    setEditingItem(record)
    form.setFieldsValue({ reply: record.reply || '' })
    setReplyVisible(true)
  }

  const handleReplySubmit = async () => {
    try {
      const values = await form.validateFields()
      await request.put(`/message-board/${editingItem.id}/reply`, {
        reply: values.reply,
      })
      message.success('回复成功')
      setReplyVisible(false)
      form.resetFields()
      setEditingItem(null)
      fetchData(pagination.current, pagination.pageSize)
    } catch (error) {
      console.error(error)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await request.delete(`/message-board/${id}`)
      message.success('删除成功')
      fetchData(pagination.current, pagination.pageSize)
    } catch (error) {
      console.error(error)
    }
  }

  const handleTableChange = (pag: any) => {
    fetchData(pag.current, pag.pageSize)
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username', key: 'username', width: 100 },
    { title: '留言内容', dataIndex: 'content', key: 'content', ellipsis: true },
    { title: '回复', dataIndex: 'reply', key: 'reply', ellipsis: true, render: (text: string) => text || '-' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 80,
      render: (status: number) => (
        <Tag color={status === 1 ? 'green' : 'orange'}>
          {status === 1 ? '已回复' : '待回复'}
        </Tag>
      ),
    },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" onClick={() => handleReply(record)}>
            回复
          </Button>
          <Popconfirm title="确定删除此留言？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <h2>留言板管理</h2>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        pagination={pagination}
        onChange={handleTableChange}
      />
      <Modal
        title="回复留言"
        open={replyVisible}
        onOk={handleReplySubmit}
        onCancel={() => {
          setReplyVisible(false)
          form.resetFields()
          setEditingItem(null)
        }}
      >
        <p>
          <strong>用户：</strong>{editingItem?.username}
        </p>
        <p>
          <strong>留言内容：</strong>{editingItem?.content}
        </p>
        <Form form={form} layout="vertical">
          <Form.Item name="reply" label="回复内容" rules={[{ required: true, message: '请输入回复内容' }]}>
            <Input.TextArea rows={4} placeholder="请输入回复内容" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default MessageBoard
