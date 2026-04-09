import React, { useEffect, useState } from 'react'
import { API } from '../App'
import toast from 'react-hot-toast'

const STATUS_OPTIONS = ['PENDING','FOOD_PROCESSING','OUT_FOR_DELIVERY','DELIVERED','CANCELLED']
const STATUS_COLORS = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  FOOD_PROCESSING: 'bg-blue-100 text-blue-700',
  OUT_FOR_DELIVERY: 'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
}

export default function ManageOrders() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('ALL')

  useEffect(() => { API.get('/admin/orders').then(r => setOrders(r.data)) }, [])

  const updateStatus = async (id, status) => {
    await API.patch(`/admin/orders/${id}/status`, { status })
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    toast.success('Order status updated')
  }

  const filtered = filter === 'ALL' ? orders : orders.filter(o => o.status === filter)

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black">📦 Manage Orders ({orders.length})</h1>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {['ALL', ...STATUS_OPTIONS].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${filter === s ? 'bg-primary text-white' : 'bg-white border hover:border-primary'}`}>
            {s.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(order => (
          <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-bold">Order #{order.id}</p>
                <p className="text-sm text-gray-500">{order.deliveryName} • {order.deliveryPhone}</p>
                <p className="text-xs text-gray-400">{order.deliveryAddress}, {order.deliveryCity}</p>
              </div>
              <div className="text-right">
                <p className="font-black text-primary text-lg">₹{order.totalAmount}</p>
                <p className="text-xs text-gray-400">{order.paymentMethod} • {order.paymentStatus}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {order.items?.map(item => (
                <span key={item.id} className="bg-gray-100 text-xs px-2 py-1 rounded-full">
                  {item.foodName} x{item.quantity}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[order.status]}`}>
                {order.status.replace('_', ' ')}
              </span>
              <select value={order.status} onChange={e => updateStatus(order.id, e.target.value)}
                className="border rounded-lg px-3 py-1 text-xs focus:outline-none focus:border-primary ml-auto">
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
