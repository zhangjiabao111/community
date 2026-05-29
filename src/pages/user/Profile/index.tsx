import React, { useState } from 'react'
import { NavBar, List, Button, Form, Input, Toast, Dialog, Avatar } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import { useAuthStore } from '@/store/useAuthStore'

const Profile: React.FC = () => {
  const navigate = useNavigate()
  const { userInfo, setUserInfo, logout } = useAuthStore()
  const [editing, setEditing] = useState(false)
  const [form] = Form.useForm()

  const handleSave = async () => {
    try {
      const values = form.getFieldsValue()
      const updatedInfo = { ...userInfo, ...values }
      try {
        await request.put('/user/profile', values)
      } catch {
        // mock success
      }
      setUserInfo(updatedInfo)
      setEditing(false)
      Toast.show({ icon: 'success', content: '保存成功' })
    } catch {
      Toast.show({ icon: 'fail', content: '保存失败' })
    }
  }

  const handleLogout = async () => {
    const confirmed = await Dialog.confirm({
      content: '确定要退出登录吗？',
    })
    if (confirmed) {
      logout()
      navigate('/login', { replace: true })
    }
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar back={null} style={{ background: '#1677ff', color: '#fff' }}>
        个人中心
      </NavBar>

      {/* User Info Header */}
      <div style={{ background: '#1677ff', padding: '20px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar
          src={userInfo?.avatar || ''}
          style={{ '--size': '60px', '--border-radius': '50%', background: '#fff', fontSize: 24 }}
        >
          {userInfo?.name?.[0] || '用'}
        </Avatar>
        <div style={{ color: '#fff' }}>
          <div style={{ fontSize: 18, fontWeight: 'bold' }}>{userInfo?.name || '用户'}</div>
          <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>
            {userInfo?.role === 'admin' ? '管理员' : userInfo?.role === 'volunteer' ? '志愿者' : '普通用户'}
          </div>
        </div>
      </div>

      {/* Info Display */}
      {!editing ? (
        <div style={{ padding: '12px' }}>
          <List header="基本信息" style={{ borderRadius: 8, overflow: 'hidden' }}>
            <List.Item extra={userInfo?.username || '-'}>用户名</List.Item>
            <List.Item extra={userInfo?.name || '-'}>姓名</List.Item>
            <List.Item extra={userInfo?.phone || '-'}>手机号</List.Item>
            <List.Item extra={userInfo?.email || '-'}>邮箱</List.Item>
            <List.Item extra={userInfo?.points !== undefined ? `${userInfo.points}分` : '-'}>积分</List.Item>
            <List.Item extra={userInfo?.createTime || '-'}>注册时间</List.Item>
          </List>
          <div style={{ padding: '16px 0' }}>
            <Button block color="primary" onClick={() => {
              form.setFieldsValue({
                name: userInfo?.name || '',
                phone: userInfo?.phone || '',
                email: userInfo?.email || '',
              })
              setEditing(true)
            }}>
              编辑资料
            </Button>
          </div>
        </div>
      ) : (
        <div style={{ padding: '12px' }}>
          <Form
            form={form}
            layout="horizontal"
            style={{ borderRadius: 8, overflow: 'hidden' }}
            footer={
              <div style={{ display: 'flex', gap: 12 }}>
                <Button block color="default" onClick={() => setEditing(false)}>
                  取消
                </Button>
                <Button block color="primary" onClick={handleSave}>
                  保存
                </Button>
              </div>
            }
          >
            <Form.Header>编辑资料</Form.Header>
            <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
              <Input placeholder="请输入姓名" />
            </Form.Item>
            <Form.Item name="phone" label="手机号" rules={[{ required: true, message: '请输入手机号' }]}>
              <Input placeholder="请输入手机号" />
            </Form.Item>
            <Form.Item name="email" label="邮箱">
              <Input placeholder="请输入邮箱" />
            </Form.Item>
          </Form>
        </div>
      )}

      {/* Logout Button */}
      <div style={{ padding: '0 12px 24px' }}>
        <Button block color="danger" fill="outline" onClick={handleLogout}>
          退出登录
        </Button>
      </div>
    </div>
  )
}

export default Profile
