import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'

export default function Login() {
  const { login, loading } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const ok = await login(form.email, form.password)
    if (ok) navigate('/')
    else setError('Invalid email or password. Please try again.')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3"><Logo size="lg" /></div>
          <h1 className="text-2xl font-black text-dark">Welcome Back!</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to order delicious food</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
            ❌ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">EMAIL ADDRESS</label>
            <input type="email" value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              placeholder="your@email.com"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              required autoFocus />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">PASSWORD</label>
            <input type="password" value={form.password}
              onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
              placeholder="Your password"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              required />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary text-white font-black py-4 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-60 text-base shadow-lg">
            {loading ? '⏳ Signing in...' : '🔑 Sign In'}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
          <p className="font-bold mb-1">🔑 Demo Admin Login:</p>
          <p>Email: admin@fastfood.com</p>
          <p>Password: admin123</p>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          New here?{' '}
          <Link to="/register" className="text-primary font-bold hover:underline">Create Free Account</Link>
        </p>
      </div>
    </div>
  )
}
