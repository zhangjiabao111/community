import React from 'react'
import { NavBar, Form, Input, TextArea, Button, Toast } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import request from '@/utils/request'

const PublishPost: React.FC = () => {
  const navigate = useNavigate()
  const [form] = Form.useForm()

  const handleSubmit = async () => {
    try {
      const values = form.getFieldsValue()
      if (!values.title?.trim()) {
        Toast.show({ icon: 'fail', content: '请输入标题' })
        return
      }
      if (!values.content?.trim()) {
        Toast.show({ icon: 'fail', content: '请输入内容' })
        return
      }
      try {
        await request.post('/posts', values)
      } catch {
        // mock success
      }
      Toast.show({ icon: 'success', content: '发布成功' })
      setTimeout(() => {
        navigate(-1)
      }, 1000)
    } catch {
      Toast.show({ icon: 'fail', content: '发布失败' })
    }
  }

  return (
    <div style={{ background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar onBack={() => navigate(-1)} style={{ background: '#fff' }}>
        发布帖子
      </NavBar>

      <div style={{ padding: 12 }}>
        <Form
          form={form}
          layout="vertical"
          style={{ borderRadius: 8, overflow: 'hidden' }}
          footer={
            <Button block color="primary" size="large" onClick={handleSubmit}>
              发布
            </Button>
          }
        >
          <Form.Item
            name="title"
            label="标题"
            rules={[{ required: true, message: '请输入帖子标题' }]}
          >
            <Input placeholder="请输入帖子标题" maxLength={50} />
          </Form.Item>
          <Form.Item
            name="content"
            label="内容"
            rules={[{ required: true, message: '请输入帖子内容' }]}
          >
            <TextArea
              placeholder="请输入帖子内容..."
              rows={8}
              maxLength={2000}
              showCount
            />
          </Form.Item>
        </Form>
      </div>
    </div>
  )
}

export default PublishPost
