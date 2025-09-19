import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Card, 
  Button, 
  Typography, 
  Space, 
  Tag, 
  Divider, 
  Avatar,
  Spin,
  message
} from 'antd'
import { 
  CalendarOutlined, 
  EnvironmentOutlined, 
  UserOutlined,
  ShareAltOutlined,
  HeartOutlined
} from '@ant-design/icons'
import dayjs from 'dayjs'
import { mockEvents } from '../utils/mockData'

const { Title, Paragraph, Text } = Typography

function EventDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true)
      try {
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 500))
        const foundEvent = mockEvents.find(e => e.id === parseInt(id))
        if (foundEvent) {
          setEvent(foundEvent)
        } else {
          message.error('活动不存在')
          navigate('/')
        }
      } catch (error) {
        message.error('获取活动详情失败')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id, navigate])

  const handleRegister = () => {
    navigate(`/events/${id}/register`)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href
      })
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(window.location.href)
      message.success('链接已复制到剪贴板')
    }
  }

  const formatDate = (dateString) => {
    return dayjs(dateString).format('YYYY年MM月DD日 HH:mm')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'green'
      case 'full': return 'red'
      case 'ended': return 'gray'
      default: return 'default'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return '报名中'
      case 'full': return '已满员'
      case 'ended': return '已结束'
      default: return '未知状态'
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
        {/* 活动封面 */}
        {event.image && (
          <img 
            src={event.image} 
            alt={event.title}
            style={{ 
              width: '100%', 
              height: '250px', 
              objectFit: 'cover',
              borderRadius: '8px',
              marginBottom: '16px'
            }}
          />
        )}

        {/* 活动标题和状态 */}
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Title level={3} style={{ margin: 0, flex: 1 }}>
              {event.title}
            </Title>
            <Tag color={getStatusColor(event.status)}>
              {getStatusText(event.status)}
            </Tag>
          </div>

          {/* 价格标签 */}
          <div>
            {event.price === 0 ? (
              <Tag color="green" style={{ fontSize: '14px', padding: '4px 8px' }}>
                免费
              </Tag>
            ) : (
              <Tag color="red" style={{ fontSize: '14px', padding: '4px 8px' }}>
                ¥{event.price}
              </Tag>
            )}
            {event.requireApproval && (
              <Tag color="orange" style={{ marginLeft: '8px' }}>
                需要审核
              </Tag>
            )}
          </div>
        </Space>

        <Divider />

        {/* 活动信息 */}
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <div>
            <Space>
              <CalendarOutlined style={{ color: '#1890ff' }} />
              <Text strong>活动时间</Text>
            </Space>
            <div style={{ marginLeft: '24px', marginTop: '4px' }}>
              <Text>{formatDate(event.startTime)}</Text>
              <br />
              <Text type="secondary">至 {formatDate(event.endTime)}</Text>
            </div>
          </div>

          <div>
            <Space>
              <EnvironmentOutlined style={{ color: '#52c41a' }} />
              <Text strong>活动地点</Text>
            </Space>
            <div style={{ marginLeft: '24px', marginTop: '4px' }}>
              <Text>{event.location}</Text>
            </div>
          </div>

          <div>
            <Space>
              <UserOutlined style={{ color: '#faad14' }} />
              <Text strong>参与人数</Text>
            </Space>
            <div style={{ marginLeft: '24px', marginTop: '4px' }}>
              <Text>
                {event.registeredCount}/{event.capacity || '无限制'} 人
              </Text>
            </div>
          </div>

          <div>
            <Space>
              <Avatar size="small" style={{ backgroundColor: '#1890ff' }}>
                {event.organizer.charAt(0)}
              </Avatar>
              <Text strong>主办方</Text>
            </Space>
            <div style={{ marginLeft: '24px', marginTop: '4px' }}>
              <Text>{event.organizer}</Text>
            </div>
          </div>
        </Space>

        <Divider />

        {/* 活动描述 */}
        <div>
          <Title level={4}>活动详情</Title>
          <Paragraph style={{ fontSize: '14px', lineHeight: '1.6' }}>
            {event.description}
          </Paragraph>
        </div>

        {/* 操作按钮 */}
        <div style={{ 
          position: 'sticky', 
          bottom: 0, 
          background: 'white', 
          padding: '16px 0',
          borderTop: '1px solid #f0f0f0',
          marginTop: '24px'
        }}>
          <Space style={{ width: '100%' }} size="middle">
            <Button 
              icon={<ShareAltOutlined />}
              onClick={handleShare}
            >
              分享
            </Button>
            <Button 
              icon={<HeartOutlined />}
              type="text"
            >
              收藏
            </Button>
            <Button 
              type="primary" 
              size="large"
              onClick={handleRegister}
              disabled={event.status === 'full' || event.status === 'ended'}
              style={{ flex: 1 }}
            >
              {event.status === 'full' ? '已满员' : 
               event.status === 'ended' ? '已结束' : 
               event.price === 0 ? '免费报名' : `¥${event.price} 立即报名`}
            </Button>
          </Space>
        </div>
      </Card>
    </div>
  )
}

export default EventDetail 