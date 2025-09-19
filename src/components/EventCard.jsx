import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Users, Star, Clock, ArrowRight } from 'lucide-react'
import dayjs from 'dayjs'

function EventCard({ event, index = 0 }) {
  const navigate = useNavigate()

  const handleCardClick = () => {
    navigate(`/events/${event.id}`)
  }

  const handleRegisterClick = (e) => {
    e.stopPropagation()
    navigate(`/events/${event.id}/register`)
  }

  const formatDate = (dateString) => {
    return dayjs(dateString).format('MM月DD日 HH:mm')
  }

  const getEventTypeColor = (type) => {
    const colors = {
      tech: 'from-blue-500 to-indigo-600',
      business: 'from-purple-500 to-pink-600',
      hobby: 'from-green-500 to-teal-600',
      health: 'from-yellow-500 to-orange-600',
      default: 'from-gray-500 to-gray-600'
    }
    return colors[type] || colors.default
  }

  const getEventTypeEmoji = (type) => {
    const emojis = {
      tech: '💻',
      business: '💼',
      hobby: '🎨',
      health: '🧘',
      default: '📅'
    }
    return emojis[type] || emojis.default
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 group"
      onClick={handleCardClick}
    >
      {/* 活动封面 */}
      <div className="relative h-56 overflow-hidden">
        {event.image ? (
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${getEventTypeColor(event.type)} flex items-center justify-center relative`}>
            <div className="text-white text-8xl opacity-90">
              {getEventTypeEmoji(event.type)}
            </div>
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        )}
        
        {/* 顶部标签 */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          {event.requireApproval && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
              <Clock className="w-3 h-3 mr-1" />
              需审核
            </span>
          )}
          <div className="flex-1"></div>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            event.price === 0 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-blue-100 text-blue-800 border border-blue-200'
          }`}>
            {event.price === 0 ? (
              <>
                <Star className="w-3 h-3 mr-1" />
                免费
              </>
            ) : (
              `¥${event.price}`
            )}
          </span>
        </div>
      </div>

      {/* 活动信息 */}
      <div className="p-6">
        {/* 活动标题 */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-200">
          {event.title}
        </h3>

        {/* 活动详情 */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center text-gray-600">
            <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center mr-3">
              <Calendar className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">{formatDate(event.startTime)}</div>
              <div className="text-xs text-gray-500">活动时间</div>
            </div>
          </div>

          <div className="flex items-center text-gray-600">
            <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center mr-3">
              <MapPin className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900 truncate">{event.location}</div>
              <div className="text-xs text-gray-500">活动地点</div>
            </div>
          </div>

          <div className="flex items-center text-gray-600">
            <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center mr-3">
              <Users className="w-4 h-4 text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">
                {event.registeredCount || 0} / {event.capacity || '∞'} 人
              </div>
              <div className="text-xs text-gray-500">参与人数</div>
            </div>
            {/* 参与度进度条 */}
            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                style={{ 
                  width: `${Math.min((event.registeredCount / event.capacity) * 100, 100)}%` 
                }}
              />
            </div>
          </div>
        </div>

        {/* 活动描述 */}
        {event.description && (
          <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
            {event.description}
          </p>
        )}

        {/* 底部信息 */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {/* 主办方信息 */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
              {event.organizer.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">{event.organizer}</div>
              <div className="text-xs text-gray-500">主办方</div>
            </div>
          </div>

          {/* 查看详情按钮 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRegisterClick}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-4 py-2 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <span>立即报名</span>
            <ArrowRight size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default EventCard 