import React, { useState, useEffect } from 'react'
import { Table, Button, Input, Space } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import request from '@/utils/request'

const HealthRecord: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchName, setSearchName] = useState('')
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })

  const fetchData = async (page = 1, pageSize = 10, name = '') => {
    setLoading(true)
    try {
      const res: any = await request.get('/health-records', {
        params: { page, pageSize, name: name || undefined },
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

  const handleSearch = () => {
    fetchData(1, pagination.pageSize, searchName)
  }

  const handleReset = () => {
    setSearchName('')
    fetchData(1, pagination.pageSize, '')
  }

  const handleTableChange = (pag: any) => {
    fetchData(pag.current, pag.pageSize, searchName)
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '用户', dataIndex: 'username', key: 'username', width: 100 },
    { title: '收缩压(mmHg)', dataIndex: 'systolicPressure', key: 'systolicPressure', width: 120 },
    { title: '舒张压(mmHg)', dataIndex: 'diastolicPressure', key: 'diastolicPressure', width: 120 },
    { title: '心率(bpm)', dataIndex: 'heartRate', key: 'heartRate', width: 100 },
    { title: '血糖(mmol/L)', dataIndex: 'bloodSugar', key: 'bloodSugar', width: 120 },
    { title: '体重(kg)', dataIndex: 'weight', key: 'weight', width: 90 },
    { title: '体温(℃)', dataIndex: 'temperature', key: 'temperature', width: 90 },
    { title: '记录时间', dataIndex: 'recordTime', key: 'recordTime', width: 170 },
  ]

  return (
    <div>
      <h2>健康档案管理</h2>
      <div style={{ marginBottom: 16 }}>
        <Space>
          <Input
            placeholder="请输入用户名搜索"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            onPressEnter={handleSearch}
            style={{ width: 200 }}
          />
          <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
            搜索
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </Space>
      </div>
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

export default HealthRecord
