import React, { useState } from 'react'
import { API } from '../App'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const CATEGORIES = ['Biryani','Pizza','Burger','Rolls','North Indian','South Indian','Chinese',
  'Desserts','Salad','Sandwich','Pasta','Snacks','Beverages','Cake','Pure Veg','Noodles']

export default function AddFood() {
  const navigate = useNavigate()
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: 'Biryani',
    veg: true, bestseller: false, prepTime: 20, restaurant: '', tags: ''
  })

  const handleImage = (e) => {
    const file = e.target.files[0]
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const fd = new FormData()
      fd.append('food', new Blob([JSON.stringify({ ...form, price: parseFloat(form.price) })], { type: 'application/json' }))
      if (image) fd.append('image', image)
      await API.post('/admin/foods', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      toast.success('Food added successfully!')
      navigate('/foods')
    } catch { toast.error('Failed to add food') }
    finally { setLoading(false) }
  }

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-black mb-8">➕ Add New Food</h1>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-5">

        {/* Image Upload */}
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Food Image</label>
          <div onClick={() => document.getElementById('imgInput').click()}
            className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-primary transition-colors">
            {preview ? <img src={preview} className="w-32 h-32 object-cover rounded-xl mx-auto" /> :
              <div><p className="text-4xl mb-2">📷</p><p className="text-sm text-gray-500">Click to upload image</p></div>}
          </div>
          <input id="imgInput" type="file" accept="image/*" onChange={handleImage} className="hidden" />
        </div>

        {[
          { key: 'name', label: 'Food Name', type: 'text', placeholder: 'e.g. Chicken Biryani' },
          { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe the food...' },
          { key: 'price', label: 'Price (₹)', type: 'number', placeholder: '0.00' },
          { key: 'restaurant', label: 'Restaurant Name', type: 'text', placeholder: 'e.g. Biryani House' },
          { key: 'tags', label: 'Tags (comma-separated)', type: 'text', placeholder: 'spicy,popular,new' },
          { key: 'prepTime', label: 'Prep Time (minutes)', type: 'number', placeholder: '20' },
        ].map(f => (
          <div key={f.key}>
            <label className="text-sm font-medium text-gray-700 block mb-1">{f.label}</label>
            {f.type === 'textarea' ? (
              <textarea value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                placeholder={f.placeholder} rows={3}
                className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none" />
            ) : (
              <input type={f.type} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                placeholder={f.placeholder} required={['name','price'].includes(f.key)}
                className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            )}
          </div>
        ))}

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Category</label>
          <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
            className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.veg} onChange={e => setForm(p => ({ ...p, veg: e.target.checked }))} className="accent-green-500 w-4 h-4" />
            <span className="text-sm font-medium">🟢 Vegetarian</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.bestseller} onChange={e => setForm(p => ({ ...p, bestseller: e.target.checked }))} className="accent-orange-500 w-4 h-4" />
            <span className="text-sm font-medium">🔥 Bestseller</span>
          </label>
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors disabled:opacity-60">
          {loading ? 'Adding...' : 'Add Food Item'}
        </button>
      </form>
    </div>
  )
}
