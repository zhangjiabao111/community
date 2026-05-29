import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Tag, Space, Select } from 'antd'
import request from '@/utils/request'

const statusMap: Record<number, { color: string; text: string }> = {
  0: { color: 'red', text: '未处理' },
  1: { color: 'orange', text: '处理中' },
  2: { color: 'green', text: '已处理' },
}

const AlarmHandle: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [handleVisible, setHandleVisible] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [form] = Form.useForm()
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })

  const fetchData = async (page = 1, pageSize = 10) => {
    setLoading(true)
    try {
      const res: any = await request.get('/alarms', {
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

  const handleProcess = (record: any) => {
    setEditingItem(record)
    form.setFieldsValue({ status: record.status, remark: record.remark || '' })
    setHandleVisible(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      await request.put(`/alarms/${editingItem.id}`, {
        status: values.status,
        remark: values.remark,
      })
      message.success('处理成功')
      setHandleVisible(false)
      form.resetFields()
      setEditingItem(null)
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
    { title: '报警人', dataIndex: 'name', key: 'name', width: 100 },
    { title: '电话', dataIndex: 'phone', key: 'phone', width: 120 },
    { title: '内容', dataIndex: 'content', key: 'content', ellipsis: true },
    { title: '位置', dataIndex: 'location', key: 'location', ellipsis: true },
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
    { title: '报警时间', dataIndex: 'alarmTime', key: 'alarmTime', width: 170 },
    { title: '处理时间', dataIndex: 'handleTime', key: 'handleTime', width: 170, render: (text: string) => text || '-' },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" onClick={() => handleProcess(record)} disabled={record.status === 2}>
            处理
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <h2>报警处理</h2>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        pagination={pagination}
        onChange={handleTableChange}
      />
      <Modal
        title="处理报警"
        open={handleVisible}
        onOk={handleSubmit}
        onCancel={() => {
          setHandleVisible(false)
          form.resetFields()
          setEditingItem(null)
        }}
      >
        <p>
          <strong>报警人：</strong>{editingItem?.name}
        </p>
        <p>
          <strong>报警内容：</strong>{editingItem?.content}
        </p>
        <p>
          <strong>位置：</strong>{editingItem?.location}
        </p>
        <Form form={form} layout="vertical">
          <Form.Item name="status" label="处理状态" rules={[{ required: true, message: '请选择处理状态' }]}>
            <Select placeholder="请选择处理状态">
              <Select.Option value={1}>处理中</Select.Option>
              <Select.Option value={2}>已处理</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="remark" label="处理备注">
            <Input.TextArea rows={3} placeholder="请输入处理备注" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default AlarmHandle
