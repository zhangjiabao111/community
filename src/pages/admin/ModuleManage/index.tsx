import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Tag, Space, Switch, InputNumber } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import request from '@/utils/request'

const ModuleManage: React.FC = () => {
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
      const res = await request.get('/modules', {
        params: { page: pagination.current, pageSize: pagination.pageSize },
      })
      setData(res?.list || getMockData())
      setPagination(prev => ({ ...prev, total: res?.total || 20 }))
    } catch {
      setData(getMockData())
      setPagination(prev => ({ ...prev, total: 20 }))
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => [
    { id: 1, name: '健康管理', icon: 'HeartOutlined', path: '/health', sort: 1, status: 1 },
    { id: 2, name: '社区交流', icon: 'TeamOutlined', path: '/community', sort: 2, status: 1 },
    { id: 3, name: '志愿服务', icon: 'SmileOutlined', path: '/volunteer', sort: 3, status: 1 },
    { id: 4, name: '新闻资讯', icon: 'ReadOutlined', path: '/news', sort: 4, status: 1 },
    { id: 5, name: '紧急报警', icon: 'AlertOutlined', path: '/alarm', sort: 5, status: 0 },
  ]

  const handleAdd = () => {
    setEditingItem(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleEdit = (record: any) => {
    setEditingItem(record)
    form.setFieldsValue(record)
    setModalVisible(true)
  }

  const handleDelete = async (id: number) => {
    try {
      await request.delete(`/modules/${id}`)
      message.success('删除成功')
      fetchData()
    } catch {
      message.error('删除失败')
    }
  }

  const handleToggleStatus = async (record: any) => {
    try {
      await request.put(`/modules/${record.id}`, {
        ...record,
        status: record.status === 1 ? 0 : 1,
      })
      message.success('状态更新成功')
      fetchData()
    } catch {
      message.error('操作失败')
    }
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (editingItem) {
        await request.put(`/modules/${editingItem.id}`, values)
        message.success('更新成功')
      } else {
        await request.post('/modules', values)
        message.success('添加成功')
      }
      setModalVisible(false)
      fetchData()
    } catch {
      // Form validation failed or request error
    }
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '模块名称', dataIndex: 'name', key: 'name' },
    { title: '图标', dataIndex: 'icon', key: 'icon' },
    { title: '路径', dataIndex: 'path', key: 'path' },
    { title: '排序', dataIndex: 'sort', key: 'sort', sorter: (a: any, b: any) => a.sort - b.sort },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: number, record: any) => (
        <Switch
          checked={status === 1}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          onChange={() => handleToggleStatus(record)}
        />
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm title="确定删除该模块？" onConfirm={() => handleDelete(record.id)}>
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
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加模块
        </Button>
      </div>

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
        title={editingItem ? '编辑模块' : '添加模块'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="模块名称" rules={[{ required: true, message: '请输入模块名称' }]}>
            <Input placeholder="请输入模块名称" />
          </Form.Item>
          <Form.Item name="icon" label="图标" rules={[{ required: true, message: '请输入图标名称' }]}>
            <Input placeholder="请输入图标名称，如 HeartOutlined" />
          </Form.Item>
          <Form.Item name="path" label="路径" rules={[{ required: true, message: '请输入路径' }]}>
            <Input placeholder="请输入模块路径，如 /health" />
          </Form.Item>
          <Form.Item name="sort" label="排序" rules={[{ required: true, message: '请输入排序号' }]}>
            <InputNumber min={1} placeholder="请输入排序号" style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default ModuleManage
