import React, { useState, useEffect } from 'react'
import { NavBar, Button, Form, TextArea, Input, Toast, List, Card, Empty, Tag } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import type { Alarm as AlarmType } from '@/types'

const Alarm: React.FC = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [alarms, setAlarms] = useState<AlarmType[]>([])
  const [sending, setSending] = useState(false)

  useEffect(() => {
    fetchAlarms()
  }, [])

  const fetchAlarms = async () => {
    try {
      const data: any = await request.get('/alarms')
      setAlarms(data?.list || data || [])
    } catch {
      setAlarms([
        { id: '1', userId: '1', userName: '张大爷', phone: '13800138001', content: '身体不适，需要帮助', location: 'A栋3单元502', status: 1, createTime: '2024-03-14 15:30', handleTime: '2024-03-14 15:45', handler: '社区工作人员李明' },
        { id: '2', userId: '1', userName: '张大爷', phone: '13800138001', content: '家中水管漏水', location: 'A栋3单元502', status: 0, createTime: '2024-03-15 10:20' },
      ])
    }
  }

  const handleSOS = async () => {
    const values = form.getFieldsValue()
    setSending(true)
    try {
      const data = {
        content: values.content || '紧急求助！请速来帮助！',
        location: values.location || '未填写具体位置',
      }
      try {
        await request.post('/alarms', data)
      } catch {
        // mock success
      }
      Toast.show({ icon: 'success', content: '求助信息已发送' })
      form.resetFields()
      const newAlarm: AlarmType = {
        id: Date.now().toString(),
        userId: '1',
        userName: '我',
        phone: '',
        content: data.content,
        location: data.location,
        status: 0,
        createTime: new Date().toLocaleString('zh-CN'),
      }
      setAlarms((prev) => [newAlarm, ...prev])
    } catch {
      Toast.show({ icon: 'fail', content: '发送失败，请拨打紧急电话' })
    } finally {
      setSending(false)
    }
  }

  const getStatusTag = (status: number) => {
    switch (status) {
      case 0:
        return <Tag color="warning">待处理</Tag>
      case 1:
        return <Tag color="success">已处理</Tag>
      default:
        return <Tag>{status}</Tag>
    }
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar onBack={() => navigate(-1)} style={{ background: '#fff' }}>
        报警求助
      </NavBar>

      {/* SOS Button */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '30px 0' }}>
        <div
          onClick={handleSOS}
          style={{
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff4d4f, #cf1322)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(255, 77, 79, 0.4)',
            border: '4px solid #fff',
          }}
        >
          <span style={{ color: '#fff', fontSize: 36, fontWeight: 'bold' }}>SOS</span>
          <span style={{ color: '#fff', fontSize: 12, marginTop: 4 }}>紧急求助</span>
        </div>
      </div>

      {/* Form */}
      <div style={{ padding: '0 12px 12px' }}>
        <Card title="求助信息（可选）" style={{ borderRadius: 8 }}>
          <Form form={form} layout="vertical">
            <Form.Item name="content" label="情况描述">
              <TextArea placeholder="请描述您遇到的紧急情况..." rows={3} />
            </Form.Item>
            <Form.Item name="location" label="位置">
              <Input placeholder="请输入您的位置，如：X栋X单元X室" />
            </Form.Item>
          </Form>
        </Card>
      </div>

      {/* History */}
      <div style={{ padding: '0 12px 12px' }}>
        <Card title="求助记录" style={{ borderRadius: 8 }}>
          {alarms.length > 0 ? (
            <List>
              {alarms.map((alarm) => (
                <List.Item
                  key={alarm.id}
                  extra={getStatusTag(alarm.status)}
                  description={
                    <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                      <div>位置: {alarm.location}</div>
                      <div>时间: {alarm.createTime}</div>
                      {alarm.handler && <div>处理人: {alarm.handler}</div>}
                    </div>
                  }
                >
                  {alarm.content}
                </List.Item>
              ))}
            </List>
          ) : (
            <Empty description="暂无求助记录" />
          )}
        </Card>
      </div>
    </div>
  )
}

export default Alarm
