import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import axios from 'axios'
import Dashboard from './pages/Dashboard'
import ManageFoods from './pages/ManageFoods'
import ManageOrders from './pages/ManageOrders'
import AddFood from './pages/AddFood'
import AdminLogin from './pages/AdminLogin'
import { FiGrid, FiShoppingBag, FiPlusCircle, FiLogOut, FiMenu } from 'react-icons/fi'

const API = axios.create({ baseURL: '/api' })
API.interceptors.request.use(c => {
  const t = localStorage.getItem('adminToken')
  if (t) c.headers.Authorization = `Bearer ${t}`
  return c
})

export { API }

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('adminToken'))
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  const logout = () => { localStorage.removeItem('adminToken'); setToken(null) }

  if (!token) return <AdminLogin onLogin={t => { localStorage.setItem('adminToken', t); setToken(t) }} />

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <FiGrid /> },
    { path: '/foods', label: 'Manage Foods', icon: <FiShoppingBag /> },
    { path: '/add-food', label: 'Add Food', icon: <FiPlusCircle /> },
    { path: '/orders', label: 'Orders', icon: <FiShoppingBag /> },
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center gap-3 border-b border-white/10">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white"><FiMenu size={20} /></button>
          {sidebarOpen && <span className="font-black text-primary text-lg">🍔 FAST Admin</span>}
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(item => (
            <Link key={item.path} to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${location.pathname === item.path ? 'bg-primary text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
              <span className="text-lg">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>
        <button onClick={logout} className="flex items-center gap-3 px-6 py-4 text-gray-400 hover:text-red-400 transition-colors border-t border-white/10">
          <FiLogOut /> {sidebarOpen && <span className="text-sm">Logout</span>}
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/foods" element={<ManageFoods />} />
          <Route path="/add-food" element={<AddFood />} />
          <Route path="/orders" element={<ManageOrders />} />
        </Routes>
      </main>
    </div>
  )
}
