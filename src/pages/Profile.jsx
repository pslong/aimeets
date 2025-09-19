import React, { useState, useEffect } from 'react'
import { 
  Card, 
  Avatar, 
  Typography, 
  Tabs, 
  List, 
  Button, 
  Space,
  Tag,
  Empty,
  Divider
} from 'antd'
import { 
  UserOutlined, 
  CalendarOutlined, 
  EnvironmentOutlined,
  EditOutlined,
  PhoneOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import { mockUser, mockEvents, mockRegistrations } from '../utils/mockData'

const { Title, Text } = Typography
const { TabPane } = Tabs

function Profile() {
  const [user, setUser] = useState(null)
  const [registeredEvents, setRegisteredEvents] = useState([])
  const [createdEvents, setCreatedEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true)
      try {
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 500))
        
        setUser(mockUser)
        
        // 获取用户报名的活动
        const userRegistrations = mockRegistrations.filter(reg => reg.userId === mockUser.id)
        const userRegisteredEvents = mockEvents.filter(event => 
          userRegistrations.some(reg => reg.eventId === event.id)
        )
        setRegisteredEvents(userRegisteredEvents)
        
        // 获取用户创建的活动
        const userCreatedEvents = mockEvents.filter(event => 
          mockUser.createdEvents.includes(event.id)
        )
        setCreatedEvents(userCreatedEvents)
        
      } catch (error) {
        console.error('获取用户数据失败:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [])

  const formatDate = (dateString) => {
    return dayjs(dateString).format('MM月DD日 HH:mm')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'green'
      case 'pending': return 'orange'
      case 'rejected': return 'red'
      default: return 'default'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return '已通过'
      case 'pending': return '待审核'
      case 'rejected': return '已拒绝'
      default: return '未知'
    }
  }

  const renderEventItem = (event, showStatus = false) => (
    <List.Item
      key={event.id}
      actions={[
        <Button 
          type="link" 
          onClick={() => navigate(`/events/${event.id}`)}
        >
          查看详情
        </Button>
      ]}
    >
      <List.Item.Meta
        avatar={
          <div style={{ 
            width: 60, 
            height: 60, 
            borderRadius: '8px',
            overflow: 'hidden',
            background: '#f0f0f0'
          }}>
            {event.image ? (
              <img 
                src={event.image} 
                alt={event.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ 
                width: '100%', 
                height: '100%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#999'
              }}>
                <CalendarOutlined />
              </div>
            )}
          </div>
        }
        title={
          <div>
            <Text strong>{event.title}</Text>
            {showStatus && (
              <Tag color={getStatusColor('approved')} style={{ marginLeft: '8px' }}>
                {getStatusText('approved')}
              </Tag>
            )}
          </div>
        }
        description={
          <Space direction="vertical" size="small">
            <Space>
              <CalendarOutlined style={{ color: '#1890ff' }} />
              <Text type="secondary">{formatDate(event.startTime)}</Text>
            </Space>
            <Space>
              <EnvironmentOutlined style={{ color: '#52c41a' }} />
              <Text type="secondary">{event.location}</Text>
            </Space>
            <Space>
              {event.price === 0 ? (
                <Tag color="green">免费</Tag>
              ) : (
                <Tag color="red">¥{event.price}</Tag>
              )}
              <Text type="secondary">
                {event.registeredCount}/{event.capacity || '∞'} 人
              </Text>
            </Space>
          </Space>
        }
      />
    </List.Item>
  )

  if (loading) {
    return (
      <div className="loading-container">
        <div>加载中...</div>
      </div>
    )
  }

  return (
    <div style={{ padding: '16px' }}>
      {/* 用户信息卡片 */}
      <Card style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
          <Avatar 
            size={80} 
            src={user.avatar}
            icon={<UserOutlined />}
            style={{ marginRight: '16px' }}
          />
          <div style={{ flex: 1 }}>
            <Title level={3} style={{ margin: 0, marginBottom: '8px' }}>
              {user.name}
            </Title>
            <Space direction="vertical" size="small">
              <Space>
                <PhoneOutlined style={{ color: '#1890ff' }} />
                <Text type="secondary">{user.phone}</Text>
              </Space>
            </Space>
          </div>
          <Button 
            type="primary" 
            icon={<EditOutlined />}
            onClick={() => {
              // TODO: 实现编辑个人信息功能
              console.log('编辑个人信息')
            }}
          >
            编辑
          </Button>
        </div>

        <Divider />

        {/* 统计信息 */}
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
              {registeredEvents.length}
            </Title>
            <Text type="secondary">参与活动</Text>
          </div>
          <div>
            <Title level={4} style={{ margin: 0, color: '#52c41a' }}>
              {createdEvents.length}
            </Title>
            <Text type="secondary">创建活动</Text>
          </div>
          <div>
            <Title level={4} style={{ margin: 0, color: '#faad14' }}>
              0
            </Title>
            <Text type="secondary">收藏活动</Text>
          </div>
        </div>
      </Card>

      {/* 活动标签页 */}
      <Card>
        <Tabs defaultActiveKey="registered" size="large">
          <TabPane tab="我的报名" key="registered">
            {registeredEvents.length === 0 ? (
              <Empty 
                description="暂无报名活动"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              >
                <Button 
                  type="primary"
                  onClick={() => navigate('/')}
                >
                  去发现活动
                </Button>
              </Empty>
            ) : (
              <List
                itemLayout="vertical"
                dataSource={registeredEvents}
                renderItem={(event) => renderEventItem(event, true)}
              />
            )}
          </TabPane>

          <TabPane tab="我的创建" key="created">
            {createdEvents.length === 0 ? (
              <Empty 
                description="暂无创建活动"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              >
                <Button 
                  type="primary"
                  onClick={() => navigate('/create')}
                >
                  创建活动
                </Button>
              </Empty>
            ) : (
              <List
                itemLayout="vertical"
                dataSource={createdEvents}
                renderItem={(event) => renderEventItem(event)}
              />
            )}
          </TabPane>

          <TabPane tab="我的收藏" key="favorites">
            <Empty 
              description="暂无收藏活动"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <Button 
                type="primary"
                onClick={() => navigate('/')}
              >
                去发现活动
              </Button>
            </Empty>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  )
}

export default Profile 