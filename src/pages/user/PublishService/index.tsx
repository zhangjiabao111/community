import React, { useState, useEffect } from 'react'
import { NavBar, Card, Button, Tag, FloatingBubble, Dialog, Input, TextArea, Picker, Toast, Empty } from 'antd-mobile'
import { AddOutline } from 'antd-mobile-icons'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import type { ServiceItem } from '@/types'

const serviceTypes = [
  [
    { label: '生活帮助', value: '生活帮助' },
    { label: '医疗陪护', value: '医疗陪护' },
    { label: '精神慰藉', value: '精神慰藉' },
    { label: '文体活动', value: '文体活动' },
    { label: '其他', value: '其他' },
  ],
]

const PublishService: React.FC = () => {
  const navigate = useNavigate()
  const [services, setServices] = useState<ServiceItem[]>([])
  const [showForm, setShowForm] = useState(false)
  const [typePickerVisible, setTypePickerVisible] = useState(false)
  const [selectedType, setSelectedType] = useState<string>('')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const data: any = await request.get('/services')
      setServices(data?.list || data || [])
    } catch {
      setServices([
        { id: '1', title: '需要人帮忙买菜', content: '腿脚不便，需要志愿者帮忙去菜市场买些蔬菜', userId: '1', userName: '张大爷', type: '生活帮助', status: 0, createTime: '2024-03-15 09:00' },
        { id: '2', title: '陪同去医院复查', content: '下周三需要去市中心医院做复查，希望有志愿者陪同', userId: '2', userName: '李阿姨', type: '医疗陪护', status: 1, volunteerId: 'v1', volunteerName: '小王', createTime: '2024-03-14 14:30' },
        { id: '3', title: '教我使用智能手机', content: '新买了智能手机，不太会用，希望有人教我', userId: '3', userName: '王大爷', type: '精神慰藉', status: 0, createTime: '2024-03-13 16:00' },
        { id: '4', title: '家中灯泡坏了', content: '厨房灯泡坏了，自己换不了，需要帮忙更换', userId: '4', userName: '赵奶奶', type: '生活帮助', status: 2, volunteerId: 'v2', volunteerName: '小李', createTime: '2024-03-12 11:00', finishTime: '2024-03-12 15:00' },
      ])
    }
  }

  const handlePublish = async () => {
    if (!title.trim()) {
      Toast.show({ icon: 'fail', content: '请输入标题' })
      return
    }
    if (!content.trim()) {
      Toast.show({ icon: 'fail', content: '请输入内容' })
      return
    }
    if (!selectedType) {
      Toast.show({ icon: 'fail', content: '请选择服务类型' })
      return
    }
    try {
      await request.post('/services', { title, content, type: selectedType })
    } catch {
      // mock success
    }
    Toast.show({ icon: 'success', content: '发布成功' })
    setShowForm(false)
    const newService: ServiceItem = {
      id: Date.now().toString(),
      title,
      content,
      userId: '1',
      userName: '我',
      type: selectedType,
      status: 0,
      createTime: new Date().toLocaleString('zh-CN'),
    }
    setServices((prev) => [newService, ...prev])
    setTitle('')
    setContent('')
    setSelectedType('')
  }

  const getStatusTag = (status: number) => {
    switch (status) {
      case 0:
        return <Tag color="warning">待接单</Tag>
      case 1:
        return <Tag color="primary">进行中</Tag>
      case 2:
        return <Tag color="success">已完成</Tag>
      default:
        return <Tag>{status}</Tag>
    }
  }

  const getTypeTag = (type: string) => {
    const colorMap: Record<string, string> = {
      '生活帮助': '#1677ff',
      '医疗陪护': '#ff4d4f',
      '精神慰藉': '#722ed1',
      '文体活动': '#52c41a',
      '其他': '#999',
    }
    return <Tag color={colorMap[type] || '#999'} fill="outline">{type}</Tag>
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh', paddingBottom: 60 }}>
      <NavBar onBack={() => navigate(-1)} style={{ background: '#fff' }}>
        志愿服务
      </NavBar>

      <div style={{ padding: 12 }}>
        {services.length > 0 ? (
          services.map((service) => (
            <Card key={service.id} style={{ marginBottom: 12, borderRadius: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div style={{ fontWeight: 'bold', fontSize: 15, flex: 1 }}>{service.title}</div>
                {getStatusTag(service.status)}
              </div>
              <div style={{ fontSize: 13, color: '#666', marginBottom: 8, lineHeight: 1.5 }}>
                {service.content}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#999' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {getTypeTag(service.type)}
                  <span>{service.userName}</span>
                </div>
                <span>{service.createTime}</span>
              </div>
              {service.volunteerName && (
                <div style={{ fontSize: 12, color: '#1677ff', marginTop: 6 }}>
                  志愿者: {service.volunteerName}
                </div>
              )}
            </Card>
          ))
        ) : (
          <Empty description="暂无服务" style={{ padding: '60px 0' }} />
        )}
      </div>

      <Dialog
        visible={showForm}
        title="发布服务需求"
        content={
          <div style={{ padding: '12px 0' }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 14, marginBottom: 4 }}>标题</div>
              <Input placeholder="请输入服务需求标题" value={title} onChange={setTitle} />
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 14, marginBottom: 4 }}>详细描述</div>
              <TextArea placeholder="请描述您需要的帮助..." rows={4} value={content} onChange={setContent} />
            </div>
            <div>
              <div style={{ fontSize: 14, marginBottom: 4 }}>服务类型</div>
              <Button block fill="outline" onClick={() => setTypePickerVisible(true)}>
                {selectedType || '请选择服务类型'}
              </Button>
            </div>
            <Picker
              columns={serviceTypes}
              visible={typePickerVisible}
              onClose={() => setTypePickerVisible(false)}
              onConfirm={(val) => {
                setSelectedType(val[0] as string)
                setTypePickerVisible(false)
              }}
            />
          </div>
        }
        actions={[
          [
            { key: 'cancel', text: '取消', onClick: () => { setShowForm(false); setTitle(''); setContent(''); setSelectedType('') } },
            { key: 'confirm', text: '发布', bold: true, onClick: handlePublish },
          ],
        ]}
      />

      <FloatingBubble
        style={{
          '--initial-position-bottom': '24px',
          '--initial-position-right': '24px',
          '--edge-distance': '24px',
        }}
        onClick={() => setShowForm(true)}
      >
        <AddOutline fontSize={24} />
      </FloatingBubble>
    </div>
  )
}

export default PublishService
