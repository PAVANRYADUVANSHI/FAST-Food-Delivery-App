import React, { useEffect, useState } from 'react'
import { API } from '../App'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const COLORS = ['#ff6b35', '#f7c59f', '#1a1a2e', '#4ade80']

export default function Dashboard() {
  const [stats, setStats] = useState({})
  const [orders, setOrders] = useState([])

  useEffect(() => {
    API.get('/admin/dashboard').then(r => setStats(r.data))
    API.get('/admin/orders').then(r => setOrders(r.data.slice(0, 5)))
  }, [])

  const statusData = [
    { name: 'Pending', value: orders.filter(o => o.status === 'PENDING').length },
    { name: 'Processing', value: orders.filter(o => o.status === 'FOOD_PROCESSING').length },
    { name: 'Delivered', value: orders.filter(o => o.status === 'DELIVERED').length },
    { name: 'Cancelled', value: orders.filter(o => o.status === 'CANCELLED').length },
  ]

  return (
    <div className="p-8">
      <h1 className="text-2xl font-black mb-8">📊 Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Orders', value: stats.totalOrders || 0, icon: '📦', color: 'bg-blue-50 text-blue-600' },
          { label: 'Delivered', value: stats.deliveredOrders || 0, icon: '✅', color: 'bg-green-50 text-green-600' },
          { label: 'Revenue', value: `₹${(stats.totalRevenue || 0).toFixed(0)}`, icon: '💰', color: 'bg-yellow-50 text-yellow-600' },
          { label: 'Food Items', value: stats.totalFoods || 0, icon: '🍽️', color: 'bg-orange-50 text-orange-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 ${s.color}`}>{s.icon}</div>
            <p className="text-2xl font-black">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold mb-4">Order Status Distribution</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {orders.map(o => (
              <div key={o.id} className="flex items-center justify-between text-sm">
                <span className="font-medium">#{o.id}</span>
                <span className="text-gray-500">{o.deliveryName}</span>
                <span className="font-bold text-primary">₹{o.totalAmount}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  o.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                  o.status === 'CANCELLED' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                }`}>{o.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
