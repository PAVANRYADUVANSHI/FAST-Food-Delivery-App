import React from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { getFoodImage } from '../utils/foodImages'

export default function FoodCard({ food }) {
  const { cart, addToCart, removeFromCart, user } = useApp()
  const navigate = useNavigate()
  const qty = cart[food.id] || 0

  const handleAdd = (e) => {
    e.stopPropagation()
    if (!user) { navigate('/login'); return }
    addToCart(food.id)
  }

  const handleRemove = (e) => {
    e.stopPropagation()
    removeFromCart(food.id)
  }

  return (
    <div
      className="food-card bg-white rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
      style={{ transform: 'translateZ(0)' }}
      onClick={() => navigate(`/food/${food.id}`)}>

      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-gray-100">
        <img
          src={getFoodImage(food)}
          alt={food.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          loading="lazy"
          onError={e => {
            e.target.onerror = null
            e.target.src = 'https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg'
          }}
        />
        {/* Veg/Non-veg */}
        <div className={`absolute top-2 left-2 w-5 h-5 border-2 rounded-sm flex items-center justify-center bg-white ${food.veg ? 'border-green-600' : 'border-red-600'}`}>
          <div className={`w-2.5 h-2.5 rounded-full ${food.veg ? 'bg-green-600' : 'bg-red-600'}`} />
        </div>
        {/* Bestseller */}
        {food.bestseller && (
          <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-0.5 rounded-full shadow">
            🔥 BESTSELLER
          </div>
        )}
        {/* Add button */}
        <div className="absolute bottom-2 right-2" onClick={e => e.stopPropagation()}>
          {qty === 0 ? (
            <button onClick={handleAdd}
              className="bg-white text-primary border-2 border-primary font-black text-sm px-4 py-1.5 rounded-xl shadow-lg hover:bg-primary hover:text-white transition-all">
              ADD
            </button>
          ) : (
            <div className="bg-primary rounded-xl flex items-center shadow-lg overflow-hidden">
              <button onClick={handleRemove} className="text-white font-black px-3 py-1.5 text-lg leading-none hover:bg-orange-600 transition-colors">−</button>
              <span className="text-white font-black px-2 text-sm min-w-[20px] text-center">{qty}</span>
              <button onClick={handleAdd} className="text-white font-black px-3 py-1.5 text-lg leading-none hover:bg-orange-600 transition-colors">+</button>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-bold text-dark text-sm leading-tight truncate">{food.name}</h3>
        <div className="flex items-center gap-1 mt-1">
          <div className="flex items-center gap-0.5 bg-green-600 text-white text-xs px-1.5 py-0.5 rounded font-bold">
            ★ {food.rating?.toFixed(1)}
          </div>
          <span className="text-gray-400 text-xs">({food.ratingCount})</span>
          <span className="text-gray-300 text-xs">•</span>
          <span className="text-gray-500 text-xs">{food.prepTime} min</span>
        </div>
        <p className="text-xs text-gray-400 mt-1 truncate">{food.description}</p>
        <p className="font-black text-dark mt-2 text-sm">₹{food.price}</p>
      </div>
    </div>
  )
}
