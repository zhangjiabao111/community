import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, List, Tag, Progress } from 'antd'
import { CheckCircleOutlined, ClockCircleOutlined, OrderedListOutlined, StarOutlined } from '@ant-design/icons'
import request from '@/utils/request'

interface StatsData {
  totalOrders: number
  completedOrders: number
  pendingOrders: number
  totalPoints: number
  recentOrders: RecentOrder[]
  weeklyStats?: number[]
}

interface RecentOrder {
  id: string
  title: string
  status: number
  createTime: string
  type?: string
}

const statusMap: Record<number, { text: string; color: string }> = {
  0: { text: '待接单', color: 'default' },
  1: { text: '进行中', color: 'processing' },
  2: { text: '已完成', color: 'success' },
  3: { text: '已取消', color: 'error' },
}

const ServiceBoard: React.FC = () => {
  const [stats, setStats] = useState<StatsData>({
    totalOrders: 0,
    completedOrders: 0,
    pendingOrders: 0,
    totalPoints: 0,
    recentOrders: [],
    weeklyStats: [],
  })
  const [loading, setLoading] = useState(false)

  const fetchStats = async () => {
    setLoading(true)
    try {
      const res: any = await request.get('/dashboard/volunteer-stats')
      setStats({
        totalOrders: res?.totalOrders ?? 0,
        completedOrders: res?.completedOrders ?? 0,
        pendingOrders: res?.pendingOrders ?? 0,
        totalPoints: res?.totalPoints ?? 0,
        recentOrders: res?.recentOrders ?? [],
        weeklyStats: res?.weeklyStats ?? [],
      })
    } catch (error) {
      // request error handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  // Simple bar chart data
  const chartData = stats.weeklyStats?.length
    ? stats.weeklyStats
    : [3, 5, 2, 7, 4, 6, 3]
  const maxVal = Math.max(...chartData, 1)
  const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="总接单数"
              value={stats.totalOrders}
              prefix={<OrderedListOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="已完成"
              value={stats.completedOrders}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="待处理"
              value={stats.pendingOrders}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="累计积分"
              value={stats.totalPoints}
              prefix={<StarOutlined />}
              valueStyle={{ color: '#eb2f96' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} md={12}>
          <Card title="本周服务统计" loading={loading}>
            <div style={{ display: 'flex', alignItems: 'flex-end', height: 200, gap: 12, padding: '0 8px' }}>
              {chartData.map((val, index) => (
                <div key={index} style={{ flex: 1, textAlign: 'center' }}>
                  <div
                    style={{
                      height: `${(val / maxVal) * 160}px`,
                      backgroundColor: '#1890ff',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.3s',
                      minHeight: 4,
                    }}
                  />
                  <div style={{ marginTop: 8, fontSize: 12, color: '#666' }}>{weekDays[index]}</div>
                  <div style={{ fontSize: 12, color: '#1890ff', fontWeight: 'bold' }}>{val}</div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="完成率" loading={loading}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
              <Progress
                type="circle"
                percent={stats.totalOrders > 0 ? Math.round((stats.completedOrders / stats.totalOrders) * 100) : 0}
                size={160}
                format={(percent) => `${percent}%`}
              />
            </div>
          </Card>
        </Col>
      </Row>

      <Card title="最近工单" style={{ marginTop: 16 }} loading={loading}>
        <List
          dataSource={stats.recentOrders.slice(0, 5)}
          locale={{ emptyText: '暂无工单记录' }}
          renderItem={(item) => {
            const statusInfo = statusMap[item.status] || { text: '未知', color: 'default' }
            return (
              <List.Item
                actions={[
                  <Tag color={statusInfo.color} key="status">{statusInfo.text}</Tag>,
                ]}
              >
                <List.Item.Meta
                  title={item.title}
                  description={`${item.type ? `类型：${item.type} | ` : ''}时间：${item.createTime}`}
                />
              </List.Item>
            )
          }}
        />
      </Card>
    </div>
  )
}

export default ServiceBoard
