import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Logo from './Logo'

const CITIES = [
  'Shivamogga','Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune',
  'Ahmedabad','Jaipur','Surat','Lucknow','Nagpur','Indore','Bhopal','Visakhapatnam',
  'Patna','Vadodara','Ludhiana','Agra','Nashik','Meerut','Rajkot','Varanasi',
  'Srinagar','Aurangabad','Amritsar','Navi Mumbai','Ranchi','Coimbatore','Gwalior',
  'Vijayawada','Jodhpur','Madurai','Raipur','Kota','Chandigarh','Guwahati','Hubli',
  'Mysore','Kochi','Dehradun','Mangalore','Belgaum','Udaipur','Davanagere',
  'Kozhikode','Kurnool','Bellary','Patiala','Mathura','Kollam','Shimla','Thrissur',
  'Kannur','Tirupati','Karnal','Jammu','Noida','Ghaziabad','Faridabad','Thane',
]

export default function Navbar() {
  const { user, logout, cartCount, searchFoods } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [mobileMenu, setMobileMenu] = useState(false)
  const [showLocation, setShowLocation] = useState(false)
  const [citySearch, setCitySearch] = useState('')
  const [selectedCity, setSelectedCity] = useState(localStorage.getItem('city') || 'Shivamogga')
  const navigate = useNavigate()
  const searchRef = useRef()
  const locationRef = useRef()

  const handleSearch = async (e) => {
    const q = e.target.value
    setSearchQuery(q)
    if (q.length > 2) {
      const results = await searchFoods(q)
      setSearchResults(results.slice(0, 6))
    } else setSearchResults([])
  }

  const selectCity = (city) => {
    setSelectedCity(city)
    localStorage.setItem('city', city)
    setShowLocation(false)
    setCitySearch('')
  }

  useEffect(() => {
    const fn = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchResults([])
      if (locationRef.current && !locationRef.current.contains(e.target)) setShowLocation(false)
    }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  const filtered = CITIES.filter(c => c.toLowerCase().includes(citySearch.toLowerCase()))

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">

        {/* Logo */}
        <Link to="/"><Logo size="md" /></Link>

        {/* ── LOCATION SELECTOR ── */}
        <div ref={locationRef} className="relative hidden md:block shrink-0">
          <button onClick={() => setShowLocation(!showLocation)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-orange-50 border-2 border-transparent hover:border-primary/30 transition-all">
            <span className="text-xl">📍</span>
            <div className="text-left">
              <p className="text-[10px] text-gray-400">Deliver to</p>
              <p className="text-sm font-black text-dark flex items-center gap-1">
                {selectedCity}
                <span className={`text-primary text-xs transition-transform inline-block ${showLocation ? 'rotate-180' : ''}`}>▼</span>
              </p>
            </div>
          </button>

          {showLocation && (
            <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border z-50">
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-t-2xl">
                <p className="text-white font-black">📍 Select Your City</p>
                <p className="text-white/70 text-xs">Delivering across India 🇮🇳</p>
              </div>

              {/* Search city */}
              <div className="p-3 border-b">
                <input autoFocus type="text" placeholder="🔍 Search city..."
                  value={citySearch} onChange={e => setCitySearch(e.target.value)}
                  className="w-full bg-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>

              {/* Use GPS */}
              <button onClick={() => {
                navigator.geolocation?.getCurrentPosition(
                  pos => selectCity('Current Location 🎯'),
                  () => selectCity('Shivamogga')
                )
              }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 border-b text-left">
                <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-lg shrink-0">🎯</div>
                <div>
                  <p className="text-sm font-bold text-dark">Use Current Location</p>
                  <p className="text-xs text-gray-400">Auto-detect via GPS</p>
                </div>
              </button>

              {/* City list */}
              <div className="max-h-52 overflow-y-auto">
                {filtered.map(city => (
                  <button key={city} onClick={() => selectCity(city)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-orange-50 text-left transition-colors ${selectedCity === city ? 'bg-orange-50' : ''}`}>
                    <span className="text-primary text-sm">📍</span>
                    <span className={`text-sm ${selectedCity === city ? 'font-black text-primary' : 'font-medium text-dark'}`}>{city}</span>
                    {selectedCity === city && <span className="ml-auto text-primary text-xs font-bold bg-orange-100 px-2 py-0.5 rounded-full">✓ Active</span>}
                  </button>
                ))}
              </div>

              {/* Mini map of selected city */}
              <div className="h-32 border-t rounded-b-2xl overflow-hidden relative">
                <div className="absolute top-2 left-2 z-10 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full shadow">
                  📍 {selectedCity}
                </div>
                <iframe
                  key={selectedCity}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=68.0,8.0,97.0,37.0&layer=mapnik`}
                  width="100%" height="100%"
                  style={{ border: 0, pointerEvents: 'none' }}
                  title="map" />
              </div>
            </div>
          )}
        </div>

        {/* Search */}
        <div ref={searchRef} className="flex-1 max-w-md relative hidden md:block">
          <div className="flex items-center bg-gray-100 rounded-xl px-3 py-2.5 gap-2">
            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" placeholder="Search for food, dishes..."
              value={searchQuery} onChange={handleSearch}
              className="bg-transparent text-sm w-full focus:outline-none placeholder-gray-400" />
          </div>
          {searchResults.length > 0 && (
            <div className="absolute top-full mt-1 w-full bg-white rounded-xl shadow-xl border z-50 overflow-hidden">
              {searchResults.map(food => (
                <div key={food.id}
                  onClick={() => { navigate(`/food/${food.id}`); setSearchResults([]); setSearchQuery('') }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b last:border-0">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-xl shrink-0">🍽️</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{food.name}</p>
                    <p className="text-xs text-gray-400">{food.category}</p>
                  </div>
                  <span className="text-sm font-bold text-primary shrink-0">₹{food.price}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center gap-1 ml-auto">
          {user ? (
            <>
              <Link to="/my-orders" className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-gray-100">
                <span className="text-lg">📦</span>
                <span className="text-sm font-semibold text-gray-700">Orders</span>
              </Link>
              <Link to="/cart" className="relative flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-gray-100">
                <span className="text-xl">🛒</span>
                <span className="text-sm font-semibold text-gray-700 hidden md:block">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{cartCount}</span>
                )}
              </Link>
              <button onClick={logout} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100">
                <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-black">
                  {user.name?.[0]?.toUpperCase()}
                </div>
                <span className="text-sm font-semibold text-gray-700 hidden md:block">{user.name?.split(' ')[0]}</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-primary text-white font-bold px-5 py-2 rounded-xl hover:bg-orange-600 text-sm">Sign In</Link>
          )}
          <button className="md:hidden p-2 rounded-xl hover:bg-gray-100" onClick={() => setMobileMenu(!mobileMenu)}>
            <span className="text-xl">{mobileMenu ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenu && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
          <select value={selectedCity} onChange={e => selectCity(e.target.value)}
            className="w-full bg-orange-50 border-2 border-primary/20 rounded-xl px-4 py-2.5 text-sm font-bold focus:outline-none">
            {CITIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <input type="text" placeholder="Search food..." value={searchQuery} onChange={handleSearch}
            className="w-full bg-gray-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none" />
          {user ? (
            <>
              <Link to="/my-orders" onClick={() => setMobileMenu(false)} className="flex items-center gap-2 py-2 font-semibold">📦 My Orders</Link>
              <Link to="/cart" onClick={() => setMobileMenu(false)} className="flex items-center gap-2 py-2 font-semibold">🛒 Cart ({cartCount})</Link>
              <button onClick={() => { logout(); setMobileMenu(false) }} className="flex items-center gap-2 py-2 font-semibold text-red-500">🚪 Logout</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMobileMenu(false)} className="block bg-primary text-white text-center font-bold py-3 rounded-xl">Sign In</Link>
          )}
        </div>
      )}
    </nav>
  )
}
