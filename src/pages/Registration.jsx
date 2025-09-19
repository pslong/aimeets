import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Card, 
  Form, 
  Input, 
  Button, 
  Typography, 
  Space,
  message,
  Spin,
  Divider
} from 'antd'
import { UserOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons'
import { mockEvents } from '../utils/mockData'

const { Title, Text } = Typography
const { TextArea } = Input

function Registration() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true)
      try {
        await new Promise(resolve => setTimeout(resolve, 500))
        const foundEvent = mockEvents.find(e => e.id === parseInt(id))
        if (foundEvent) {
          setEvent(foundEvent)
        } else {
          message.error('活动不存在')
          navigate('/')
        }
      } catch (error) {
        message.error('获取活动信息失败')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id, navigate])

  const handleSubmit = async (values) => {
    setSubmitting(true)
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const registrationData = {
        eventId: parseInt(id),
        ...values,
        registeredAt: new Date().toISOString(),
        status: event.requireApproval ? 'pending' : 'approved'
      }
      
      console.log('报名数据:', registrationData)
      
      if (event.requireApproval) {
        message.success('报名申请已提交，请等待主办方审核')
      } else {
        message.success('报名成功！期待与您相见')
      }
      
      navigate(`/events/${id}`)
    } catch (error) {
      message.error('报名失败，请重试')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    )
  }

  if (!event) {
    return null
  }

  return (
    <div style={{ padding: '16px' }}>
      <Card>
        <Title level={3} style={{ textAlign: 'center', marginBottom: '24px' }}>
          活动报名
        </Title>

        {/* 活动信息摘要 */}
        <Card 
          size="small" 
          style={{ 
            background: '#f8f9fa', 
            marginBottom: '24px',
            border: '1px solid #e9ecef'
          }}
        >
          <Title level={4} style={{ margin: 0, marginBottom: '8px' }}>
            {event.title}
          </Title>
          <Text type="secondary">{event.location}</Text>
          <br />
          <Text type="secondary">
            {event.price === 0 ? '免费活动' : `活动费用：¥${event.price}`}
          </Text>
          {event.requireApproval && (
            <>
              <br />
              <Text type="warning">此活动需要主办方审核</Text>
            </>
          )}
        </Card>

        <Divider />

        {/* 报名表单 */}
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          size="large"
        >
          <Form.Item
            label="姓名"
            name="name"
            rules={[
              { required: true, message: '请输入您的姓名' },
              { min: 2, message: '姓名至少2个字符' }
            ]}
          >
            <Input 
              prefix={<UserOutlined />}
              placeholder="请输入真实姓名"
            />
          </Form.Item>

          <Form.Item
            label="手机号"
            name="phone"
            rules={[
              { required: true, message: '请输入手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式' }
            ]}
          >
            <Input 
              prefix={<PhoneOutlined />}
              placeholder="用于活动通知和联系"
            />
          </Form.Item>

          <Form.Item
            label="邮箱"
            name="email"
            rules={[
              { type: 'email', message: '请输入正确的邮箱格式' }
            ]}
          >
            <Input 
              prefix={<MailOutlined />}
              placeholder="选填，用于发送活动资料"
            />
          </Form.Item>

          {event.requireApproval && (
            <Form.Item
              label="申请理由"
              name="reason"
              rules={[
                { required: true, message: '请简述您的参与理由' },
                { min: 10, message: '请至少输入10个字符' }
              ]}
            >
              <TextArea 
                rows={4}
                placeholder="请简述您参与此活动的理由，有助于主办方了解您的背景"
                showCount
                maxLength={200}
              />
            </Form.Item>
          )}

          <Form.Item
            label="备注"
            name="note"
          >
            <TextArea 
              rows={3}
              placeholder="有什么想对主办方说的吗？（选填）"
              showCount
              maxLength={100}
            />
          </Form.Item>

          <Form.Item style={{ marginTop: '32px' }}>
            <Space style={{ width: '100%', justifyContent: 'center' }} size="middle">
              <Button 
                size="large"
                onClick={() => navigate(`/events/${id}`)}
              >
                返回活动
              </Button>
              <Button 
                type="primary" 
                htmlType="submit"
                loading={submitting}
                size="large"
                style={{ minWidth: '120px' }}
              >
                {event.requireApproval ? '提交申请' : '确认报名'}
              </Button>
            </Space>
          </Form.Item>
        </Form>

        {/* 温馨提示 */}
        <Card 
          size="small" 
          title="温馨提示" 
          style={{ 
            marginTop: '24px',
            background: '#f6ffed',
            border: '1px solid #b7eb8f'
          }}
        >
          <Text style={{ fontSize: '12px', color: '#666' }}>
            • 请确保填写的联系方式准确无误，以便主办方联系您
            <br />
            • 报名成功后，如需取消请提前联系主办方
            <br />
            • 活动当天请准时到达，并携带有效身份证件
            <br />
            {event.price > 0 && '• 付费活动报名成功后将跳转至支付页面'}
          </Text>
        </Card>
      </Card>
    </div>
  )
}

export default Registration 