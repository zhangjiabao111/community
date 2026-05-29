import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Tag, Space, Select } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons'
import request from '@/utils/request'

const UserManage: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [searchUsername, setSearchUsername] = useState('')
  const [searchName, setSearchName] = useState('')
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })
  const [form] = Form.useForm()

  useEffect(() => {
    fetchData()
  }, [pagination.current, pagination.pageSize])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await request.get('/users', {
        params: {
          page: pagination.current,
          pageSize: pagination.pageSize,
          username: searchUsername,
          name: searchName,
        },
      })
      setData(res?.list || getMockData())
      setPagination(prev => ({ ...prev, total: res?.total || 50 }))
    } catch {
      setData(getMockData())
      setPagination(prev => ({ ...prev, total: 50 }))
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => [
    { id: 1, username: 'zhangsan', name: '张三', role: 'elder', phone: '13800138001', createTime: '2024-01-01 10:00:00' },
    { id: 2, username: 'lisi', name: '李四', role: 'volunteer', phone: '13800138002', createTime: '2024-01-02 11:00:00' },
    { id: 3, username: 'wangwu', name: '王五', role: 'admin', phone: '13800138003', createTime: '2024-01-03 12:00:00' },
    { id: 4, username: 'zhaoliu', name: '赵六', role: 'elder', phone: '13800138004', createTime: '2024-01-04 13:00:00' },
    { id: 5, username: 'sunqi', name: '孙七', role: 'elder', phone: '13800138005', createTime: '2024-01-05 14:00:00' },
  ]

  const handleSearch = () => {
    setPagination(prev => ({ ...prev, current: 1 }))
    fetchData()
  }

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
      await request.delete(`/users/${id}`)
      message.success('删除成功')
      fetchData()
    } catch {
      message.error('删除失败')
    }
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (editingItem) {
        await request.put(`/users/${editingItem.id}`, values)
        message.success('更新成功')
      } else {
        await request.post('/users', values)
        message.success('添加成功')
      }
      setModalVisible(false)
      fetchData()
    } catch {
      // Form validation failed or request error
    }
  }

  const getRoleTag = (role: string) => {
    const map: Record<string, { color: string; text: string }> = {
      admin: { color: 'red', text: '管理员' },
      elder: { color: 'blue', text: '老人' },
      volunteer: { color: 'green', text: '志愿者' },
      family: { color: 'orange', text: '家属' },
    }
    const item = map[role] || { color: 'default', text: role }
    return <Tag color={item.color}>{item.text}</Tag>
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '角色', dataIndex: 'role', key: 'role', render: (role: string) => getRoleTag(role) },
    { title: '手机', dataIndex: 'phone', key: 'phone' },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm title="确定删除该用户？" onConfirm={() => handleDelete(record.id)}>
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
        <Input
          placeholder="搜索用户名"
          value={searchUsername}
          onChange={e => setSearchUsername(e.target.value)}
          onPressEnter={handleSearch}
        />
        <Input
          placeholder="搜索姓名"
          value={searchName}
          onChange={e => setSearchName(e.target.value)}
          onPressEnter={handleSearch}
        />
        <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
          搜索
        </Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加用户
        </Button>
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

      <Modal
        title={editingItem ? '编辑用户' : '添加用户'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true, message: '请选择角色' }]}>
            <Select placeholder="请选择角色">
              <Select.Option value="admin">管理员</Select.Option>
              <Select.Option value="elder">老人</Select.Option>
              <Select.Option value="volunteer">志愿者</Select.Option>
              <Select.Option value="family">家属</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="phone" label="手机" rules={[{ required: true, message: '请输入手机号' }]}>
            <Input placeholder="请输入手机号" />
          </Form.Item>
          {!editingItem && (
            <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
              <Input.Password placeholder="请输入密码" />
            </Form.Item>
          )}
        </Form>
      </Modal>
    </div>
  )
}

export default UserManage
