import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { Search, Compass, ShieldCheck, Award, Heart, MessageSquare, ArrowRight, Sparkles, MapPin, Calendar, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function HomeView() {
  const { setActiveTab, destinations, setSelectedDestinationId } = useTravel();
  const [localSearch, setLocalSearch] = useState('');
  const [localType, setLocalType] = useState('All');

  // Find 3 top popularity destinations for featured grid
  const featured = destinations.slice(0, 3);

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Cache search values in window or localStorage to let DestinationsView read it on mount
    sessionStorage.setItem('home_search_query', localSearch);
    sessionStorage.setItem('home_filter_type', localType);
    setActiveTab('destinations');
  };

  const handleSelectFeatured = (id: string) => {
    setSelectedDestinationId(id);
    setActiveTab('destinations');
    // Also scroll down past hero slightly if needed or just let the destinations view animate details
  };

  const stats = [
    { value: '18k+', label: 'Happy Explorers' },
    { value: '4.95★', label: 'Customer Rating' },
    { value: '100%', label: 'Secure Bookings' },
    { value: '12+', label: 'Years Experience' }
  ];

  const highlights = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: 'Full Financial Protection',
      description: 'Book with absolute calm. Enjoy free modifications, guaranteed itineraries, and robust 100% money-back structural assurances.'
    },
    {
      icon: <Award className="w-6 h-6 text-emerald-600" />,
      title: 'Expert Custom Guidance',
      description: 'Our certified indigenous guides bring language, archaeology, navigation, and local safety protocols straight to your service.'
    },
    {
      icon: <Compass className="w-6 h-6 text-emerald-600" />,
      title: 'Bespoke Premium Lodging',
      description: 'Ditch standard hotel lines. Rest inside luxury Balinese villas, Swiss winter valleys, or authentic Japanese ryokan settings.'
    }
  ];

  const reviews = [
    {
      name: 'Julianne Miller',
      role: 'Solo Backpacker',
      rating: 5,
      comment: 'Booking the Swiss Alps trek was seamless. The guides were exceptionally knowledgeable and the mountain views were unforgettable. TerraTravel handles the minor details flawlessly!',
      avatar: 'JM',
      destination: 'Switzerland'
    },
    {
      name: 'Marcus & Clara Vance',
      role: 'Honeymooners',
      rating: 5,
      comment: 'Our Bali escape was a dream come true. From private villa breakfasts to snorkeling with manta rays, everything was organized to perfection. A truly premium travel designer!',
      avatar: 'MC',
      destination: 'Bali, Indonesia'
    },
    {
      name: 'Dr. Hiroshi Tanaka',
      role: 'Family Explorer',
      rating: 5,
      comment: 'The cultural Kyoto tour gave my children rich memories of ancestral temples. The ryokan dinner was unmatched. Highly recommend Kyoto Historic package with local guides!',
      avatar: 'HT',
      destination: 'Kyoto, Japan'
    }
  ];

  return (
    <div className="space-y-16 pb-16" id="home-view-container">
      
      {/* 1. Epic Hero Banner with Interactive Search */}
      <section className="relative h-[560px] md:h-[620px] rounded-3xl overflow-hidden shadow-2xl flex items-center" id="home-hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80"
            alt="Scenic Epic Road Trip Landscape"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* High Contrast Gradient Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/85 via-gray-900/60 to-transparent" />
        </div>

        {/* Hero Copy Content */}
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 z-10 text-white w-full">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-semibold uppercase tracking-wider border border-emerald-500/30 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unveil The World's Treasures</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05] font-display">
              Journey Beyond Your <span className="text-emerald-400">Imagined</span> Horizons
            </h1>
            <p className="text-base sm:text-lg text-gray-200 font-light leading-relaxed">
              Handcrafted, all-inclusive guided expeditions to earth's most iconic corners. Immerse in local food, premium boutique lodges, and life-changing scenery.
            </p>
            
            {/* Quick Search Widget */}
            <form 
              onSubmit={handleQuickSearchSubmit}
              className="bg-white/95 backdrop-blur-md p-3 rounded-2xl md:rounded-xl shadow-xl border border-white/50 text-gray-800 flex flex-col md:flex-row gap-2.5 max-w-xl transition-all hover:bg-white"
            >
              <div className="flex-1 flex items-center px-2 space-x-2 border-b md:border-b-0 md:border-r border-gray-100 py-1.5">
                <Search className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Where do you want to explore?"
                  className="w-full bg-transparent focus:outline-hidden text-sm pt-0.5"
                />
              </div>
              <div className="w-full md:w-36 flex items-center px-1.5 py-1.5">
                <select
                  value={localType}
                  onChange={(e) => setLocalType(e.target.value)}
                  className="w-full bg-transparent focus:outline-hidden text-sm text-gray-600 font-medium cursor-pointer"
                >
                  <option value="All">All Typologies</option>
                  <option value="Beach">Beach</option>
                  <option value="Mountain">Mountain</option>
                  <option value="Cultural">Cultural</option>
                  <option value="City">City</option>
                  <option value="Adventure">Adventure</option>
                </select>
              </div>
              <button 
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider py-3 md:py-2.5 px-6 rounded-lg transition-colors cursor-pointer text-center whitespace-nowrap"
              >
                Search Tours
              </button>
            </form>

            {/* Quick Suggestions badges */}
            <div className="flex flex-wrap gap-2 pt-1 pb-2 text-xs text-gray-300">
              <span className="font-medium mr-1 select-none">Top Searches:</span>
              {['Bali', 'Kyoto', 'Swiss alps', 'Iceland'].map((term) => (
                <button
                  type="button"
                  key={term}
                  onClick={() => {
                    setLocalSearch(term);
                    sessionStorage.setItem('home_search_query', term);
                    sessionStorage.setItem('home_filter_type', 'All');
                    setActiveTab('destinations');
                  }}
                  className="bg-white/10 hover:bg-white/20 px-2.5 py-0.5 rounded-md transition-colors border border-white/10 cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Trust Metrics Stats Bar */}
      <section className="bg-white rounded-2xl py-8 px-6 border border-gray-100 shadow-xs" id="home-key-stats">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y-0 md:divide-x divide-gray-100">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <span className="block text-3xl md:text-4xl font-bold text-emerald-600 font-display">{stat.value}</span>
              <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Trending Excursions */}
      <section className="space-y-6" id="home-featured-sanctuaries">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2">
          <div>
            <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold">In-Demand Journeys</span>
            <h2 className="text-3xl font-bold font-display text-gray-900 mt-1">Trending Sanctuaries</h2>
          </div>
          <button
            onClick={() => setActiveTab('destinations')}
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1 cursor-pointer transition-colors"
          >
            <span>View all packages ({destinations.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Featured list layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                
                {/* Visual Category badge */}
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-slate-800 text-[11px] font-bold px-3 py-1 rounded-full shadow-xs uppercase tracking-wider">
                  {item.type}
                </span>
                
                {/* Cost badge */}
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-xs text-gray-200 uppercase tracking-widest font-mono -mb-1">From</p>
                  <p className="font-bold text-lg font-display">${item.price} <span className="text-xs font-normal text-gray-300">/ person</span></p>
                </div>
              </div>

              {/* Card details */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-emerald-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 bg-amber-50 rounded-lg px-2 py-1 text-xs font-semibold text-amber-700 shrink-0 border border-amber-100">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                {/* Duration indicator */}
                <div className="flex items-center justify-between font-mono text-xs text-gray-500 border-t border-gray-50 pt-4">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{item.duration}</span>
                  </span>
                  <button 
                    onClick={() => handleSelectFeatured(item.id)}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center space-x-0.5 cursor-pointer hover:underline transition-all"
                  >
                    <span>Inspect Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Brand Value Distinction */}
      <section className="bg-emerald-950 text-emerald-100 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl" id="home-why-us">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-700/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-2xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Our Professional Ethos</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white leading-tight">The TerraTravel Distinction</h2>
            <p className="text-sm sm:text-base text-emerald-200/95 leading-relaxed font-light">
              We do not just curate tourist maps — we engineer custom immersion. Every hotel partner is strictly inspected, and every route is driven by local guides dedicated to historical accuracy and absolute travel convenience.
            </p>
            <div className="pt-2">
              <button 
                onClick={() => setActiveTab('contact')}
                className="bg-white hover:bg-gray-50 text-emerald-950 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer inline-flex items-center space-x-2"
              >
                <span>Ask A Travel Agent</span>
                <MessageSquare className="w-4 h-4 text-emerald-800" />
              </button>
            </div>
          </div>

          {/* Highlights grids */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-1 gap-6">
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-emerald-900/30 border border-emerald-800/40 p-6 rounded-2xl flex flex-col sm:flex-row gap-4 items-start">
                <div className="bg-white p-3 rounded-xl shrink-0 flex items-center justify-center shadow-xs">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold font-display text-base tracking-wide">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-emerald-200/80 mt-1 long-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Authentic Client Reviews */}
      <section className="space-y-6" id="home-customer-testimonials">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold">Genuine Experiences</span>
          <h2 className="text-3xl font-bold font-display text-gray-900">Whispers of Satified Travels</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            Read stories of travelers who chose bespoke guidance to plan their milestones.
          </p>
        </div>

        {/* Reviews columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between space-y-5">
              <div className="space-y-3.5">
                {/* Star rating row */}
                <div className="flex space-x-1">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "{r.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-3.5 pt-4 border-t border-gray-50">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700 font-display font-semibold text-xs shrink-0 select-none shadow-sm">
                  {r.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800 leading-none">{r.name}</h4>
                  <span className="text-[11px] text-gray-500">{r.role} · </span>
                  <span className="text-[11px] text-emerald-600 font-semibold">{r.destination}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Dynamic Visual CTA Banner */}
      <section className="rounded-3xl relative overflow-hidden bg-cover bg-center h-52 flex items-center px-8 md:px-12 text-white shadow-lg" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80')" }}>
        <div className="max-w-xl space-y-3">
          <h3 className="text-2xl font-bold font-display leading-tight">Ready to map out your próximo trek?</h3>
          <p className="text-xs sm:text-sm text-gray-200">
            Sign up or consult our booking engine today. Reserve your dates for as little as $150 downpayment.
          </p>
          <div className="pt-2">
            <button 
              onClick={() => setActiveTab('book')} 
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider py-2.5 px-5 rounded-lg transition-transform hover:-translate-y-0.5 shadow-md cursor-pointer inline-flex items-center space-x-1.5"
            >
              <span>Launch Booking Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
