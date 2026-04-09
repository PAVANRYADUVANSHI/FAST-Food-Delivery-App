import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Link, useNavigate } from 'react-router-dom'

const FOOD_IMAGES = {
  'Biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=100&h=100&fit=crop',
  'Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&h=100&fit=crop',
  'Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=100&fit=crop',
  'Rolls': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=100&h=100&fit=crop',
  'North Indian': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=100&h=100&fit=crop',
  'South Indian': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=100&h=100&fit=crop',
  'Chinese': 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=100&h=100&fit=crop',
  'Desserts': 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=100&h=100&fit=crop',
  'Salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&h=100&fit=crop',
  'Snacks': 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=100&h=100&fit=crop',
  'Beverages': 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=100&h=100&fit=crop',
  'Cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&h=100&fit=crop',
  'Pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=100&h=100&fit=crop',
  'Sandwich': 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=100&h=100&fit=crop',
  'Pure Veg': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=100&h=100&fit=crop',
  'Noodles': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=100&h=100&fit=crop',
}

export default function Cart() {
  const { cart, foods, addToCart, removeFromCart, cartTotal, clearCart } = useApp()
  const navigate = useNavigate()
  const [coupon, setCoupon] = useState('')
  const [instructions, setInstructions] = useState('')

  const cartItems = Object.entries(cart).map(([id, qty]) => ({
    food: foods.find(f => f.id === parseInt(id)), qty
  })).filter(i => i.food)

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center">
        <div className="text-center py-20">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-bold text-dark mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">You can go to home page to view more restaurants</p>
          <Link to="/" className="bg-primary text-white font-bold px-8 py-3 rounded-xl hover:bg-orange-600 transition-colors">
            See restaurants near you
          </Link>
        </div>
      </div>
    )
  }

  const deliveryFee = cartTotal >= 299 ? 0 : 40
  const gst = Math.round(cartTotal * 0.05)
  const total = cartTotal + deliveryFee + gst

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid md:grid-cols-3 gap-6">

          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">

            {/* Restaurant info */}
            <div className="bg-white rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">🍔</div>
                <div>
                  <h2 className="font-bold text-dark">FAST Food Delivery</h2>
                  <p className="text-sm text-gray-500">Multiple restaurants</p>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="bg-white rounded-2xl p-4">
              <h3 className="font-bold text-dark mb-4">Your Order</h3>
              <div className="space-y-4">
                {cartItems.map(({ food, qty }) => (
                  <div key={food.id} className="flex items-center gap-3">
                    {/* Veg indicator */}
                    <div className={`w-4 h-4 border-2 rounded-sm flex items-center justify-center shrink-0 ${food.veg ? 'border-green-600' : 'border-red-600'}`}>
                      <div className={`w-2 h-2 rounded-full ${food.veg ? 'bg-green-600' : 'bg-red-600'}`} />
                    </div>

                    <img src={FOOD_IMAGES[food.category] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&h=100&fit=crop'}
                      alt={food.name} className="w-14 h-14 object-cover rounded-xl shrink-0" />

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-dark truncate">{food.name}</p>
                      <p className="text-xs text-gray-400">{food.category}</p>
                      <p className="font-bold text-sm text-dark mt-1">₹{food.price}</p>
                    </div>

                    {/* Qty controls */}
                    <div className="flex items-center border-2 border-primary rounded-xl overflow-hidden shrink-0">
                      <button onClick={() => removeFromCart(food.id)}
                        className="px-3 py-1.5 text-primary font-bold hover:bg-orange-50 transition-colors text-lg leading-none">−</button>
                      <span className="px-3 font-bold text-primary text-sm">{qty}</span>
                      <button onClick={() => addToCart(food.id)}
                        className="px-3 py-1.5 text-primary font-bold hover:bg-orange-50 transition-colors text-lg leading-none">+</button>
                    </div>

                    <p className="font-bold text-dark text-sm w-16 text-right shrink-0">₹{(food.price * qty).toFixed(0)}</p>
                  </div>
                ))}
              </div>

              {/* Add more */}
              <Link to="/menu" className="mt-4 flex items-center gap-2 text-primary font-semibold text-sm hover:underline">
                <span className="text-xl">+</span> Add more items
              </Link>
            </div>

            {/* Coupon */}
            <div className="bg-white rounded-2xl p-4">
              <h3 className="font-bold text-dark mb-3">🎟️ Apply Coupon</h3>
              <div className="flex gap-2">
                <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary font-medium" />
                <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors">
                  Apply
                </button>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {['WELCOME50', 'FAST20', 'NEWUSER'].map(c => (
                  <button key={c} onClick={() => setCoupon(c)}
                    className="text-xs border border-dashed border-primary text-primary px-3 py-1 rounded-full font-medium hover:bg-orange-50">
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Cooking instructions */}
            <div className="bg-white rounded-2xl p-4">
              <h3 className="font-bold text-dark mb-3">📝 Cooking Instructions</h3>
              <textarea value={instructions} onChange={e => setInstructions(e.target.value)}
                placeholder="Any specific cooking instructions? (optional)"
                rows={3}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary resize-none" />
            </div>
          </div>

          {/* Bill Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 sticky top-20">
              <h3 className="font-bold text-dark mb-4">Bill Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Item Total</span>
                  <span className="font-medium">₹{cartTotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Fee</span>
                  {deliveryFee === 0 ? (
                    <span className="text-green-600 font-medium">FREE</span>
                  ) : (
                    <span className="font-medium">₹{deliveryFee}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GST & Charges</span>
                  <span className="font-medium">₹{gst}</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="bg-green-50 text-green-700 text-xs p-2 rounded-lg">
                    Add ₹{(299 - cartTotal).toFixed(0)} more for FREE delivery!
                  </div>
                )}
                <div className="border-t pt-3 flex justify-between font-bold text-base">
                  <span>To Pay</span>
                  <span className="text-dark">₹{total.toFixed(0)}</span>
                </div>
              </div>

              <button onClick={() => navigate('/checkout')}
                className="w-full bg-primary text-white font-bold py-4 rounded-xl mt-4 hover:bg-orange-600 transition-colors text-base">
                Proceed to Checkout
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">
                🔒 100% secure payments
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
