import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { Compass, Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Footer() {
  const { setActiveTab } = useTravel();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter an email address.');
      return;
    }
    const match = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!match) {
      setErrorMsg('Please enter a valid email.');
      return;
    }
    
    setErrorMsg('');
    setSubscribed(true);
    // Persist mock newsletter subscriber list if needed, or clear email
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  return (
    <footer className="bg-ink text-gray-350 border-t border-stone-850" id="portal-footer">
      {/* Top Newsletter & Branding section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="bg-sage text-white w-9 h-9 rounded-full flex items-center justify-center font-display italic font-bold text-lg select-none">
                T
              </div>
              <span className="font-display font-bold text-xl text-white tracking-widest uppercase">
                Terra <span className="text-clay italic font-normal">Travel</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Unveiling breathtaking corners of the Earth. From azure coastlines to ancient mountain ridges, we engineer highly high-integrity guided travel packages suited for unforgettable memories.
            </p>
            <div className="flex space-x-4 pt-2">
              <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer text-sm">f</span>
              <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer text-sm">t</span>
              <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer text-sm">ig</span>
              <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer text-sm">in</span>
            </div>
          </div>

          {/* Rapid Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-white font-display font-semibold text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => setActiveTab('home')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Home Dashboard
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('destinations')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Browse Destinations
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('book')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Book Customizable Tour
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('contact')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Contact Support Agent
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Direct Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-white font-display font-semibold text-sm uppercase tracking-wider">Agency Headquarter</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-gray-400">742 Travel Gateway Blvd, Suite 200, San Francisco, CA 94103</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-gray-400">+1 (800) 555-TERRA (8377)</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-gray-400">concierge@terratravel.example.com</span>
              </li>
            </ul>
          </div>

          {/* Dynamic Newsletter Subscription */}
          <div className="lg:col-span-3 space-y-4" id="newsletter-subs-block">
            <h3 className="text-white font-display font-semibold text-sm uppercase tracking-wider">Get Special Deals</h3>
            <p className="text-sm text-gray-400">
              Subscribe to unlock quarterly secret discounts, travel tips, and early bird access. Up to 25% off.
            </p>
            {subscribed ? (
              <div className="bg-emerald-950/50 border border-emerald-900 p-4 rounded-xl flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-emerald-300">Successfully Subscribed!</h4>
                  <p className="text-xs text-emerald-400/80 mt-0.5">Welcome traveler. We sent your initial 20% coupon code.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Enter email address"
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 pr-10"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                {errorMsg && (
                  <p className="text-xs text-red-400">{errorMsg}</p>
                )}
              </form>
            )}
            <p className="text-[11px] text-gray-500 font-mono">
              We care about your safety. Unsubscribe whenever with a single click. No spam, ever.
            </p>
          </div>

        </div>

        {/* Bottom copyright barrier footer-notices */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© 2026 TerraTravel Agency Inc. All mock rights reserved. Registered Seller of Travel #ST-39423.</p>
          <div className="flex space-x-6">
            <span className="hover:text-gray-300 cursor-pointer transition-colors">Safety Standards</span>
            <span className="hover:text-gray-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-gray-300 cursor-pointer transition-colors">User Agreements</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
