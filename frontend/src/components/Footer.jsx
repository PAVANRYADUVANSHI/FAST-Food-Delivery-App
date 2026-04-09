import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-[#1c1c1c] text-white mt-4">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <Logo size="md" />
            <p className="text-gray-400 text-sm leading-relaxed mt-4">
              Delivering happiness to your doorstep in Shivamogga. Fast, fresh, and delicious!
            </p>
            <div className="mt-4 space-y-2">
              <a href="tel:9380542214" className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors">
                📞 +91 9380542214
              </a>
              <a href="mailto:pavanryadavkumsi25@gmail.com" className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors break-all">
                ✉️ pavanryadavkumsi25@gmail.com
              </a>
              <p className="flex items-center gap-2 text-sm text-gray-400">
                📍 Shivamogga, Karnataka - 577201
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['About Us','Careers','Team','Blog','Press'].map(item => (
                <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Help Center','Contact Us','Privacy Policy','Terms of Service','Refund Policy'].map(item => (
                <li key={item}><a href="#" className="hover:text-primary transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-sm uppercase tracking-wider text-gray-300">Download App</h3>
            <p className="text-sm text-gray-400 mb-4">Get the FAST app for faster ordering</p>
            <div className="space-y-3">
              <button className="w-full bg-white/10 hover:bg-white/20 text-sm py-2.5 px-4 rounded-xl transition-colors flex items-center gap-3">
                <span className="text-xl">🍎</span>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400">Download on the</div>
                  <div className="font-semibold text-sm">App Store</div>
                </div>
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 text-sm py-2.5 px-4 rounded-xl transition-colors flex items-center gap-3">
                <span className="text-xl">🤖</span>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400">Get it on</div>
                  <div className="font-semibold text-sm">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2024 FAST Food Delivery. All rights reserved.</p>
          <p className="text-sm text-gray-500">Made with ❤️ in Shivamogga • Java Spring Boot + React</p>
        </div>
      </div>
    </footer>
  )
}
