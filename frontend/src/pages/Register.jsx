import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'

export default function Register() {
  const { API } = useApp()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' })
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) { setError('Name and Email are required'); return }
    setLoading(true)
    setError('')
    try {
      const { data } = await API.post('/auth/register', form)
      // Auto login after register
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data))
      window.location.href = '/' // full reload to update context
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3"><Logo size="lg" /></div>
          <h1 className="text-2xl font-black text-dark">Create Account</h1>
          <p className="text-gray-500 text-sm mt-1">Join FAST Food Delivery — it's free!</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
            ❌ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">YOUR NAME *</label>
            <input type="text" value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              placeholder="Enter your full name"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              required />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">EMAIL ADDRESS *</label>
            <input type="email" value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              placeholder="any@email.com"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              required />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">PHONE (optional)</label>
            <input type="tel" value={form.phone}
              onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
              placeholder="10-digit mobile number"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">PASSWORD *</label>
            <input type="password" value={form.password}
              onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
              placeholder="Create a password"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
              required />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary text-white font-black py-4 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-60 text-base shadow-lg mt-2">
            {loading ? '⏳ Creating Account...' : '🚀 Create Account & Login'}
          </button>
        </form>

        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl text-xs text-green-700 text-center">
          ✅ No OTP needed • Instant login • Any email works
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  )
}
