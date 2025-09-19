import { useState } from 'react'
import { Card, Form, Input, Button, Typography, Space, message } from 'antd'
import { UserOutlined, LockOutlined, WechatOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Title, Text } = Typography

const Login = () => {
  const [loading, setLoading] = useState(false)
  const [wechatLoading, setWechatLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (values) => {
    setLoading(true)
    try {
      // 模拟登录API调用
      console.log('登录信息:', values)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      message.success('登录成功！')
      navigate('/')
    } catch (error) {
      message.error('登录失败，请检查用户名和密码')
    } finally {
      setLoading(false)
    }
  }

  const handleWechatLogin = async () => {
    setWechatLoading(true)
    try {
      // 模拟微信登录
      await new Promise(resolve => setTimeout(resolve, 1500))
      message.success('微信登录成功！')
      navigate('/')
    } catch (error) {
      message.error('微信登录失败')
    } finally {
      setWechatLoading(false)
    }
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '60vh',
      padding: '20px'
    }}>
      <Card style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Title level={2}>登录聚会吧</Title>
          <Text type="secondary">连接精彩活动，遇见有趣的人</Text>
        </div>

        <Form
          layout="vertical"
          onFinish={handleLogin}
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名或手机号' }]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="用户名或手机号" 
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password 
              prefix={<LockOutlined />} 
              placeholder="密码" 
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              block
              style={{ height: '48px' }}
            >
              登录
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center', margin: '24px 0' }}>
          <Text type="secondary">或</Text>
        </div>

        <Button 
          icon={<WechatOutlined />}
          loading={wechatLoading}
          onClick={handleWechatLogin}
          block
          style={{ 
            height: '48px',
            background: '#07c160',
            borderColor: '#07c160',
            color: 'white'
          }}
        >
          微信一键登录
        </Button>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Space>
            <Text type="secondary">还没有账号？</Text>
            <Button type="link" style={{ padding: 0 }}>
              立即注册
            </Button>
          </Space>
        </div>
      </Card>
    </div>
  )
}

export default Login 