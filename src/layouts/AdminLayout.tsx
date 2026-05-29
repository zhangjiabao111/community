import React, { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, theme } from 'antd'
import {
  UserOutlined,
  NotificationOutlined,
  CommentOutlined,
  StopOutlined,
  AppstoreOutlined,
  MessageOutlined,
  ReadOutlined,
  FileTextOutlined,
  PictureOutlined,
  AlertOutlined,
  CustomerServiceOutlined,
  GiftOutlined,
  SwapOutlined,
  HeartOutlined,
  PlayCircleOutlined,
  DashboardOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons'
import { useAuthStore } from '@/store/useAuthStore'

const { Header, Sider, Content } = Layout

const menuItems = [
  { key: '/admin/dashboard', icon: <DashboardOutlined />, label: '工作台' },
  { key: '/admin/users', icon: <UserOutlined />, label: '用户管理' },
  { key: '/admin/notices', icon: <NotificationOutlined />, label: '公告管理' },
  { key: '/admin/community', icon: <CommentOutlined />, label: '社区交流' },
  { key: '/admin/sensitive-words', icon: <StopOutlined />, label: '敏感词管理' },
  { key: '/admin/modules', icon: <AppstoreOutlined />, label: '模块管理' },
  { key: '/admin/message-reply', icon: <MessageOutlined />, label: '消息回复管理' },
  { key: '/admin/news', icon: <ReadOutlined />, label: '社区新闻' },
  { key: '/admin/message-board', icon: <FileTextOutlined />, label: '留言板信息' },
  { key: '/admin/banners', icon: <PictureOutlined />, label: '首页图片管理' },
  { key: '/admin/alarms', icon: <AlertOutlined />, label: '报警处理' },
  { key: '/admin/help-service', icon: <CustomerServiceOutlined />, label: '帮助服务信息' },
  { key: '/admin/points-goods', icon: <GiftOutlined />, label: '积分物品上架' },
  { key: '/admin/volunteer-exchange', icon: <SwapOutlined />, label: '志愿者积分兑换' },
  { key: '/admin/health-record', icon: <HeartOutlined />, label: '健康记录' },
  { key: '/admin/fitness-course', icon: <PlayCircleOutlined />, label: '健身养生课程' },
]

const AdminLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { userInfo, logout } = useAuthStore()
  const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken()

  const handleMenuClick = (e: any) => {
    navigate(e.key)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const dropdownItems = {
    items: [
      { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', onClick: handleLogout },
    ],
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed} width={220}>
        <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: collapsed ? 14 : 18, fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {collapsed ? '养老' : '社区养老互助系统'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 24px', background: colorBgContainer, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
            onClick: () => setCollapsed(!collapsed),
            style: { fontSize: 18, cursor: 'pointer' },
          })}
          <Dropdown menu={dropdownItems}>
            <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar icon={<UserOutlined />} />
              <span>{userInfo?.name || '管理员'}</span>
            </div>
          </Dropdown>
        </Header>
        <Content style={{ margin: 24, padding: 24, background: colorBgContainer, borderRadius: borderRadiusLG, overflow: 'auto' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default AdminLayout
