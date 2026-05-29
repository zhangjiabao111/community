import React, { useState } from 'react'
import { Card, Statistic, Row, Col, List, Tag, Space } from 'antd'
import { UserOutlined, FileTextOutlined, AlertOutlined, CustomerServiceOutlined } from '@ant-design/icons'

const Dashboard: React.FC = () => {
  const [stats] = useState<any>({
    totalUsers: 128,
    totalPosts: 356,
    pendingAlarms: 5,
    totalServices: 42,
  })
  const [activities] = useState<any[]>([
    { id: 1, content: '用户张三发布了新帖子', time: '2024-01-15 10:30:00', type: 'post' },
    { id: 2, content: '李四触发了健康报警', time: '2024-01-15 09:20:00', type: 'alarm' },
    { id: 3, content: '新用户王五完成注册', time: '2024-01-15 08:15:00', type: 'user' },
    { id: 4, content: '志愿者赵六完成了上门服务', time: '2024-01-14 16:00:00', type: 'service' },
    { id: 5, content: '管理员发布了系统公告', time: '2024-01-14 14:30:00', type: 'notice' },
    { id: 6, content: '用户孙七预约了健康体检', time: '2024-01-14 11:00:00', type: 'service' },
  ])
  const loading = false

const getTagColor = (type: string) => {
    const map: Record<string, string> = {
      post: 'blue',
      alarm: 'red',
      user: 'green',
      service: 'purple',
      notice: 'orange',
    }
    return map[type] || 'default'
  }

  const getTagText = (type: string) => {
    const map: Record<string, string> = {
      post: '社区',
      alarm: '报警',
      user: '用户',
      service: '服务',
      notice: '公告',
    }
    return map[type] || '其他'
  }

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="用户总数"
              value={stats.totalUsers}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="帖子总数"
              value={stats.totalPosts}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="待处理报警"
              value={stats.pendingAlarms}
              prefix={<AlertOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="服务总数"
              value={stats.totalServices}
              prefix={<CustomerServiceOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="最近动态">
        <List
          loading={loading}
          dataSource={activities}
          renderItem={(item: any) => (
            <List.Item>
              <Space>
                <Tag color={getTagColor(item.type)}>{getTagText(item.type)}</Tag>
                <span>{item.content}</span>
              </Space>
              <span style={{ color: '#999' }}>{item.time}</span>
            </List.Item>
          )}
        />
      </Card>
    </div>
  )
}

export default Dashboard
