import React, { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

const STATUS_CONFIG = {
  PENDING:          { label: 'Order Placed',    icon: '📋', color: 'text-blue-600',  bg: 'bg-blue-50',   step: 0 },
  FOOD_PROCESSING:  { label: 'Preparing',       icon: '👨‍🍳', color: 'text-orange-600', bg: 'bg-orange-50', step: 1 },
  OUT_FOR_DELIVERY: { label: 'On the Way',      icon: '🛵', color: 'text-purple-600', bg: 'bg-purple-50', step: 2 },
  DELIVERED:        { label: 'Delivered',       icon: '✅', color: 'text-green-600',  bg: 'bg-green-50',  step: 3 },
  CANCELLED:        { label: 'Cancelled',       icon: '❌', color: 'text-red-600',    bg: 'bg-red-50',    step: -1 },
}

const STEPS = ['Order Placed', 'Preparing', 'On the Way', 'Delivered']

export default function MyOrders() {
  const { getMyOrders } = useApp()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyOrders().then(data => { setOrders(data); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4 animate-bounce">🍔</div>
        <p className="text-gray-500">Loading your orders...</p>
      </div>
    </div>
  )

  if (orders.length === 0) return (
    <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center">
      <div className="text-center py-20">
        <div className="text-8xl mb-6">📦</div>
        <h2 className="text-2xl font-bold text-dark mb-2">No orders yet</h2>
        <p className="text-gray-500 mb-8">You haven't placed any orders yet</p>
        <Link to="/" className="bg-primary text-white font-bold px-8 py-3 rounded-xl hover:bg-orange-600 transition-colors">
          Order Now
        </Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-black text-dark mb-6">My Orders</h1>

        <div className="space-y-4">
          {orders.map(order => {
            const config = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING
            const step = config.step

            return (
              <div key={order.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                {/* Header */}
                <div className="p-4 border-b">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🍔</span>
                        <div>
                          <p className="font-bold text-dark">FAST Food Delivery</p>
                          <p className="text-xs text-gray-400">Order #{order.id}</p>
                        </div>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${config.bg} ${config.color}`}>
                      <span>{config.icon}</span>
                      <span>{config.label}</span>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="p-4 border-b">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {order.items?.map(item => (
                      <span key={item.id} className="text-sm text-gray-700">
                        {item.foodName} x{item.quantity}
                        {order.items.indexOf(item) < order.items.length - 1 ? ',' : ''}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </p>
                    <p className="font-bold text-dark">₹{order.totalAmount}</p>
                  </div>
                </div>

                {/* Tracking */}
                {order.status !== 'CANCELLED' && (
                  <div className="p-4 border-b">
                    <div className="flex items-center justify-between mb-3">
                      {STEPS.map((s, i) => (
                        <div key={s} className="flex flex-col items-center gap-1 flex-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i <= step ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                            {i <= step ? '✓' : i + 1}
                          </div>
                          <span className={`text-[10px] text-center font-medium ${i <= step ? 'text-primary' : 'text-gray-400'}`}>{s}</span>
                          {i < STEPS.length - 1 && (
                            <div className={`absolute h-0.5 w-full ${i < step ? 'bg-primary' : 'bg-gray-200'}`} />
                          )}
                        </div>
                      ))}
                    </div>
                    {/* Progress bar */}
                    <div className="relative h-1.5 bg-gray-200 rounded-full mt-2">
                      <div className="absolute h-1.5 bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} />
                    </div>
                  </div>
                )}

                {/* Delivery address */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>📍</span>
                    <span>{order.deliveryAddress}, {order.deliveryCity}</span>
                  </div>
                  <Link to="/menu"
                    className="text-primary font-semibold text-sm border border-primary px-4 py-1.5 rounded-xl hover:bg-primary hover:text-white transition-all">
                    Reorder
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
