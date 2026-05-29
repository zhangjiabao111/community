import React, { useState, useEffect } from 'react'
import { Card, Table, Tag } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import request from '@/utils/request'

interface RecordItem {
  id: string
  goodsName: string
  points: number
  status: number
  createTime: string
}

const statusMap: Record<number, { text: string; color: string }> = {
  0: { text: '待审核', color: 'processing' },
  1: { text: '已通过', color: 'success' },
  2: { text: '已拒绝', color: 'error' },
}

const ExchangeRecord: React.FC = () => {
  const [records, setRecords] = useState<RecordItem[]>([])
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })

  const fetchRecords = async (page = 1, pageSize = 10) => {
    setLoading(true)
    try {
      const res: any = await request.get('/exchange-records', {
        params: { current: page, pageSize },
      })
      if (Array.isArray(res)) {
        setRecords(res)
        setPagination({ current: page, pageSize, total: res.length })
      } else {
        setRecords(res?.list || [])
        setPagination({ current: page, pageSize, total: res?.total || 0 })
      }
    } catch (error) {
      // request error handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  const columns: ColumnsType<RecordItem> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '商品名称',
      dataIndex: 'goodsName',
      key: 'goodsName',
    },
    {
      title: '消耗积分',
      dataIndex: 'points',
      key: 'points',
      render: (points: number) => <span style={{ color: '#ff4d4f' }}>-{points}</span>,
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
      title: '兑换时间',
      dataIndex: 'createTime',
      key: 'createTime',
    },
  ]

  return (
    <Card title="兑换记录">
      <Table
        columns={columns}
        dataSource={records}
        rowKey="id"
        loading={loading}
        pagination={{
          ...pagination,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条记录`,
          onChange: (page, pageSize) => fetchRecords(page, pageSize),
        }}
      />
    </Card>
  )
}

export default ExchangeRecord
