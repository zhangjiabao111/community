import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Tag, Space } from 'antd'
import request from '@/utils/request'

const statusMap: Record<number, { color: string; text: string }> = {
  0: { color: 'orange', text: '待审核' },
  1: { color: 'green', text: '已通过' },
  2: { color: 'red', text: '已拒绝' },
}

const VolunteerExchange: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })

  const fetchData = async (page = 1, pageSize = 10) => {
    setLoading(true)
    try {
      const res: any = await request.get('/exchange-records', {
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

  const handleApprove = async (id: number) => {
    try {
      await request.put(`/exchange-records/${id}/approve`)
      message.success('审核通过')
      fetchData(pagination.current, pagination.pageSize)
    } catch (error) {
      console.error(error)
    }
  }

  const handleReject = async (id: number) => {
    try {
      await request.put(`/exchange-records/${id}/reject`)
      message.success('已拒绝')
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
    { title: '志愿者', dataIndex: 'volunteerName', key: 'volunteerName', width: 100 },
    { title: '商品名称', dataIndex: 'goodsName', key: 'goodsName', width: 150 },
    { title: '消耗积分', dataIndex: 'points', key: 'points', width: 90 },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 90,
      render: (status: number) => {
        const item = statusMap[status] || { color: 'default', text: '未知' }
        return <Tag color={item.color}>{item.text}</Tag>
      },
    },
    { title: '兑换时间', dataIndex: 'exchangeTime', key: 'exchangeTime', width: 170 },
    {
      title: '操作',
      key: 'action',
      width: 160,
      render: (_: any, record: any) => (
        <Space>
          {record.status === 0 && (
            <>
              <Popconfirm title="确定通过此兑换申请？" onConfirm={() => handleApprove(record.id)}>
                <Button type="link" style={{ color: '#52c41a' }}>
                  通过
                </Button>
              </Popconfirm>
              <Popconfirm title="确定拒绝此兑换申请？" onConfirm={() => handleReject(record.id)}>
                <Button type="link" danger>
                  拒绝
                </Button>
              </Popconfirm>
            </>
          )}
          {record.status !== 0 && <span style={{ color: '#999' }}>已处理</span>}
        </Space>
      ),
    },
  ]

  return (
    <div>
      <h2>志愿者积分兑换管理</h2>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        pagination={pagination}
        onChange={handleTableChange}
      />
    </div>
  )
}

export default VolunteerExchange
