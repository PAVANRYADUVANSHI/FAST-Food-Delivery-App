import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { getFoodImage } from '../utils/foodImages'

const COUPONS = {
  'WELCOME50': { percent: 50, maxDiscount: 100, minOrder: 200 },
  'FAST20':    { percent: 20, maxDiscount: 80,  minOrder: 150 },
  'NEWUSER':   { percent: 30, maxDiscount: 60,  minOrder: 100 },
  'WEEKEND':   { percent: 25, maxDiscount: 120, minOrder: 250 },
}

const INDIA_CITIES = [
  'Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Kolkata','Pune','Ahmedabad',
  'Jaipur','Surat','Lucknow','Kanpur','Nagpur','Indore','Thane','Bhopal','Visakhapatnam',
  'Pimpri','Patna','Vadodara','Ghaziabad','Ludhiana','Agra','Nashik','Faridabad',
  'Meerut','Rajkot','Kalyan','Vasai','Varanasi','Srinagar','Aurangabad','Dhanbad',
  'Amritsar','Navi Mumbai','Allahabad','Ranchi','Howrah','Coimbatore','Jabalpur',
  'Gwalior','Vijayawada','Jodhpur','Madurai','Raipur','Kota','Chandigarh','Guwahati',
  'Solapur','Hubli','Mysore','Tiruchirappalli','Bareilly','Aligarh','Moradabad',
  'Jalandhar','Bhubaneswar','Salem','Warangal','Guntur','Bhiwandi','Saharanpur',
  'Gorakhpur','Bikaner','Amravati','Noida','Jamshedpur','Bhilai','Cuttack','Firozabad',
  'Kochi','Dehradun','Durgapur','Asansol','Nanded','Kolhapur','Ajmer','Gulbarga',
  'Jamnagar','Ujjain','Loni','Siliguri','Jhansi','Ulhasnagar','Jammu','Sangli',
  'Mangalore','Erode','Belgaum','Ambattur','Tirunelveli','Malegaon','Gaya','Jalgaon',
  'Udaipur','Maheshtala','Davanagere','Kozhikode','Kurnool','Rajpur','Bokaro',
  'South Dumdum','Bellary','Patiala','Gopalpur','Agartala','Bhagalpur','Muzaffarnagar',
  'Bhatpara','Panihati','Latur','Dhule','Rohtak','Korba','Bhilwara','Brahmapur',
  'Muzaffarpur','Ahmednagar','Mathura','Kollam','Avadi','Kadapa','Kamarhati',
  'Bilaspur','Shahjahanpur','Bijapur','Rampur','Shivamogga','Shimla','Imphal',
  'Thrissur','Kannur','Ambala','Bikaner','Tirupati','Karnal','Hisar','Bathinda',
]

export default function Checkout() {
  const { cart, foods, cartTotal, placeOrder, clearCart } = useApp()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [couponApplied, setCouponApplied] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [step, setStep] = useState(1) // 1=address, 2=payment, 3=review
  const [citySearch, setCitySearch] = useState('')
  const [showCities, setShowCities] = useState(false)
  const [form, setForm] = useState({
    deliveryName: '', deliveryPhone: '', deliveryAddress: '',
    deliveryCity: 'Shivamogga', deliveryPincode: '', deliveryState: 'Karnataka'
  })

  const deliveryFee = cartTotal - discount >= 299 ? 0 : 40
  const gst = Math.round((cartTotal - discount) * 0.05)
  const total = cartTotal - discount + deliveryFee + gst

  const cartItems = Object.entries(cart).map(([id, qty]) => ({
    food: foods.find(f => f.id === parseInt(id)), qty
  })).filter(i => i.food)

  const applyCoupon = () => {
    const c = COUPONS[coupon.toUpperCase()]
    if (!c) { toast.error('❌ Invalid coupon code'); return }
    if (cartTotal < c.minOrder) { toast.error(`Min order ₹${c.minOrder} required`); return }
    const d = Math.min(cartTotal * c.percent / 100, c.maxDiscount)
    setDiscount(d)
    setCouponApplied(true)
    toast.success(`🎉 Saved ₹${d.toFixed(0)}!`)
  }

  const filteredCities = INDIA_CITIES.filter(c =>
    c.toLowerCase().includes(citySearch.toLowerCase())
  ).slice(0, 8)

  const handleSubmit = async () => {
    if (!form.deliveryName || !form.deliveryPhone || !form.deliveryAddress || !form.deliveryCity) {
      toast.error('Please fill all delivery details')
      setStep(1)
      return
    }
    // Check login
    const token = localStorage.getItem('token')
    if (!token) {
      toast.error('Please login to place order')
      navigate('/login')
      return
    }
    setLoading(true)
    try {
      const items = Object.entries(cart).map(([foodId, quantity]) => ({
        foodId: parseInt(foodId), quantity
      }))
      const orderData = {
        deliveryName: form.deliveryName,
        deliveryPhone: form.deliveryPhone,
        deliveryAddress: form.deliveryAddress + ', ' + form.deliveryState,
        deliveryCity: form.deliveryCity,
        deliveryPincode: form.deliveryPincode || '000000',
        items,
        paymentMethod,
        couponCode: couponApplied ? coupon : null
      }
      const result = await placeOrder(orderData)
      if (paymentMethod === 'STRIPE' && result.sessionUrl) {
        window.location.href = result.sessionUrl
      } else {
        clearCart()
        toast.success('🎉 Order placed successfully!')
        navigate('/order-success')
      }
    } catch (err) {
      console.error(err)
      const msg = err?.response?.data?.message || err?.response?.data || 'Failed to place order'
      toast.error('Error: ' + msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { n:1, label:'Delivery' },
            { n:2, label:'Payment' },
            { n:3, label:'Review' }
          ].map((s, i) => (
            <React.Fragment key={s.n}>
              <button onClick={() => setStep(s.n)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${step >= s.n ? 'bg-primary text-white' : 'bg-white text-gray-400 border'}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${step >= s.n ? 'bg-white text-primary' : 'bg-gray-200 text-gray-500'}`}>{s.n}</span>
                {s.label}
              </button>
              {i < 2 && <div className={`flex-1 h-1 rounded ${step > s.n ? 'bg-primary' : 'bg-gray-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">

            {/* ── STEP 1: DELIVERY ADDRESS ── */}
            {step === 1 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-black text-dark mb-5">📍 Delivery Address</h2>

                {/* Live City Map - OpenStreetMap FREE */}
                <div className="rounded-2xl overflow-hidden border-2 border-primary/20 h-52 mb-5 relative">
                  <div className="absolute top-2 left-2 z-10 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    📍 Delivering to: {form.deliveryCity}
                  </div>
                  <iframe
                    key={form.deliveryCity}
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=68,8,97,37&layer=mapnik&marker=20.5937,78.9629&query=${encodeURIComponent(form.deliveryCity + ', India')}`}
                    width="100%" height="100%"
                    style={{border:0}}
                    title={`Map of ${form.deliveryCity}`}>
                  </iframe>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-gray-600 block mb-1">FULL NAME *</label>
                    <input value={form.deliveryName}
                      onChange={e => setForm(p => ({...p, deliveryName: e.target.value}))}
                      placeholder="Your full name"
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-gray-600 block mb-1">PHONE NUMBER *</label>
                    <input value={form.deliveryPhone}
                      onChange={e => setForm(p => ({...p, deliveryPhone: e.target.value}))}
                      placeholder="+91 XXXXXXXXXX" maxLength={10}
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs font-bold text-gray-600 block mb-1">ADDRESS *</label>
                    <input value={form.deliveryAddress}
                      onChange={e => setForm(p => ({...p, deliveryAddress: e.target.value}))}
                      placeholder="House no, Street, Area, Landmark"
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>

                  {/* City with India search */}
                  <div className="relative">
                    <label className="text-xs font-bold text-gray-600 block mb-1">CITY *</label>
                    <input
                      value={citySearch || form.deliveryCity}
                      onChange={e => { setCitySearch(e.target.value); setShowCities(true) }}
                      onFocus={() => setShowCities(true)}
                      placeholder="Search city..."
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                    {showCities && citySearch && (
                      <div className="absolute top-full mt-1 w-full bg-white rounded-xl shadow-xl border z-50 overflow-hidden">
                        {filteredCities.length > 0 ? filteredCities.map(city => (
                          <button key={city} type="button"
                            onClick={() => {
                              setForm(p => ({...p, deliveryCity: city}))
                              setCitySearch('')
                              setShowCities(false)
                              toast.success(`📍 Delivering to ${city}`)
                            }}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 border-b last:border-0 font-medium flex items-center gap-2">
                            <span className="text-primary">📍</span> {city}
                          </button>
                        )) : (
                          <div className="px-4 py-3 text-sm text-gray-400">No cities found</div>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-600 block mb-1">PINCODE</label>
                    <input value={form.deliveryPincode}
                      onChange={e => setForm(p => ({...p, deliveryPincode: e.target.value}))}
                      placeholder="6-digit pincode" maxLength={6}
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>

                  <div className="col-span-2">
                    <label className="text-xs font-bold text-gray-600 block mb-1">STATE</label>
                    <select value={form.deliveryState}
                      onChange={e => setForm(p => ({...p, deliveryState: e.target.value}))}
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary bg-white">
                      {['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi','Jammu & Kashmir'].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button onClick={() => {
                  if (!form.deliveryName || !form.deliveryPhone || !form.deliveryAddress) {
                    toast.error('Please fill Name, Phone and Address')
                    return
                  }
                  setStep(2)
                }} className="w-full bg-primary text-white font-black py-4 rounded-xl mt-5 hover:bg-orange-600 transition-colors">
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* ── STEP 2: PAYMENT ── */}
            {step === 2 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-lg font-black text-dark mb-5">💳 Payment Method</h2>

                <div className="space-y-3">
                  {[
                    { value:'COD',    icon:'💵', label:'Cash on Delivery',        desc:'Pay when your order arrives' },
                    { value:'UPI',    icon:'📱', label:'UPI / PhonePe / GPay',    desc:'Pay instantly via UPI' },
                    { value:'STRIPE', icon:'💳', label:'Credit / Debit Card',     desc:'Visa, Mastercard, RuPay' },
                  ].map(pm => (
                    <label key={pm.value}
                      className={`flex items-center gap-4 p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === pm.value ? 'border-primary bg-orange-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="payment" value={pm.value}
                        checked={paymentMethod === pm.value}
                        onChange={() => setPaymentMethod(pm.value)}
                        className="accent-primary w-4 h-4" />
                      <span className="text-2xl">{pm.icon}</span>
                      <div>
                        <p className="font-bold text-sm text-dark">{pm.label}</p>
                        <p className="text-xs text-gray-500">{pm.desc}</p>
                      </div>
                      {paymentMethod === pm.value && (
                        <span className="ml-auto text-primary font-bold text-lg">✓</span>
                      )}
                    </label>
                  ))}
                </div>

                {/* UPI QR */}
                {paymentMethod === 'UPI' && (
                  <div className="mt-4 bg-blue-50 border border-blue-200 rounded-2xl p-4 text-center">
                    <p className="font-bold text-dark mb-2">Scan & Pay via UPI</p>
                    <div className="w-32 h-32 bg-white border-2 border-blue-300 rounded-xl mx-auto flex items-center justify-center text-4xl">
                      📱
                    </div>
                    <p className="text-sm text-gray-600 mt-2">UPI ID: fastfood@upi</p>
                    <p className="text-xs text-gray-400">Or pay on delivery after scanning</p>
                  </div>
                )}

                <div className="flex gap-3 mt-5">
                  <button onClick={() => setStep(1)}
                    className="flex-1 border-2 border-gray-300 text-gray-600 font-bold py-3 rounded-xl hover:border-gray-400 transition-colors">
                    ← Back
                  </button>
                  <button onClick={() => setStep(3)}
                    className="flex-1 bg-primary text-white font-black py-3 rounded-xl hover:bg-orange-600 transition-colors">
                    Review Order →
                  </button>
                </div>
              </div>
            )}

            {/* ── STEP 3: REVIEW & PLACE ORDER ── */}
            {step === 3 && (
              <div className="space-y-4">
                {/* Delivery summary */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-dark">📍 Delivering to</h3>
                    <button onClick={() => setStep(1)} className="text-primary text-sm font-semibold">Change</button>
                  </div>
                  <p className="font-semibold text-dark">{form.deliveryName} • {form.deliveryPhone}</p>
                  <p className="text-sm text-gray-600 mt-1">{form.deliveryAddress}, {form.deliveryCity}, {form.deliveryState} {form.deliveryPincode}</p>
                </div>

                {/* Payment summary */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-dark">💳 Payment</h3>
                    <button onClick={() => setStep(2)} className="text-primary text-sm font-semibold">Change</button>
                  </div>
                  <p className="font-semibold text-dark">
                    {paymentMethod === 'COD' ? '💵 Cash on Delivery' : paymentMethod === 'UPI' ? '📱 UPI Payment' : '💳 Card Payment'}
                  </p>
                </div>

                {/* Items */}
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <h3 className="font-bold text-dark mb-3">🛒 Order Items ({cartItems.length})</h3>
                  <div className="space-y-3 max-h-48 overflow-y-auto">
                    {cartItems.map(({ food, qty }) => (
                      <div key={food.id} className="flex items-center gap-3">
                        <img src={getFoodImage(food)} alt={food.name}
                          className="w-12 h-12 object-cover rounded-xl shrink-0"
                          onError={e => e.target.src = 'https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg'} />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-dark">{food.name}</p>
                          <p className="text-xs text-gray-400">x{qty} × ₹{food.price}</p>
                        </div>
                        <p className="font-bold text-dark text-sm">₹{(food.price * qty).toFixed(0)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)}
                    className="flex-1 border-2 border-gray-300 text-gray-600 font-bold py-3 rounded-xl hover:border-gray-400">
                    ← Back
                  </button>
                  <button onClick={handleSubmit} disabled={loading}
                    className="flex-1 bg-primary text-white font-black py-4 rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-60 text-base shadow-lg">
                    {loading ? '⏳ Placing Order...' : `🎉 Place Order ₹${total.toFixed(0)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* ── BILL SUMMARY (always visible) ── */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm sticky top-20">
              <h3 className="font-bold text-dark mb-4">Bill Details</h3>

              {/* Coupon */}
              <div className="mb-4">
                <div className="flex gap-2">
                  <input value={coupon}
                    onChange={e => { setCoupon(e.target.value.toUpperCase()); if(couponApplied){ setDiscount(0); setCouponApplied(false) } }}
                    placeholder="Coupon code"
                    disabled={couponApplied}
                    className="flex-1 border-2 border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary font-semibold uppercase disabled:bg-gray-50" />
                  {couponApplied ? (
                    <button onClick={() => { setDiscount(0); setCouponApplied(false); setCoupon('') }}
                      className="bg-red-500 text-white px-3 py-2 rounded-xl text-xs font-bold">✕</button>
                  ) : (
                    <button onClick={applyCoupon}
                      className="bg-green-500 text-white px-3 py-2 rounded-xl text-xs font-bold">Apply</button>
                  )}
                </div>
                {couponApplied && <p className="text-green-600 text-xs font-semibold mt-1">✅ Saved ₹{discount.toFixed(0)}!</p>}
                {!couponApplied && (
                  <div className="flex gap-1 mt-2 flex-wrap">
                    {Object.keys(COUPONS).map(c => (
                      <button key={c} onClick={() => setCoupon(c)}
                        className="text-[10px] border border-dashed border-primary text-primary px-2 py-0.5 rounded-full hover:bg-orange-50">{c}</button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2 text-sm border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Item Total</span>
                  <span>₹{cartTotal.toFixed(0)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-₹{discount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery Fee</span>
                  {deliveryFee === 0
                    ? <span className="text-green-600 font-semibold">FREE</span>
                    : <span>₹{deliveryFee}</span>}
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">GST (5%)</span>
                  <span>₹{gst}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-black text-base">
                  <span>To Pay</span>
                  <span className="text-primary">₹{total.toFixed(0)}</span>
                </div>
              </div>

              {deliveryFee > 0 && (
                <p className="text-xs text-green-600 bg-green-50 p-2 rounded-lg mt-3 text-center">
                  Add ₹{(299 - (cartTotal - discount)).toFixed(0)} more for FREE delivery!
                </p>
              )}

              <p className="text-center text-xs text-gray-400 mt-3">🔒 100% Secure Payments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
