import React, { useState, useEffect } from 'react'
import { NavBar, Form, Input, Button, Toast, List, Card, Empty, Tag } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'
import type { HealthRecord as HealthRecordType } from '@/types'

const HealthRecord: React.FC = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [records, setRecords] = useState<HealthRecordType[]>([])
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchRecords()
  }, [])

  const fetchRecords = async () => {
    try {
      const data: any = await request.get('/health-records')
      setRecords(data?.list || data || [])
    } catch {
      setRecords([
        { id: '1', userId: '1', userName: '张大爷', bloodPressureHigh: 135, bloodPressureLow: 85, heartRate: 72, bloodSugar: 5.8, weight: 68.5, temperature: 36.5, note: '今天感觉不错', createTime: '2024-03-15 08:00' },
        { id: '2', userId: '1', userName: '张大爷', bloodPressureHigh: 140, bloodPressureLow: 90, heartRate: 78, bloodSugar: 6.2, weight: 68.8, temperature: 36.7, note: '有点头晕', createTime: '2024-03-14 08:30' },
        { id: '3', userId: '1', userName: '张大爷', bloodPressureHigh: 128, bloodPressureLow: 82, heartRate: 70, bloodSugar: 5.5, weight: 68.3, temperature: 36.4, note: '状态良好', createTime: '2024-03-13 09:00' },
      ])
    }
  }

  const handleSubmit = async () => {
    const values = form.getFieldsValue()
    if (!values.bloodPressureHigh || !values.bloodPressureLow || !values.heartRate) {
      Toast.show({ icon: 'fail', content: '请填写血压和心率' })
      return
    }
    setSubmitting(true)
    try {
      const record = {
        bloodPressureHigh: Number(values.bloodPressureHigh),
        bloodPressureLow: Number(values.bloodPressureLow),
        heartRate: Number(values.heartRate),
        bloodSugar: Number(values.bloodSugar) || 0,
        weight: Number(values.weight) || 0,
        temperature: Number(values.temperature) || 0,
        note: values.note || '',
      }
      try {
        await request.post('/health-records', record)
      } catch {
        // mock success
      }
      Toast.show({ icon: 'success', content: '记录成功' })
      form.resetFields()
      const newRecord: HealthRecordType = {
        id: Date.now().toString(),
        userId: '1',
        userName: '我',
        ...record,
        createTime: new Date().toLocaleString('zh-CN'),
      }
      setRecords((prev) => [newRecord, ...prev])
    } catch {
      Toast.show({ icon: 'fail', content: '记录失败' })
    } finally {
      setSubmitting(false)
    }
  }

  const getBloodPressureTag = (high: number, low: number) => {
    if (high >= 140 || low >= 90) return <Tag color="danger">偏高</Tag>
    if (high <= 90 || low <= 60) return <Tag color="warning">偏低</Tag>
    return <Tag color="success">正常</Tag>
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar onBack={() => navigate(-1)} style={{ background: '#fff' }}>
        健康记录
      </NavBar>

      {/* Record Form */}
      <div style={{ padding: 12 }}>
        <Card title="添加今日记录" style={{ borderRadius: 8 }}>
          <Form form={form} layout="horizontal">
            <Form.Item name="bloodPressureHigh" label="收缩压" rules={[{ required: true }]}>
              <Input type="number" placeholder="mmHg" />
            </Form.Item>
            <Form.Item name="bloodPressureLow" label="舒张压" rules={[{ required: true }]}>
              <Input type="number" placeholder="mmHg" />
            </Form.Item>
            <Form.Item name="heartRate" label="心率" rules={[{ required: true }]}>
              <Input type="number" placeholder="次/分" />
            </Form.Item>
            <Form.Item name="bloodSugar" label="血糖">
              <Input type="number" placeholder="mmol/L" />
            </Form.Item>
            <Form.Item name="weight" label="体重">
              <Input type="number" placeholder="kg" />
            </Form.Item>
            <Form.Item name="temperature" label="体温">
              <Input type="number" placeholder="℃" />
            </Form.Item>
            <Form.Item name="note" label="备注">
              <Input placeholder="今日身体状况备注" />
            </Form.Item>
          </Form>
          <Button
            block
            color="primary"
            loading={submitting}
            onClick={handleSubmit}
            style={{ marginTop: 12 }}
          >
            提交记录
          </Button>
        </Card>
      </div>

      {/* History */}
      <div style={{ padding: '0 12px 12px' }}>
        <Card title="历史记录" style={{ borderRadius: 8 }}>
          {records.length > 0 ? (
            <List>
              {records.map((record) => (
                <List.Item
                  key={record.id}
                  description={
                    <div style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                      <div>心率: {record.heartRate}次/分 · 血糖: {record.bloodSugar}mmol/L · 体温: {record.temperature}℃</div>
                      <div>体重: {record.weight}kg {record.note && `· ${record.note}`}</div>
                      <div>{record.createTime}</div>
                    </div>
                  }
                  extra={getBloodPressureTag(record.bloodPressureHigh, record.bloodPressureLow)}
                >
                  血压: {record.bloodPressureHigh}/{record.bloodPressureLow} mmHg
                </List.Item>
              ))}
            </List>
          ) : (
            <Empty description="暂无记录" />
          )}
        </Card>
      </div>
    </div>
  )
}

export default HealthRecord
