import React, { useState, useEffect } from 'react'
import { Card, Form, Input, Button, message, Descriptions, Space } from 'antd'
import request from '@/utils/request'
import { useAuthStore } from '@/store/useAuthStore'

const Profile: React.FC = () => {
  const { userInfo, setUserInfo } = useAuthStore()
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    if (userInfo) {
      form.setFieldsValue({
        name: userInfo.name,
        phone: userInfo.phone,
        email: userInfo.email,
      })
    }
  }, [userInfo, form])

  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      setLoading(true)
      const res: any = await request.put('/auth/profile', values)
      setUserInfo({ ...userInfo!, ...values })
      message.success('个人信息更新成功')
      setEditing(false)
    } catch (error) {
      // validation or request error
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    form.setFieldsValue({
      name: userInfo?.name,
      phone: userInfo?.phone,
      email: userInfo?.email,
    })
    setEditing(false)
  }

  return (
    <Card title="个人信息" style={{ maxWidth: 800, margin: '0 auto' }}>
      {!editing ? (
        <>
          <Descriptions column={1} bordered>
            <Descriptions.Item label="用户名">{userInfo?.username}</Descriptions.Item>
            <Descriptions.Item label="姓名">{userInfo?.name}</Descriptions.Item>
            <Descriptions.Item label="手机号">{userInfo?.phone || '-'}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{userInfo?.email || '-'}</Descriptions.Item>
            <Descriptions.Item label="角色">{userInfo?.role === 'volunteer' ? '志愿者' : userInfo?.role}</Descriptions.Item>
            <Descriptions.Item label="积分">{userInfo?.points ?? 0}</Descriptions.Item>
            <Descriptions.Item label="注册时间">{userInfo?.createTime || '-'}</Descriptions.Item>
          </Descriptions>
          <div style={{ marginTop: 16, textAlign: 'right' }}>
            <Button type="primary" onClick={() => setEditing(true)}>
              编辑信息
            </Button>
          </div>
        </>
      ) : (
        <Form form={form} layout="vertical">
          <Form.Item
            label="姓名"
            name="name"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            label="手机号"
            name="phone"
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' },
            ]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item
            label="邮箱"
            name="email"
            rules={[
              { type: 'email', message: '请输入正确的邮箱地址' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" loading={loading} onClick={handleSave}>
                保存
              </Button>
              <Button onClick={handleCancel}>取消</Button>
            </Space>
          </Form.Item>
        </Form>
      )}
    </Card>
  )
}

export default Profile
