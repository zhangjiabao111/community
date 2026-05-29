import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Tag, Space, Select } from 'antd'
import { CheckOutlined, CloseOutlined, DeleteOutlined } from '@ant-design/icons'
import request from '@/utils/request'

const Community: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })

  useEffect(() => {
    fetchData()
  }, [pagination.current, pagination.pageSize, statusFilter])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await request.get('/posts', {
        params: {
          page: pagination.current,
          pageSize: pagination.pageSize,
          status: statusFilter || undefined,
        },
      })
      setData(res?.list || getMockData())
      setPagination(prev => ({ ...prev, total: res?.total || 40 }))
    } catch {
      setData(getMockData())
      setPagination(prev => ({ ...prev, total: 40 }))
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => [
    { id: 1, title: '今天天气真好', author: '张三', likes: 15, comments: 3, status: 'approved', createTime: '2024-01-15 10:00:00' },
    { id: 2, title: '分享一道养生菜', author: '李四', likes: 28, comments: 7, status: 'pending', createTime: '2024-01-15 09:30:00' },
    { id: 3, title: '晨练打卡', author: '王五', likes: 42, comments: 12, status: 'approved', createTime: '2024-01-14 08:00:00' },
    { id: 4, title: '寻找棋友', author: '赵六', likes: 8, comments: 2, status: 'rejected', createTime: '2024-01-14 15:00:00' },
    { id: 5, title: '社区花园照片', author: '孙七', likes: 56, comments: 18, status: 'pending', createTime: '2024-01-13 16:30:00' },
  ]

  const handleApprove = async (id: number) => {
    try {
      await request.put(`/posts/${id}/approve`)
      message.success('审核通过')
      fetchData()
    } catch {
      message.error('操作失败')
    }
  }

  const handleReject = async (id: number) => {
    try {
      await request.put(`/posts/${id}/reject`)
      message.success('已拒绝')
      fetchData()
    } catch {
      message.error('操作失败')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await request.delete(`/posts/${id}`)
      message.success('删除成功')
      fetchData()
    } catch {
      message.error('删除失败')
    }
  }

  const getStatusTag = (status: string) => {
    const map: Record<string, { color: string; text: string }> = {
      approved: { color: 'green', text: '已通过' },
      pending: { color: 'orange', text: '待审核' },
      rejected: { color: 'red', text: '已拒绝' },
    }
    const item = map[status] || { color: 'default', text: status }
    return <Tag color={item.color}>{item.text}</Tag>
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '标题', dataIndex: 'title', key: 'title' },
    { title: '作者', dataIndex: 'author', key: 'author' },
    { title: '点赞数', dataIndex: 'likes', key: 'likes', sorter: (a: any, b: any) => a.likes - b.likes },
    { title: '评论数', dataIndex: 'comments', key: 'comments', sorter: (a: any, b: any) => a.comments - b.comments },
    { title: '状态', dataIndex: 'status', key: 'status', render: (status: string) => getStatusTag(status) },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          {record.status === 'pending' && (
            <>
              <Button type="link" icon={<CheckOutlined />} onClick={() => handleApprove(record.id)}>
                通过
              </Button>
              <Button type="link" danger icon={<CloseOutlined />} onClick={() => handleReject(record.id)}>
                拒绝
              </Button>
            </>
          )}
          <Popconfirm title="确定删除该帖子？" onConfirm={() => handleDelete(record.id)}>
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
      <Space style={{ marginBottom: 16 }}>
        <Select
          placeholder="筛选状态"
          allowClear
          style={{ width: 150 }}
          value={statusFilter || undefined}
          onChange={(value) => {
            setStatusFilter(value || '')
            setPagination(prev => ({ ...prev, current: 1 }))
          }}
        >
          <Select.Option value="pending">待审核</Select.Option>
          <Select.Option value="approved">已通过</Select.Option>
          <Select.Option value="rejected">已拒绝</Select.Option>
        </Select>
      </Space>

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
    </div>
  )
}

export default Community
