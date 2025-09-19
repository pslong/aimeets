import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from './components/Header'
import EventList from './pages/EventList'
import EventDetail from './pages/EventDetail'
import CreateEvent from './pages/CreateEvent'
import Registration from './pages/Registration'
import Profile from './pages/Profile'
import './App.css'

function App() {
  console.log('App component rendering')
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50"
    >
      <Header />
      <main className="w-full">
        <Routes>
          <Route path="/" element={<EventList />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/create" element={<CreateEvent />} />
          <Route path="/events/:id/register" element={<Registration />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </motion.div>
  )
}

export default App 