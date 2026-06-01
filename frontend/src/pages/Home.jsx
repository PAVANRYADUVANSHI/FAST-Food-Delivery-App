import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import FoodCard from '../components/FoodCard'
import { getCategoryImage, getFoodImage } from '../utils/foodImages'

const CATEGORIES = [
  'Biryani','Pizza','Burger','Rolls','North Indian','South Indian',
  'Chinese','Desserts','Salad','Sandwich','Pasta','Snacks','Beverages','Cake','Pure Veg','Noodles'
]

// Real food wallpaper images for hero
const HERO_FOODS = [
  { img: 'https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg', name: 'Biryani' },
  { img: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg', name: 'Pizza' },
  { img: 'https://www.themealdb.com/images/media/meals/sxysrt1468240488.jpg', name: 'Burger' },
  { img: 'https://www.themealdb.com/images/media/meals/rqtxvr1511792990.jpg', name: 'Desserts' },
]

export default function Home() {
  const { foods, API } = useApp()
  const navigate = useNavigate()
  const [bestsellers, setBestsellers] = useState([])
  const [selectedCat, setSelectedCat] = useState(null)
  const [activeTab, setActiveTab] = useState('all')
  const [loading, setLoading] = useState(true)
  const [heroIdx, setHeroIdx] = useState(0)

  useEffect(() => {
    API.get('/foods/bestsellers').then(r => {
      setBestsellers(r.data)
      setLoading(false)
    }).catch(() => {
      // Fallback: filter bestsellers from foods context
      setBestsellers(foods.filter(f => f.bestseller).slice(0, 8))
      setLoading(false)
    })
  }, [foods])

  // Auto rotate hero background
  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_FOODS.length), 3000)
    return () => clearInterval(t)
  }, [])

  const safeFoods       = Array.isArray(foods) ? foods : []
  const allFoods        = safeFoods
  const freeDelivery    = safeFoods.filter(f => f.price >= 299)
  const newArrivals     = [...safeFoods].reverse().slice(0, 40)
  const weekendSpecial  = safeFoods.filter(f => f.rating >= 4.3)
  const vegFoods        = safeFoods.filter(f => f.veg)
  const budgetFoods     = safeFoods.filter(f => f.price <= 150)
  const categoryFoods   = selectedCat ? safeFoods.filter(f => f.category === selectedCat) : safeFoods

  const TABS = [
    { id:'all',     label:'🍽️ All',            count: allFoods.length,       foods: allFoods },
    { id:'free',    label:'🚚 Free Delivery',   count: freeDelivery.length,   foods: freeDelivery },
    { id:'new',     label:'✨ New Arrivals',    count: newArrivals.length,    foods: newArrivals },
    { id:'weekend', label:'🎊 Weekend Special', count: weekendSpecial.length, foods: weekendSpecial },
    { id:'veg',     label:'🥗 Pure Veg',        count: vegFoods.length,       foods: vegFoods },
    { id:'budget',  label:'💰 Under ₹150',      count: budgetFoods.length,    foods: budgetFoods },
  ]

  const displayFoods = Array.isArray(selectedCat ? categoryFoods : (TABS.find(t => t.id === activeTab)?.foods || allFoods)) ? (selectedCat ? categoryFoods : (TABS.find(t => t.id === activeTab)?.foods || allFoods)) : []

  return (
    <div className="bg-[#f8f8f8] min-h-screen">

      {/* ══ 3D HERO WITH FOOD WALLPAPER ══ */}
      <div className="relative overflow-hidden" style={{ minHeight: 480 }}>
        {/* Food wallpaper background - rotating */}
        <div className="absolute inset-0">
          <img
            src={HERO_FOODS[heroIdx].img}
            alt="food"
            className="w-full h-full object-cover transition-all duration-1000"
          />
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f8f8f8] to-transparent" />
        </div>

        {/* 3D floating food cards - decorative */}
        <div className="absolute right-4 top-8 hidden md:grid grid-cols-2 gap-3 opacity-90" style={{ perspective: '800px' }}>
          {HERO_FOODS.map((f, i) => (
            <div key={i}
              style={{
                transform: `rotateY(${i % 2 === 0 ? -15 : 15}deg) rotateX(${i < 2 ? 10 : -10}deg) translateZ(${i * 10}px)`,
                transition: 'all 0.5s ease',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              }}
              className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-white/30">
              <img src={f.img} alt={f.name} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 py-16 flex flex-col justify-center" style={{ minHeight: 480 }}>
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-primary/90 backdrop-blur px-4 py-2 rounded-full text-white text-sm font-semibold mb-5 shadow-lg">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Now delivering in Shivamogga • 30 mins
            </div>

            <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-4"
              style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
              Craving<br />
              <span className="text-transparent bg-clip-text"
                style={{ background: 'linear-gradient(135deg, #FFD700, #FF6B00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {HERO_FOODS[heroIdx].name}?
              </span>
            </h1>

            <p className="text-white/80 text-lg mb-8" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
              375+ dishes • 16 categories • Free delivery above ₹299
            </p>

            <div className="flex gap-3 flex-wrap">
              <button onClick={() => navigate('/menu')}
                className="bg-primary text-white font-black px-8 py-4 rounded-2xl hover:bg-orange-600 transition-all shadow-2xl text-base"
                style={{ boxShadow: '0 8px 32px rgba(255,107,0,0.5)' }}>
                Order Now →
              </button>
              <button onClick={() => setActiveTab('free')}
                className="bg-white/20 backdrop-blur border-2 border-white/40 text-white font-bold px-6 py-4 rounded-2xl hover:bg-white/30 transition-all">
                🚚 Free Delivery
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-6 mt-8">
              {[['375+','Dishes'],['30 min','Delivery'],['4.8★','Rating'],['FREE','Above ₹299']].map(([v,l]) => (
                <div key={l} className="text-center">
                  <p className="text-xl font-black text-yellow-400" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>{v}</p>
                  <p className="text-xs text-white/60">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex gap-2 mt-8">
            {HERO_FOODS.map((_, i) => (
              <button key={i} onClick={() => setHeroIdx(i)}
                className={`rounded-full transition-all ${i === heroIdx ? 'w-6 h-2 bg-primary' : 'w-2 h-2 bg-white/40'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* ══ OFFER BANNERS ══ */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { bg:'from-orange-500 to-red-600', emoji:'🎉', title:'50% OFF', sub:'Code: WELCOME50', tab:'all' },
            { bg:'from-green-500 to-teal-600', emoji:'🚚', title:'Free Delivery', sub:'Orders ₹299+', tab:'free' },
            { bg:'from-blue-500 to-indigo-600', emoji:'✨', title:'New Arrivals', sub:'Fresh dishes', tab:'new' },
            { bg:'from-purple-500 to-pink-600', emoji:'🎊', title:'Weekend Special', sub:'Top rated', tab:'weekend' },
          ].map((b,i) => (
            <button key={i} onClick={() => { setActiveTab(b.tab); setSelectedCat(null) }}
              className={`bg-gradient-to-br ${b.bg} rounded-2xl p-4 text-white text-left hover:scale-105 transition-transform shadow-lg`}
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
              <div className="text-3xl mb-1">{b.emoji}</div>
              <p className="font-black text-base">{b.title}</p>
              <p className="text-xs opacity-80">{b.sub}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ══ CATEGORIES ══ */}
      <div className="bg-white py-6 border-y shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-dark mb-4">What's on your mind?</h2>
          <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-2">
            {CATEGORIES.map(cat => (
              <button key={cat}
                onClick={() => { setSelectedCat(cat === selectedCat ? null : cat); setActiveTab('all') }}
                className="flex flex-col items-center gap-2 shrink-0">
                <div className={`w-20 h-20 rounded-full overflow-hidden transition-all ${selectedCat === cat ? 'ring-4 ring-primary scale-110' : 'ring-2 ring-gray-200 hover:ring-primary'}`}
                  style={{ boxShadow: selectedCat === cat ? '0 8px 24px rgba(255,107,0,0.4)' : '0 4px 12px rgba(0,0,0,0.1)' }}>
                  <img src={getCategoryImage(cat)} alt={cat}
                    className="w-full h-full object-cover"
                    onError={e => e.target.src = 'https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg'} />
                </div>
                <span className={`text-xs font-semibold ${selectedCat === cat ? 'text-primary' : 'text-gray-600'}`}>{cat}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ TABS ══ */}
      <div className="bg-white border-b sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide py-3">
            {TABS.map(tab => (
              <button key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSelectedCat(null) }}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                  activeTab === tab.id && !selectedCat
                    ? 'bg-dark text-white border-dark shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}>
                {tab.label} <span className="opacity-60 text-xs">({tab.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ BESTSELLERS ══ */}
      {activeTab === 'all' && !selectedCat && (
        <div className="bg-white mt-2 py-6 shadow-sm">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-dark">🔥 Top Picks For You</h2>
                <p className="text-sm text-gray-500">Most ordered right now</p>
              </div>
              <Link to="/menu" className="text-primary text-sm font-semibold hover:underline">See all →</Link>
            </div>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(8)].map((_,i) => (
                  <div key={i} className="rounded-2xl overflow-hidden bg-gray-100 animate-pulse">
                    <div className="h-44 bg-gray-200" />
                    <div className="p-3 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-3 bg-gray-200 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {bestsellers.slice(0,8).map(food => <FoodCard key={food.id} food={food} />)}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══ MAIN FOOD GRID ══ */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-dark">
              {selectedCat ? `🍽️ ${selectedCat}` : TABS.find(t => t.id === activeTab)?.label}
            </h2>
            <p className="text-sm text-gray-500">{displayFoods.length} items</p>
          </div>
          {(selectedCat || activeTab !== 'all') && (
            <button onClick={() => { setSelectedCat(null); setActiveTab('all') }}
              className="text-primary text-sm font-semibold border border-primary px-3 py-1 rounded-full hover:bg-primary hover:text-white transition-all">
              Clear ✕
            </button>
          )}
        </div>

        {displayFoods.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍽️</div>
            <p className="text-gray-500 font-medium">No dishes found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayFoods.map(food => <FoodCard key={food.id} food={food} />)}
          </div>
        )}
      </div>

      {/* ══ COUPONS ══ */}
      <div className="bg-white mt-2 py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-dark mb-4">🎟️ Best Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { code:'WELCOME50', desc:'50% off up to ₹100 on first order', min:'₹200', color:'bg-orange-50 border-orange-200' },
              { code:'FAST20',    desc:'20% off up to ₹80 on all orders',   min:'₹150', color:'bg-green-50 border-green-200' },
              { code:'NEWUSER',   desc:'Flat ₹60 off for new users',        min:'₹100', color:'bg-blue-50 border-blue-200' },
              { code:'WEEKEND',   desc:'25% off up to ₹120 on weekends',    min:'₹250', color:'bg-purple-50 border-purple-200' },
            ].map((o,i) => (
              <div key={i} className={`${o.color} border rounded-2xl p-4 flex items-center gap-4`}>
                <div className="text-3xl">🎁</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-dark text-lg">{o.code}</span>
                    <button onClick={() => { navigator.clipboard?.writeText(o.code); alert(`Copied: ${o.code}`) }}
                      className="bg-white text-xs px-2 py-0.5 rounded-full border font-medium hover:bg-gray-50">COPY</button>
                  </div>
                  <p className="text-sm text-gray-600">{o.desc}</p>
                  <p className="text-xs text-gray-400">Min order: {o.min}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ CONTACT & MAP ══ */}
      <div className="bg-white mt-2 py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-dark mb-4">📍 Find Us in Shivamogga</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white text-2xl shrink-0">📍</div>
              <div>
                <p className="font-bold text-dark">Location</p>
                <p className="text-sm text-gray-600">Shivamogga, Karnataka</p>
                <p className="text-xs text-gray-400">India - 577201</p>
              </div>
            </div>
            <a href="tel:9380542214" className="bg-green-50 border border-green-200 rounded-2xl p-5 flex items-center gap-4 hover:bg-green-100 transition-colors">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white text-2xl shrink-0">📞</div>
              <div>
                <p className="font-bold text-dark">Call Us</p>
                <p className="text-green-700 font-bold text-lg">+91 9380542214</p>
                <p className="text-xs text-gray-400">9AM - 11PM Daily</p>
              </div>
            </a>
            <a href="mailto:pavanryadavkumsi25@gmail.com" className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex items-center gap-4 hover:bg-blue-100 transition-colors">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white text-2xl shrink-0">✉️</div>
              <div>
                <p className="font-bold text-dark">Email</p>
                <p className="text-blue-700 font-semibold text-xs break-all">pavanryadavkumsi25@gmail.com</p>
              </div>
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-gray-200 h-56 shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62208.24!2d75.5681!3d13.9299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbba1f3a7c0e5b7%3A0x1234!2sShivamogga%2C+Karnataka!5e0!3m2!1sen!2sin!4v1"
              width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Shivamogga">
            </iframe>
          </div>
        </div>
      </div>

    </div>
  )
}
