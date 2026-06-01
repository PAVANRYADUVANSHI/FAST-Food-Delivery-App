import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import FoodCard from '../components/FoodCard'

const CATEGORIES = ['All','Biryani','Pizza','Burger','Rolls','North Indian','South Indian',
  'Chinese','Desserts','Salad','Sandwich','Pasta','Snacks','Beverages','Cake','Pure Veg','Noodles']

export default function Menu() {
  const { foods, searchFoods } = useApp()
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const [vegOnly, setVegOnly] = useState(false)
  const [displayFoods, setDisplayFoods] = useState([])

  useEffect(() => {
    let result = Array.isArray(foods) ? [...foods] : []
    if (category !== 'All') result = result.filter(f => f.category === category)
    if (vegOnly) result = result.filter(f => f.veg)
    if (sort === 'price_asc') result.sort((a, b) => a.price - b.price)
    else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price)
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)
    setDisplayFoods(result)
  }, [foods, category, sort, vegOnly])

  const handleSearch = async (e) => {
    const q = e.target.value
    setSearch(q)
    if (q.length > 2) {
      const results = await searchFoods(q)
      setDisplayFoods(results)
    } else if (q.length === 0) {
      setDisplayFoods(Array.isArray(foods) ? foods : [])
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      {/* Search bar */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-3 items-center">
          <div className="flex-1 flex items-center bg-gray-100 rounded-xl px-3 py-2.5 gap-2">
            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input value={search} onChange={handleSearch}
              placeholder="Search for dishes..."
              className="bg-transparent text-sm w-full focus:outline-none" />
          </div>

          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="border-2 border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary bg-white font-medium">
            <option value="default">Sort By</option>
            <option value="rating">Rating</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>

          {/* Veg toggle */}
          <button onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${vegOnly ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200 text-gray-600'}`}>
            <div className={`w-4 h-4 border-2 rounded-sm flex items-center justify-center ${vegOnly ? 'border-green-600' : 'border-gray-400'}`}>
              <div className={`w-2 h-2 rounded-full ${vegOnly ? 'bg-green-600' : 'bg-gray-300'}`} />
            </div>
            Veg
          </button>
        </div>

        {/* Category tabs */}
        <div className="max-w-7xl mx-auto px-4 pb-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                  category === cat
                    ? 'bg-dark text-white border-dark'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500 font-medium">{displayFoods.length} dishes found</p>
          {category !== 'All' && (
            <button onClick={() => setCategory('All')} className="text-primary text-sm font-medium hover:underline">
              Clear filter ✕
            </button>
          )}
        </div>

        {displayFoods.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayFoods.map(food => <FoodCard key={food.id} food={food} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍽️</div>
            <p className="text-gray-500 font-medium">No dishes found</p>
            <p className="text-gray-400 text-sm mt-1">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  )
}
