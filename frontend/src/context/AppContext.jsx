import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const AppContext = createContext()

const API = axios.create({ baseURL: '/api' })

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState({})
  const [foods, setFoods] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Clear old tokens from previous sessions
    const appVersion = '2.0'
    const savedVersion = localStorage.getItem('appVersion')
    if (savedVersion !== appVersion) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.setItem('appVersion', appVersion)
    }

    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) setUser(JSON.parse(userData))
    const savedCart = localStorage.getItem('cart')
    if (savedCart) setCart(JSON.parse(savedCart))
    fetchFoods()
    fetchCategories()
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const fetchFoods = async () => {
    try {
      // Fetch ALL foods - no limit
      const { data } = await API.get('/foods')
      setFoods(data)
    } catch (e) { console.error(e) }
  }

  const fetchCategories = async () => {
    try {
      const { data } = await API.get('/foods/categories')
      setCategories(data)
    } catch (e) { console.error(e) }
  }

  const login = async (email, password) => {
    setLoading(true)
    try {
      const { data } = await API.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data))
      setUser(data)
      toast.success(`Welcome back, ${data.name}! 🎉`)
      return true
    } catch (e) {
      toast.error(e.response?.data?.message || 'Login failed')
      return false
    } finally { setLoading(false) }
  }

  const register = async (name, email, password, phone) => {
    setLoading(true)
    try {
      const { data } = await API.post('/auth/register', { name, email, password, phone })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data))
      setUser(data)
      toast.success(`Welcome ${data.name}! 🎉`)
      return true
    } catch (e) {
      toast.error(e.response?.data?.message || 'Registration failed')
      return false
    } finally { setLoading(false) }
  }

  const verifyOtp = async (email, otp) => {
    try {
      await API.post('/auth/verify-otp', { email, otp })
      toast.success('Email verified! Please login.')
      return true
    } catch (e) {
      toast.error('Invalid OTP')
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    setCart({})
    toast.success('Logged out successfully')
  }

  const addToCart = (foodId) => {
    setCart(prev => ({ ...prev, [foodId]: (prev[foodId] || 0) + 1 }))
    toast.success('Added to cart!', { duration: 800, icon: '🛒' })
  }

  const removeFromCart = (foodId) => {
    setCart(prev => {
      const updated = { ...prev }
      if (updated[foodId] > 1) updated[foodId]--
      else delete updated[foodId]
      return updated
    })
  }

  const clearCart = () => setCart({})

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0)

  const cartTotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const food = foods.find(f => f.id === parseInt(id))
    return total + (food ? food.price * qty : 0)
  }, 0)

  const searchFoods = async (query) => {
    const { data } = await API.get(`/foods/search?q=${query}`)
    return data
  }

  const placeOrder = async (orderData) => {
    const token = localStorage.getItem('token')
    if (!token) {
      toast.error('Please login first!')
      window.location.href = '/login'
      throw new Error('Not logged in')
    }
    try {
      const { data } = await API.post('/orders/place', orderData)
      return data
    } catch (e) {
      if (e.response?.status === 401 || e.response?.status === 403) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        toast.error('Session expired. Please login again.')
        window.location.href = '/login'
      }
      throw e
    }
  }

  const getMyOrders = async () => {
    const { data } = await API.get('/orders/my-orders')
    return data
  }

  const aiChat = async (message) => {
    const { data } = await API.post('/ai/chat', { message })
    return data.reply
  }

  // Filter helpers used in Home page
  const getFoodsByCategory = (cat) => foods.filter(f => f.category === cat)
  const getBestsellers = () => foods.filter(f => f.bestseller)
  const getNewArrivals = () => foods.slice(-30) // last 30 added = new
  const getVegFoods = () => foods.filter(f => f.veg)
  const getBudgetFoods = () => foods.filter(f => f.price <= 150)

  return (
    <AppContext.Provider value={{
      user, cart, foods, categories, loading,
      login, register, verifyOtp, logout,
      addToCart, removeFromCart, clearCart,
      cartCount, cartTotal,
      fetchFoods, searchFoods,
      placeOrder, getMyOrders,
      aiChat, API,
      getFoodsByCategory, getBestsellers,
      getNewArrivals, getVegFoods, getBudgetFoods
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
