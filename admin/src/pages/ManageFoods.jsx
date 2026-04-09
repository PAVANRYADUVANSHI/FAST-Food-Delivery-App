import React, { useEffect, useState } from 'react'
import { API } from '../App'
import toast from 'react-hot-toast'
import { FiTrash2, FiEdit2, FiToggleLeft, FiToggleRight } from 'react-icons/fi'

export default function ManageFoods() {
  const [foods, setFoods] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => { API.get('/foods').then(r => setFoods(r.data)) }, [])

  const deleteFood = async (id) => {
    if (!confirm('Delete this food item?')) return
    await API.delete(`/admin/foods/${id}`)
    setFoods(prev => prev.filter(f => f.id !== id))
    toast.success('Food deleted')
  }

  const toggleAvailable = async (food) => {
    const updated = { ...food, available: !food.available }
    await API.put(`/admin/foods/${food.id}`, { food: updated })
    setFoods(prev => prev.map(f => f.id === food.id ? updated : f))
    toast.success(`${food.name} ${updated.available ? 'enabled' : 'disabled'}`)
  }

  const categories = ['All', ...new Set(foods.map(f => f.category))]
  const filtered = foods.filter(f =>
    (category === 'All' || f.category === category) &&
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black">🍽️ Manage Foods ({foods.length})</h1>
      </div>

      <div className="flex gap-4 mb-6">
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search foods..." className="border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary flex-1" />
        <select value={category} onChange={e => setCategory(e.target.value)}
          className="border rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary">
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['Image','Name','Category','Price','Rating','Status','Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map(food => (
              <tr key={food.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <img src={food.imageUrl || '/placeholder.png'} alt={food.name}
                    className="w-12 h-12 object-cover rounded-lg"
                    onError={e => e.target.src = 'https://via.placeholder.com/48?text=F'} />
                </td>
                <td className="px-4 py-3 font-medium">{food.name}</td>
                <td className="px-4 py-3"><span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs">{food.category}</span></td>
                <td className="px-4 py-3 font-bold text-primary">₹{food.price}</td>
                <td className="px-4 py-3">⭐ {food.rating?.toFixed(1)}</td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleAvailable(food)} className={`flex items-center gap-1 text-xs font-medium ${food.available ? 'text-green-600' : 'text-red-500'}`}>
                    {food.available ? <FiToggleRight size={18} /> : <FiToggleLeft size={18} />}
                    {food.available ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => deleteFood(food.id)} className="text-red-500 hover:text-red-700 transition-colors">
                    <FiTrash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
