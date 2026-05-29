import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Form, Input, message, Popconfirm, Space } from 'antd'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons'
import request from '@/utils/request'

const SensitiveWords: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 })
  const [form] = Form.useForm()

  useEffect(() => {
    fetchData()
  }, [pagination.current, pagination.pageSize])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await request.get('/sensitive-words', {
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
    { id: 1, word: '广告', createTime: '2024-01-10 10:00:00' },
    { id: 2, word: '诈骗', createTime: '2024-01-10 10:01:00' },
    { id: 3, word: '赌博', createTime: '2024-01-10 10:02:00' },
    { id: 4, word: '虚假', createTime: '2024-01-11 09:00:00' },
    { id: 5, word: '传销', createTime: '2024-01-11 09:01:00' },
  ]

  const handleAdd = () => {
    form.resetFields()
    setModalVisible(true)
  }

  const handleDelete = async (id: number) => {
    try {
      await request.delete(`/sensitive-words/${id}`)
      message.success('删除成功')
      fetchData()
    } catch {
      message.error('删除失败')
    }
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      await request.post('/sensitive-words', values)
      message.success('添加成功')
      setModalVisible(false)
      fetchData()
    } catch {
      // Form validation failed or request error
    }
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '敏感词', dataIndex: 'word', key: 'word' },
    { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Popconfirm title="确定删除该敏感词？" onConfirm={() => handleDelete(record.id)}>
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
          添加敏感词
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
        title="添加敏感词"
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="word" label="敏感词" rules={[{ required: true, message: '请输入敏感词' }]}>
            <Input placeholder="请输入敏感词" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default SensitiveWords
