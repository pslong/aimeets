import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign, 
  FileText, 
  Clock, 
  Image as ImageIcon,
  Star,
  ArrowRight,
  ChevronDown
} from 'lucide-react'

function CreateEvent() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    capacity: '',
    price: '',
    type: 'tech',
    requireApproval: false,
    image: null
  })

  const eventTypes = [
    { id: 'tech', name: '技术交流', icon: '💻', color: 'from-blue-500 to-indigo-600' },
    { id: 'business', name: '商业活动', icon: '💼', color: 'from-purple-500 to-pink-600' },
    { id: 'hobby', name: '兴趣爱好', icon: '🎨', color: 'from-green-500 to-teal-600' },
    { id: 'health', name: '健康生活', icon: '🧘', color: 'from-yellow-500 to-orange-600' }
  ]

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 这里应该调用实际的API
      console.log('创建活动:', formData)
      
      // 成功后跳转到活动详情页
      navigate('/')
    } catch (error) {
      console.error('创建活动失败:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                创建精彩
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  活动
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                分享你的想法，连接志同道合的人
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 表单区域 */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="p-8 md:p-12">
            <div className="grid gap-8">
              {/* 基本信息 */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">基本信息</h2>
                </div>

                {/* 活动标题 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    活动标题 *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="给你的活动起个吸引人的名字..."
                    className="w-full px-4 py-4 text-lg border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                {/* 活动类型 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    活动类型 *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {eventTypes.map((type) => (
                      <motion.button
                        key={type.id}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setFormData(prev => ({ ...prev, type: type.id }))}
                        className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                          formData.type === type.id
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-2">{type.icon}</div>
                          <div className="text-sm font-medium text-gray-900">{type.name}</div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* 活动描述 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    活动描述 *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="详细描述你的活动内容、目的和亮点..."
                    className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none"
                    required
                  />
                </div>
              </div>

              {/* 时间地点 */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">时间地点</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* 开始时间 */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      开始时间 *
                    </label>
                    <input
                      type="datetime-local"
                      name="startTime"
                      value={formData.startTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </div>

                  {/* 结束时间 */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      结束时间 *
                    </label>
                    <input
                      type="datetime-local"
                      name="endTime"
                      value={formData.endTime}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </div>
                </div>

                {/* 活动地点 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    活动地点 *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="输入具体地址或线上链接..."
                      className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* 参与设置 */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">参与设置</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* 参与人数 */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      参与人数限制
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleInputChange}
                      placeholder="不限制请留空"
                      min="1"
                      className="w-full px-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  {/* 活动价格 */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      活动价格 (¥)
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        placeholder="0"
                        min="0"
                        step="0.01"
                        className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>

                {/* 审核设置 */}
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl">
                  <input
                    type="checkbox"
                    name="requireApproval"
                    checked={formData.requireApproval}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                  />
                  <div>
                    <label className="text-sm font-medium text-gray-900">
                      需要审核报名
                    </label>
                    <p className="text-sm text-gray-600">
                      开启后，参与者需要等待您的审核才能参加活动
                    </p>
                  </div>
                </div>
              </div>

              {/* 提交按钮 */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-100">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/')}
                  className="flex-1 bg-white text-gray-700 font-medium px-8 py-4 rounded-2xl border border-gray-200 hover:bg-gray-50 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  取消
                </motion.button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Star className="w-5 h-5" />
                      <span>创建活动</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </form>
        </motion.div>
      </section>
    </div>
  )
}

export default CreateEvent 