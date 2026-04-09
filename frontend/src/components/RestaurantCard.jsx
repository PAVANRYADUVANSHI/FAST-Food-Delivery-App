import React from 'react'

export default function RestaurantCard({ name, cuisine, rating, time, image }) {
  return (
    <div className="food-card bg-white rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md">
      <div className="h-40 overflow-hidden bg-gray-100">
        <img src={image} alt={name} className="w-full h-full object-cover" loading="lazy"
          onError={e => e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'} />
      </div>
      <div className="p-3">
        <h3 className="font-bold text-dark text-sm">{name}</h3>
        <div className="flex items-center gap-1 mt-1">
          <span className="bg-green-600 text-white text-xs px-1.5 py-0.5 rounded font-medium">★ {rating}</span>
          <span className="text-gray-400 text-xs">• {time} min</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">{cuisine}</p>
      </div>
    </div>
  )
}
