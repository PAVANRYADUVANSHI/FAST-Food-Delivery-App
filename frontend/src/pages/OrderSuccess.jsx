import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function OrderSuccess() {
  const { clearCart } = useApp()

  useEffect(() => { clearCart() }, [])

  return (
    <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-xl">
        {/* Success animation */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <span className="text-5xl">✅</span>
        </div>

        <h1 className="text-3xl font-black text-dark mb-2">Order Placed!</h1>
        <p className="text-gray-500 mb-6">Your food is being prepared with love 🍳</p>

        <div className="bg-orange-50 rounded-2xl p-5 mb-6 text-left space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-2">📋 Order Status</span>
            <span className="font-bold text-orange-600 bg-orange-100 px-3 py-1 rounded-full text-xs">Preparing</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-2">⏱ Estimated Time</span>
            <span className="font-bold text-dark">30-45 minutes</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-2">🛵 Delivery Partner</span>
            <span className="font-bold text-dark">Being assigned</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-2">📞 Support</span>
            <a href="tel:9380542214" className="font-bold text-primary">+91 9380542214</a>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-6 px-2">
          {['Placed','Preparing','On Way','Delivered'].map((s, i) => (
            <div key={s} className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= 1 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                {i <= 1 ? '✓' : i + 1}
              </div>
              <span className={`text-[10px] font-medium ${i <= 1 ? 'text-primary' : 'text-gray-400'}`}>{s}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Link to="/my-orders"
            className="flex-1 bg-primary text-white font-black py-3 rounded-xl hover:bg-orange-600 transition-colors">
            Track Order
          </Link>
          <Link to="/"
            className="flex-1 border-2 border-primary text-primary font-black py-3 rounded-xl hover:bg-orange-50 transition-colors">
            Order More
          </Link>
        </div>
      </div>
    </div>
  )
}
