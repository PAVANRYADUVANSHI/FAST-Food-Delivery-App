import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const AppContext = createContext()

const API = axios.create({ baseURL: '/api', timeout: 3000 })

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

// Static fallback foods for Netlify demo (no backend needed)
const DEMO_FOODS = [
  {id:1,name:'Chicken Biryani',category:'Biryani',price:199,rating:4.5,ratingCount:2341,prepTime:30,veg:false,bestseller:true,description:'Aromatic basmati rice with tender chicken'},
  {id:2,name:'Veg Biryani',category:'Biryani',price:149,rating:4.3,ratingCount:1823,prepTime:25,veg:true,bestseller:false,description:'Fragrant rice with fresh vegetables'},
  {id:3,name:'Mutton Biryani',category:'Biryani',price:249,rating:4.7,ratingCount:3012,prepTime:40,veg:false,bestseller:true,description:'Slow-cooked mutton with saffron rice'},
  {id:4,name:'Margherita Pizza',category:'Pizza',price:199,rating:4.4,ratingCount:1567,prepTime:20,veg:true,bestseller:true,description:'Classic tomato sauce with mozzarella'},
  {id:5,name:'Pepperoni Pizza',category:'Pizza',price:249,rating:4.6,ratingCount:2134,prepTime:22,veg:false,bestseller:true,description:'Loaded with spicy pepperoni slices'},
  {id:6,name:'BBQ Chicken Pizza',category:'Pizza',price:279,rating:4.5,ratingCount:1890,prepTime:25,veg:false,bestseller:false,description:'Smoky BBQ sauce with grilled chicken'},
  {id:7,name:'Classic Veg Burger',category:'Burger',price:99,rating:4.2,ratingCount:987,prepTime:15,veg:true,bestseller:false,description:'Crispy veggie patty with fresh veggies'},
  {id:8,name:'Chicken Burger',category:'Burger',price:129,rating:4.5,ratingCount:2341,prepTime:15,veg:false,bestseller:true,description:'Juicy chicken patty with special sauce'},
  {id:9,name:'Zinger Burger',category:'Burger',price:149,rating:4.6,ratingCount:3210,prepTime:18,veg:false,bestseller:true,description:'Spicy crispy chicken with coleslaw'},
  {id:10,name:'Butter Chicken',category:'North Indian',price:249,rating:4.8,ratingCount:4521,prepTime:25,veg:false,bestseller:true,description:'Creamy tomato-based chicken curry'},
  {id:11,name:'Paneer Butter Masala',category:'North Indian',price:219,rating:4.6,ratingCount:3210,prepTime:20,veg:true,bestseller:true,description:'Rich paneer in buttery tomato gravy'},
  {id:12,name:'Dal Makhani',category:'North Indian',price:179,rating:4.5,ratingCount:2100,prepTime:20,veg:true,bestseller:false,description:'Slow-cooked black lentils in cream'},
  {id:13,name:'Masala Dosa',category:'South Indian',price:89,rating:4.4,ratingCount:1876,prepTime:15,veg:true,bestseller:true,description:'Crispy dosa with spiced potato filling'},
  {id:14,name:'Idli Sambar',category:'South Indian',price:69,rating:4.3,ratingCount:1234,prepTime:10,veg:true,bestseller:false,description:'Soft idlis with tangy sambar'},
  {id:15,name:'Veg Fried Rice',category:'Chinese',price:149,rating:4.3,ratingCount:1456,prepTime:20,veg:true,bestseller:false,description:'Wok-tossed rice with vegetables'},
  {id:16,name:'Chilli Chicken',category:'Chinese',price:199,rating:4.6,ratingCount:2890,prepTime:25,veg:false,bestseller:true,description:'Crispy chicken in spicy chilli sauce'},
  {id:17,name:'Hakka Noodles',category:'Noodles',price:149,rating:4.4,ratingCount:1678,prepTime:20,veg:false,bestseller:false,description:'Stir-fried noodles with veggies'},
  {id:18,name:'Chocolate Brownie',category:'Desserts',price:99,rating:4.7,ratingCount:2341,prepTime:5,veg:true,bestseller:true,description:'Warm fudgy brownie with ice cream'},
  {id:19,name:'Gulab Jamun',category:'Desserts',price:79,rating:4.5,ratingCount:1890,prepTime:5,veg:true,bestseller:false,description:'Soft milk dumplings in sugar syrup'},
  {id:20,name:'Samosa',category:'Snacks',price:49,rating:4.3,ratingCount:987,prepTime:10,veg:true,bestseller:false,description:'Crispy pastry with spiced potato filling'},
  {id:21,name:'French Fries',category:'Snacks',price:79,rating:4.4,ratingCount:2134,prepTime:10,veg:true,bestseller:true,description:'Golden crispy fries with dipping sauce'},
  {id:22,name:'Pav Bhaji',category:'Snacks',price:99,rating:4.5,ratingCount:1567,prepTime:15,veg:true,bestseller:false,description:'Spiced mashed veggies with buttered pav'},
  {id:23,name:'Mango Shake',category:'Beverages',price:89,rating:4.6,ratingCount:1234,prepTime:5,veg:true,bestseller:true,description:'Fresh mango blended with chilled milk'},
  {id:24,name:'Cold Coffee',category:'Beverages',price:99,rating:4.5,ratingCount:1890,prepTime:5,veg:true,bestseller:false,description:'Creamy iced coffee with chocolate'},
  {id:25,name:'Chocolate Cake',category:'Cake',price:149,rating:4.7,ratingCount:2341,prepTime:5,veg:true,bestseller:true,description:'Rich moist chocolate layer cake'},
  {id:26,name:'Red Velvet Cake',category:'Cake',price:169,rating:4.6,ratingCount:1678,prepTime:5,veg:true,bestseller:false,description:'Classic red velvet with cream cheese'},
  {id:27,name:'Caesar Salad',category:'Salad',price:149,rating:4.3,ratingCount:876,prepTime:10,veg:true,bestseller:false,description:'Crisp romaine with caesar dressing'},
  {id:28,name:'Club Sandwich',category:'Sandwich',price:129,rating:4.4,ratingCount:1234,prepTime:12,veg:false,bestseller:false,description:'Triple-decker with chicken and veggies'},
  {id:29,name:'Spaghetti Bolognese',category:'Pasta',price:199,rating:4.5,ratingCount:1456,prepTime:25,veg:false,bestseller:false,description:'Classic pasta with rich meat sauce'},
  {id:30,name:'Paneer Tikka',category:'Pure Veg',price:199,rating:4.6,ratingCount:2100,prepTime:20,veg:true,bestseller:true,description:'Grilled paneer with tandoori spices'},
]

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState({})
  const [foods, setFoods] = useState(DEMO_FOODS)
  const [categories, setCategories] = useState([...new Set(DEMO_FOODS.map(f => f.category))])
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
      const { data } = await API.get('/foods')
      setFoods(Array.isArray(data) ? data : DEMO_FOODS)
    } catch (e) {
      setFoods(DEMO_FOODS)
    }
  }

  const fetchCategories = async () => {
    try {
      const { data } = await API.get('/foods/categories')
      setCategories(Array.isArray(data) ? data : [...new Set(DEMO_FOODS.map(f => f.category))])
    } catch (e) {
      setCategories([...new Set(DEMO_FOODS.map(f => f.category))])
    }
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
