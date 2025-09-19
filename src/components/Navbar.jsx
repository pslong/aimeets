import { useState } from 'react'
import { Layout, Menu, Button, Drawer } from 'antd'
import { MenuOutlined, PlusOutlined, UserOutlined } from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'

const { Header } = Layout

const Navbar = () => {
  const [drawerVisible, setDrawerVisible] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { key: '/', label: '首页' },
    { key: '/events', label: '活动' },
    { key: '/create', label: '创建活动' },
    { key: '/profile', label: '我的' }
  ]

  const handleMenuClick = (e) => {
    navigate(e.key)
    setDrawerVisible(false)
  }

  return (
    <Header style={{ 
      background: '#fff', 
      padding: '0 16px', 
      boxShadow: '0 2px 8px #f0f1f2',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Logo */}
        <div 
          style={{ 
            fontSize: '20px', 
            fontWeight: 'bold', 
            color: '#1890ff',
            cursor: 'pointer'
          }}
          onClick={() => navigate('/')}
        >
          聚会吧
        </div>

        {/* 桌面端菜单 */}
        <div className="desktop-menu" style={{ display: 'none' }}>
          <Menu
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={handleMenuClick}
            style={{ border: 'none', background: 'transparent' }}
          />
        </div>

        {/* 移动端菜单按钮 */}
        <div className="mobile-menu">
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setDrawerVisible(true)}
            style={{ fontSize: '18px' }}
          />
        </div>

        {/* 移动端抽屉菜单 */}
        <Drawer
          title="菜单"
          placement="right"
          onClose={() => setDrawerVisible(false)}
          open={drawerVisible}
          width={250}
        >
          <Menu
            mode="vertical"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={handleMenuClick}
          />
        </Drawer>
      </div>

      <style jsx>{`
        @media (min-width: 768px) {
          .desktop-menu {
            display: block !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
    </Header>
  )
}

export default Navbar 