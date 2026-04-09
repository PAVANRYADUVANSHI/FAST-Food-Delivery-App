import React, { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await axios.post('/api/auth/login', form)
      if (data.role !== 'ADMIN') { toast.error('Admin access only'); return }
      onLogin(data.token)
      toast.success('Welcome, Admin!')
    } catch { toast.error('Invalid credentials') }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
        <h1 className="text-3xl font-black text-center text-primary mb-2">🍔 FAST</h1>
        <p className="text-center text-gray-500 mb-8">Admin Panel Login</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            placeholder="admin@fastfood.com" required
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
          <input type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
            placeholder="Password" required
            className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-primary" />
          <button type="submit" disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
