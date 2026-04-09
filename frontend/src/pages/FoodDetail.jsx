import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getFoodImage } from '../utils/foodImages'

export default function FoodDetail() {
  const { id } = useParams()
  const { API, cart, addToCart, removeFromCart, user } = useApp()
  const navigate = useNavigate()
  const [food, setFood] = useState(null)
  const [reviews, setReviews] = useState([])
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' })
  const [submitting, setSubmitting] = useState(false)
  const qty = cart[id] || 0

  useEffect(() => {
    API.get(`/foods/${id}`).then(r => setFood(r.data)).catch(console.error)
    API.get(`/reviews/${id}`).then(r => setReviews(r.data)).catch(console.error)
  }, [id])

  const submitReview = async (e) => {
    e.preventDefault()
    if (!user) { navigate('/login'); return }
    if (!reviewForm.comment.trim()) return
    setSubmitting(true)
    try {
      await API.post('/reviews', { foodId: id, ...reviewForm })
      const { data } = await API.get(`/reviews/${id}`)
      setReviews(data)
      setReviewForm({ rating: 5, comment: '' })
    } catch (e) { console.error(e) }
    finally { setSubmitting(false) }
  }

  if (!food) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl mb-4 animate-bounce">🍔</div>
        <p className="text-gray-500">Loading...</p>
      </div>
    </div>
  )

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : food.rating?.toFixed(1)

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="max-w-4xl mx-auto px-4 py-6">

        {/* Back */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-primary mb-4 font-medium transition-colors">
          ← Back
        </button>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden h-72 bg-gray-100">
            <img src={getFoodImage(food)} alt={food.name}
              className="w-full h-full object-cover"
              onError={e => e.target.src = `https://picsum.photos/seed/food${food.id}/400/300`} />
            <div className={`absolute top-3 left-3 w-6 h-6 border-2 rounded-sm flex items-center justify-center bg-white ${food.veg ? 'border-green-600' : 'border-red-600'}`}>
              <div className={`w-3 h-3 rounded-full ${food.veg ? 'bg-green-600' : 'bg-red-600'}`} />
            </div>
            {food.bestseller && (
              <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">🔥 BESTSELLER</div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="text-xs bg-orange-100 text-primary font-semibold px-3 py-1 rounded-full">{food.category}</span>
            <h1 className="text-2xl font-black text-dark mt-2">{food.name}</h1>
            <p className="text-gray-500 mt-2 text-sm leading-relaxed">{food.description}</p>

            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1.5 bg-green-600 text-white px-3 py-1.5 rounded-xl">
                <span className="font-bold">★ {avgRating}</span>
              </div>
              <span className="text-gray-500 text-sm">{reviews.length} reviews</span>
              <span className="text-gray-300">•</span>
              <span className="text-gray-500 text-sm">⏱ {food.prepTime} min</span>
            </div>

            <p className="text-3xl font-black text-dark mt-4">₹{food.price}</p>
            <p className="text-xs text-gray-400 mt-1">Inclusive of all taxes</p>

            <div className="mt-6">
              {qty === 0 ? (
                <button onClick={() => { if (!user) navigate('/login'); else addToCart(food.id) }}
                  className="w-full bg-primary text-white font-black py-4 rounded-xl hover:bg-orange-600 transition-all text-base shadow-lg">
                  ADD TO CART
                </button>
              ) : (
                <div className="flex items-center justify-between bg-primary rounded-xl p-2">
                  <button onClick={() => removeFromCart(food.id)} className="text-white font-black text-2xl w-12 h-12 flex items-center justify-center hover:bg-orange-600 rounded-lg transition-colors">−</button>
                  <span className="text-white font-black text-xl">{qty}</span>
                  <button onClick={() => addToCart(food.id)} className="text-white font-black text-2xl w-12 h-12 flex items-center justify-center hover:bg-orange-600 rounded-lg transition-colors">+</button>
                </div>
              )}
            </div>

            <div className="mt-4 p-4 bg-orange-50 rounded-xl text-sm text-gray-600 space-y-1">
              <p>🏪 <strong>{food.restaurant}</strong></p>
              <p>🏷️ {food.category} • {food.veg ? '🟢 Vegetarian' : '🔴 Non-Vegetarian'}</p>
              {food.tags && <p>🔖 {food.tags.split(',').map(t => `#${t.trim()}`).join(' ')}</p>}
            </div>
          </div>
        </div>

        {/* ── REVIEWS SECTION ── */}
        <div className="mt-8 bg-white rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-dark">⭐ Ratings & Reviews</h2>
            <div className="text-center">
              <p className="text-4xl font-black text-dark">{avgRating}</p>
              <div className="flex gap-0.5 justify-center mt-1">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className={`text-lg ${s <= Math.round(avgRating) ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">{reviews.length} reviews</p>
            </div>
          </div>

          {/* Write Review */}
          {user ? (
            <form onSubmit={submitReview} className="bg-gray-50 rounded-2xl p-4 mb-6">
              <h3 className="font-bold text-dark mb-3">Write a Review</h3>
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(s => (
                  <button key={s} type="button"
                    onClick={() => setReviewForm(p => ({ ...p, rating: s }))}
                    className={`text-3xl transition-transform hover:scale-110 ${s <= reviewForm.rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</button>
                ))}
                <span className="ml-2 text-sm text-gray-500 self-center">{reviewForm.rating}/5</span>
              </div>
              <textarea value={reviewForm.comment}
                onChange={e => setReviewForm(p => ({ ...p, comment: e.target.value }))}
                placeholder="Share your experience with this dish..."
                rows={3}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none" />
              <button type="submit" disabled={submitting || !reviewForm.comment.trim()}
                className="mt-3 bg-primary text-white font-bold px-6 py-2.5 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50 text-sm">
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          ) : (
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-6 text-center">
              <p className="text-gray-600 mb-3">Login to write a review</p>
              <button onClick={() => navigate('/login')}
                className="bg-primary text-white font-bold px-6 py-2 rounded-xl hover:bg-orange-600 transition-colors text-sm">
                Login to Review
              </button>
            </div>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p className="text-4xl mb-2">💬</p>
              <p>No reviews yet. Be the first to review!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map(r => (
                <div key={r.id} className="border-b pb-4 last:border-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-white font-black text-sm shrink-0">
                      {r.user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-dark">{r.user?.name || 'User'}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => (
                            <span key={s} className={`text-sm ${s <= r.rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>
                          ))}
                        </div>
                        <span className="text-xs text-gray-400">
                          {new Date(r.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 ml-13 pl-13">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contact */}
        <div className="mt-6 bg-white rounded-2xl p-6">
          <h2 className="text-lg font-bold text-dark mb-4">📞 Need Help?</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:9380542214" className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-4 flex-1 hover:bg-green-100 transition-colors">
              <span className="text-2xl">📞</span>
              <div>
                <p className="font-bold text-dark text-sm">Call Us</p>
                <p className="text-green-700 font-semibold">+91 9380542214</p>
              </div>
            </a>
            <a href="mailto:pavanryadavkumsi25@gmail.com" className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl p-4 flex-1 hover:bg-blue-100 transition-colors">
              <span className="text-2xl">✉️</span>
              <div>
                <p className="font-bold text-dark text-sm">Email Us</p>
                <p className="text-blue-700 font-semibold text-sm">pavanryadavkumsi25@gmail.com</p>
              </div>
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}
