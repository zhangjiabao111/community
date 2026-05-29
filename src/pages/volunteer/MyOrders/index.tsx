import React, { useState, useEffect } from 'react'
import { Card, Table, Tag, Space, Button, message, Popconfirm } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import request from '@/utils/request'

interface OrderItem {
  id: string
  title: string
  content: string
  userName: string
  type: string
  status: number
  createTime: string
}

const statusMap: Record<number, { text: string; color: string }> = {
  0: { text: '待接单', color: 'default' },
  1: { text: '进行中', color: 'processing' },
  2: { text: '已完成', color: 'success' },
  3: { text: '已取消', color: 'error' },
}

const MyOrders: React.FC = () => {
  const [orders, setOrders] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })

  const fetchOrders = async (page = 1, pageSize = 10) => {
    setLoading(true)
    try {
      const res: any = await request.get('/services', {
        params: { current: page, pageSize },
      })
      if (Array.isArray(res)) {
        setOrders(res)
        setPagination({ current: page, pageSize, total: res.length })
      } else {
        setOrders(res?.list || [])
        setPagination({ current: page, pageSize, total: res?.total || 0 })
      }
    } catch (error) {
      // request error handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const handleAccept = async (id: string) => {
    try {
      await request.put(`/services/${id}`, { status: 1 })
      message.success('接单成功')
      fetchOrders(pagination.current, pagination.pageSize)
    } catch (error) {
      // request error handled by interceptor
    }
  }

  const handleComplete = async (id: string) => {
    try {
      await request.put(`/services/${id}`, { status: 2 })
      message.success('已标记完成')
      fetchOrders(pagination.current, pagination.pageSize)
    } catch (error) {
      // request error handled by interceptor
    }
  }

  const columns: ColumnsType<OrderItem> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '服务标题',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: '服务内容',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
    },
    {
      title: '用户',
      dataIndex: 'userName',
      key: 'userName',
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: number) => {
        const info = statusMap[status] || { text: '未知', color: 'default' }
        return <Tag color={info.color}>{info.text}</Tag>
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180,
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_: any, record: OrderItem) => (
        <Space>
          {record.status === 0 && (
            <Popconfirm
              title="确认接单？"
              onConfirm={() => handleAccept(record.id)}
              okText="确认"
              cancelText="取消"
            >
              <Button type="primary" size="small">
                接单
              </Button>
            </Popconfirm>
          )}
          {record.status === 1 && (
            <Popconfirm
              title="确认完成该服务？"
              onConfirm={() => handleComplete(record.id)}
              okText="确认"
              cancelText="取消"
            >
              <Button type="primary" size="small" style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}>
                完成
              </Button>
            </Popconfirm>
          )}
          {(record.status === 2 || record.status === 3) && (
            <span style={{ color: '#999' }}>-</span>
          )}
        </Space>
      ),
    },
  ]

  return (
    <Card title="我的工单">
      <Table
        columns={columns}
        dataSource={orders}
        rowKey="id"
        loading={loading}
        pagination={{
          ...pagination,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条记录`,
          onChange: (page, pageSize) => fetchOrders(page, pageSize),
        }}
        scroll={{ x: 900 }}
      />
    </Card>
  )
}

export default MyOrders
