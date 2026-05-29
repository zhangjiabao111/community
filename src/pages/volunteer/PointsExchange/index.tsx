import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Button, message, Popconfirm, Tag } from 'antd'
import request from '@/utils/request'
import { useAuthStore } from '@/store/useAuthStore'

interface GoodsItem {
  id: string
  name: string
  description: string
  image: string
  points: number
  stock: number
  status: number
}

const PointsExchange: React.FC = () => {
  const { userInfo, setUserInfo } = useAuthStore()
  const [goodsList, setGoodsList] = useState<GoodsItem[]>([])
  const [loading, setLoading] = useState(false)

  const fetchGoods = async () => {
    setLoading(true)
    try {
      const res: any = await request.get('/points-goods')
      setGoodsList(Array.isArray(res) ? res : res?.list || [])
    } catch (error) {
      // request error handled by interceptor
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGoods()
  }, [])

  const handleExchange = async (goods: GoodsItem) => {
    if ((userInfo?.points ?? 0) < goods.points) {
      message.warning('积分不足，无法兑换')
      return
    }
    try {
      await request.post('/exchange-records', { goodsId: goods.id })
      message.success('兑换成功')
      // Update local points
      if (userInfo) {
        setUserInfo({ ...userInfo, points: (userInfo.points ?? 0) - goods.points })
      }
      fetchGoods()
    } catch (error) {
      // request error handled by interceptor
    }
  }

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <span style={{ fontSize: 16 }}>
          当前积分：<strong style={{ color: '#1890ff', fontSize: 20 }}>{userInfo?.points ?? 0}</strong>
        </span>
      </Card>
      <Row gutter={[16, 16]}>
        {goodsList.map((goods) => (
          <Col xs={24} sm={12} md={8} lg={6} key={goods.id}>
            <Card
              hoverable
              loading={loading}
              cover={
                <img
                  alt={goods.name}
                  src={goods.image || 'https://via.placeholder.com/300x200?text=商品图片'}
                  style={{ height: 200, objectFit: 'cover' }}
                />
              }
            >
              <Card.Meta
                title={goods.name}
                description={
                  <div>
                    <p style={{ margin: '8px 0' }}>
                      所需积分：<Tag color="orange">{goods.points}</Tag>
                    </p>
                    <p style={{ margin: '8px 0' }}>
                      库存：{goods.stock > 0 ? goods.stock : <span style={{ color: '#ff4d4f' }}>已售罄</span>}
                    </p>
                  </div>
                }
              />
              <div style={{ marginTop: 12 }}>
                <Popconfirm
                  title="确认兑换"
                  description={`确定要花费 ${goods.points} 积分兑换「${goods.name}」吗？`}
                  onConfirm={() => handleExchange(goods)}
                  okText="确认"
                  cancelText="取消"
                >
                  <Button
                    type="primary"
                    block
                    disabled={goods.stock <= 0 || (userInfo?.points ?? 0) < goods.points}
                  >
                    {goods.stock <= 0 ? '已售罄' : '立即兑换'}
                  </Button>
                </Popconfirm>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
      {goodsList.length === 0 && !loading && (
        <Card>
          <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>暂无可兑换商品</div>
        </Card>
      )}
    </div>
  )
}

export default PointsExchange
