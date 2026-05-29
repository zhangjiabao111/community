import React from 'react'
import { Form, Input, Button, Card, Radio, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuthStore'
import type { LoginForm } from '@/types'
import request from '@/utils/request'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { setToken, setUserInfo } = useAuthStore()
  const [loading, setLoading] = React.useState(false)

  const onFinish = async (values: LoginForm) => {
    setLoading(true)
    try {
      const data: any = await request.post('/auth/login', values)
      setToken(data.token)
      setUserInfo(data.userInfo)
      message.success('登录成功')
      const roleRoutes = { admin: '/admin', volunteer: '/volunteer', user: '/user' }
      navigate(roleRoutes[values.role])
    } catch {
      // error handled in interceptor
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Card style={{ width: 420, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: 32, color: '#1677ff' }}>社区养老互助系统</h2>
        <Form onFinish={onFinish} initialValues={{ role: 'admin' }} size="large">
          <Form.Item name="role">
            <Radio.Group buttonStyle="solid" style={{ width: '100%', display: 'flex' }}>
              <Radio.Button value="admin" style={{ flex: 1, textAlign: 'center' }}>管理员</Radio.Button>
              <Radio.Button value="volunteer" style={{ flex: 1, textAlign: 'center' }}>志愿者</Radio.Button>
              <Radio.Button value="user" style={{ flex: 1, textAlign: 'center' }}>用户</Radio.Button>
            </Radio.Group>
          </Form.Item>
          <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input prefix={<UserOutlined />} placeholder="用户名" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>登录</Button>
          </Form.Item>
          <div style={{ textAlign: 'center' }}>
            <Link to="/register">没有账号？立即注册</Link>
          </div>
          <div style={{ marginTop: 16, padding: 12, background: '#f6f6f6', borderRadius: 6, fontSize: 12, color: '#666' }}>
            <div>测试账号：</div>
            <div>管理员：admin / 123456</div>
            <div>志愿者：volunteer1 / 123456</div>
            <div>用户：user1 / 123456</div>
          </div>
        </Form>
      </Card>
    </div>
  )
}

export default Login
