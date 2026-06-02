import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { Compass, Menu, X, Ticket, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const { activeTab, setActiveTab, bookings } = useTravel();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeBookingsCount = bookings.filter(b => b.status === 'Confirmed').length;

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'destinations', label: 'Destinations' },
    { id: 'book', label: 'Book a Tour' },
    { id: 'my-bookings', label: 'My Bookings', badge: activeBookingsCount },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-bg-soft/90 backdrop-blur-md border-b border-stone-200/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
            id="header-brand-logo"
          >
            <div className="bg-sage text-white w-9 h-9 rounded-full flex items-center justify-center shadow-xs transition-all group-hover:bg-clay group-hover:rotate-12 duration-300 font-display italic font-bold text-lg select-none">
              T
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-widest uppercase text-stone-900 group-hover:text-clay transition-colors">
                Terra <span className="text-clay italic font-normal">Travel</span>
              </span>
              <p className="text-[9px] text-stone-400 uppercase tracking-widest font-mono -mt-1 font-semibold">Earth Conscious Expeditions</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" id="nav-desktop-menu">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-emerald-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <span className="relative z-10 flex items-center space-x-1.5">
                    <span>{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="flex items-center justify-center bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-emerald-50/75 rounded-lg border border-emerald-100/50"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Call to action element or short utility booking link */}
          <div className="hidden md:flex items-center space-x-3">
            <button 
              onClick={() => handleNavClick('book')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider px-4.5 py-2.5 rounded-xl shadow-md cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu toggle button */}
          <div className="flex md:hidden items-center">
            {activeBookingsCount > 0 && activeTab !== 'my-bookings' && (
              <button 
                onClick={() => handleNavClick('my-bookings')}
                className="mr-3 bg-emerald-50 text-emerald-700 p-2 rounded-lg flex items-center space-x-1 relative"
              >
                <Ticket className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {activeBookingsCount}
                </span>
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900 p-2 focus:outline-hidden"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 bg-white"
            id="nav-mobile-panel"
          >
            <div className="px-3 pt-2 pb-4 space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between transition-colors ${
                      isActive 
                        ? 'bg-emerald-50 text-emerald-700 border-l-4 border-emerald-600' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <div className="flex items-center space-x-2">
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="bg-emerald-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
              <div className="pt-4 px-4">
                <button
                  onClick={() => handleNavClick('book')}
                  className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl shadow-xs transition-colors"
                >
                  Instant Book
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
