import { Button, Card, Row, Col, Typography, Space } from 'antd'
import { PlusOutlined, CalendarOutlined, EnvironmentOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Title, Paragraph } = Typography

const Home = () => {
  const navigate = useNavigate()

  // 模拟热门活动数据
  const featuredEvents = [
    {
      id: 1,
      title: '前端技术分享会',
      description: '探讨最新的React和Vue技术趋势',
      date: '2024-01-20',
      location: '北京·中关村',
      attendees: 45,
      price: 0
    },
    {
      id: 2,
      title: '创业者聚会',
      description: '连接创业者，分享经验和资源',
      date: '2024-01-25',
      location: '上海·陆家嘴',
      attendees: 32,
      price: 50
    },
    {
      id: 3,
      title: '摄影爱好者外拍',
      description: '一起去公园拍摄春天的美景',
      date: '2024-01-28',
      location: '深圳·莲花山公园',
      attendees: 18,
      price: 0
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <div style={{ 
        textAlign: 'center', 
        padding: '60px 0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: '12px',
        marginBottom: '40px'
      }}>
        <Title level={1} style={{ color: 'white', marginBottom: '16px' }}>
          发现精彩活动，连接有趣的人
        </Title>
        <Paragraph style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px' }}>
          轻松创建和参与各种活动，让生活更加丰富多彩
        </Paragraph>
        <Space size="large">
          <Button 
            type="primary" 
            size="large" 
            icon={<PlusOutlined />}
            onClick={() => navigate('/create')}
            style={{ height: '48px', fontSize: '16px', padding: '0 32px' }}
          >
            创建活动
          </Button>
          <Button 
            size="large"
            onClick={() => navigate('/events')}
            style={{ 
              height: '48px', 
              fontSize: '16px', 
              padding: '0 32px',
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white'
            }}
          >
            浏览活动
          </Button>
        </Space>
      </div>

      {/* 热门活动 */}
      <div style={{ marginBottom: '40px' }}>
        <Title level={2} style={{ marginBottom: '24px' }}>
          热门活动
        </Title>
        <Row gutter={[16, 16]}>
          {featuredEvents.map(event => (
            <Col xs={24} sm={12} lg={8} key={event.id}>
              <Card
                hoverable
                cover={
                  <div style={{ 
                    height: '200px', 
                    background: `linear-gradient(45deg, #${Math.floor(Math.random()*16777215).toString(16)} 0%, #${Math.floor(Math.random()*16777215).toString(16)} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}>
                    {event.title}
                  </div>
                }
                onClick={() => navigate(`/event/${event.id}`)}
              >
                <Card.Meta
                  title={event.title}
                  description={
                    <div>
                      <Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: '12px' }}>
                        {event.description}
                      </Paragraph>
                      <div style={{ fontSize: '14px', color: '#666' }}>
                        <div style={{ marginBottom: '4px' }}>
                          <CalendarOutlined /> {event.date}
                        </div>
                        <div style={{ marginBottom: '4px' }}>
                          <EnvironmentOutlined /> {event.location}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>{event.attendees}人参加</span>
                          <span style={{ color: event.price === 0 ? '#52c41a' : '#1890ff', fontWeight: 'bold' }}>
                            {event.price === 0 ? '免费' : `¥${event.price}`}
                          </span>
                        </div>
                      </div>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* 功能特色 */}
      <div style={{ marginBottom: '40px' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: '40px' }}>
          为什么选择聚会吧？
        </Title>
        <Row gutter={[32, 32]}>
          <Col xs={24} md={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '48px', 
                color: '#1890ff', 
                marginBottom: '16px' 
              }}>
                📱
              </div>
              <Title level={4}>移动端优化</Title>
              <Paragraph>专为手机设计的界面，随时随地管理活动</Paragraph>
            </div>
          </Col>
          <Col xs={24} md={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '48px', 
                color: '#52c41a', 
                marginBottom: '16px' 
              }}>
                💰
              </div>
              <Title level={4}>微信支付</Title>
              <Paragraph>支持微信支付，付费活动轻松搞定</Paragraph>
            </div>
          </Col>
          <Col xs={24} md={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '48px', 
                color: '#faad14', 
                marginBottom: '16px' 
              }}>
                📋
              </div>
              <Title level={4}>智能筛选</Title>
              <Paragraph>自定义问卷，精准筛选参与者</Paragraph>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default Home 