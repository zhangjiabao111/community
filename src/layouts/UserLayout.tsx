import React from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { TabBar } from 'antd-mobile'
import {
  AppOutline,
  MessageOutline,
  UnorderedListOutline,
  UserOutline,
} from 'antd-mobile-icons'

const tabs = [
  { key: '/user/home', title: '首页', icon: <AppOutline /> },
  { key: '/user/community', title: '社区', icon: <MessageOutline /> },
  { key: '/user/services', title: '服务', icon: <UnorderedListOutline /> },
  { key: '/user/profile', title: '我的', icon: <UserOutline /> },
]

const UserLayout: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleTabChange = (key: string) => {
    navigate(key)
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflow: 'auto', background: '#f5f5f5' }}>
        <Outlet />
      </div>
      <TabBar activeKey={location.pathname} onChange={handleTabChange} style={{ borderTop: '1px solid #eee' }}>
        {tabs.map((tab) => (
          <TabBar.Item key={tab.key} icon={tab.icon} title={tab.title} />
        ))}
      </TabBar>
    </div>
  )
}

export default UserLayout
