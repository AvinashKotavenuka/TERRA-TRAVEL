import React, { useState, useEffect } from 'react';
import { useTravel } from '../context/TravelContext';
import { Destination, DestinationType } from '../types';
import { Search, MapPin, Calendar, Star, SlidersHorizontal, ArrowRight, CheckCircle2, CheckCircle, Info, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DestinationsView() {
  const { destinations, setActiveTab, setSelectedDestinationId, selectedDestinationId } = useTravel();

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(1600);
  const [sortBy, setSortBy] = useState<string>('popularity-desc');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Sync with Quick Search from Home Page
  useEffect(() => {
    const cachedQuery = sessionStorage.getItem('home_search_query');
    const cachedType = sessionStorage.getItem('home_filter_type');
    
    if (cachedQuery !== null) {
      setSearchQuery(cachedQuery);
      sessionStorage.removeItem('home_search_query');
    }
    if (cachedType !== null) {
      setSelectedType(cachedType);
      sessionStorage.removeItem('home_filter_type');
    }

    // Handle deep-link destination view standard triggers from featured cards
    if (selectedDestinationId) {
      setExpandedId(selectedDestinationId);
      // Clean selected, letting the user inspect then close normally
      setSelectedDestinationId(null);
    }
  }, [selectedDestinationId, setSelectedDestinationId]);

  // Types list
  const typologies = ['All', 'Beach', 'Mountain', 'Cultural', 'City', 'Adventure'];

  // Handle Filtering & Sorting Logic
  const filteredDestinations = destinations
    .filter((item) => {
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = selectedType === 'All' || item.type === selectedType;
      const matchesPrice = item.price <= maxPrice;

      return matchesSearch && matchesType && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      // Default: popularity-desc
      return b.popularity - a.popularity;
    });

  const handleBookNow = (destId: string) => {
    setSelectedDestinationId(destId);
    setActiveTab('book');
  };

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div className="space-y-8 pb-16" id="destinations-view-container">
      
      {/* Page Title Header */}
      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold">Unveiling Sanctuary Catalogs</span>
        <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">Explore Scenic Horizons</h1>
        <p className="text-sm text-gray-500 max-w-2xl">
          Apply typographic search keys, filter by activity typology levels, or slide pricing variables to find your ideal guided adventure package.
        </p>
      </div>

      {/* SEARCH / FILTERS TOOLBAR WRAPPER */}
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-4" id="filters-toolbar">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          
          {/* 1. Dynamic Search Input */}
          <div className="lg:col-span-5 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords, cities, sanctuaries..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:border-emerald-500 transition-all font-medium"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* 2. Sorting Criteria Dropdown */}
          <div className="lg:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:border-emerald-500 transition-all font-medium text-gray-700 cursor-pointer"
            >
              <option value="popularity-desc">Sort: Trending & Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: Elite Certified</option>
            </select>
          </div>

          {/* 3. Sliding Price Cap Filter */}
          <div className="lg:col-span-4 flex items-center space-x-4 px-2">
            <div className="flex-1">
              <div className="flex justify-between text-xs text-gray-500 mb-1 font-mono">
                <span>Max Price Cap:</span>
                <span className="font-semibold text-emerald-700">${maxPrice} USD</span>
              </div>
              <input
                type="range"
                min="800"
                max="1600"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer h-1.5 bg-gray-100 rounded-lg appearance-none"
              />
            </div>
            <button 
              onClick={() => { setMaxPrice(1600); setSelectedType('All'); setSearchQuery(''); }}
              className="text-xs font-semibold text-emerald-600 hover:underline shrink-0 cursor-pointer"
            >
              Reset All
            </button>
          </div>
        </div>

        {/* Typology filtering Category Pills row */}
        <div className="border-t border-gray-50 pt-4 flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2 font-mono">Typologies:</span>
          {typologies.map((t) => {
            const isSelected = selectedType === t;
            return (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`text-xs px-3.5 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' 
                    : 'bg-white border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* FILTER STAMP STATUS / SUMMARY */}
      <div className="flex justify-between items-center text-xs font-mono text-gray-500 px-1">
        <span>Displaying {filteredDestinations.length} matching sanctuaries</span>
        {selectedType !== 'All' && (
          <span>Filter: <strong className="text-emerald-700">{selectedType}</strong> category</span>
        )}
      </div>

      {/* EMPTY RESULT MESSAGE */}
      {filteredDestinations.length === 0 && (
        <div className="bg-white rounded-2xl py-12 px-6 border border-gray-100 text-center text-gray-500 space-y-4 shadow-xs">
          <div className="w-12 h-12 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto">
            <Info className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-lg text-gray-800">No Sanctuaries Matched</h3>
            <p className="text-sm text-gray-500">Try loosening your keyword filters, sliding up the budget cap, or selecting 'All' typology pills.</p>
          </div>
          <button 
            onClick={() => { setMaxPrice(1600); setSelectedType('All'); setSearchQuery(''); }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* DESTINATIONS LISTING LAYOUT GRID */}
      <div className="grid grid-cols-1 gap-8" id="destinations-listings-grid">
        {filteredDestinations.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <motion.div
              layout="position"
              key={item.id}
              className={`bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${
                isExpanded ? 'border-emerald-200 shadow-lg ring-1 ring-emerald-500/10' : 'border-gray-100 hover:border-gray-200 hover:shadow-md'
              }`}
              id={`destination-card-${item.id}`}
            >
              <div className="flex flex-col lg:flex-row">
                
                {/* Left Side: Thumbnail section */}
                <div className="relative w-full lg:w-96 h-64 lg:h-auto shrink-0 bg-gray-50">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category overlay */}
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-slate-800 text-[10px] font-bold px-3 py-1 rounded-full shadow-xs uppercase tracking-wider">
                    {item.type}
                  </span>
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-emerald-900/95 backdrop-blur-xs text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-xs flex items-center space-x-1 border border-emerald-700/30">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                {/* Right Side: Core Descriptive content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  
                  {/* Header Title & Pricing */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                        {item.title}
                      </h2>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block leading-none">Starting from</span>
                        <span className="text-lg sm:text-xl font-bold font-display text-emerald-600">${item.price} <span className="text-xs font-normal text-gray-400 font-sans">/ pax</span></span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  {/* Short Description */}
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {item.description}
                  </p>

                  {/* Core Meta tags */}
                  <div className="grid grid-cols-3 gap-2 py-1.5 border-y border-gray-50 text-xs text-gray-500 font-mono">
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase block">Duration</span>
                      <span className="font-semibold text-gray-700">{item.duration}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase block">Group Limit</span>
                      <span className="font-semibold text-gray-700">Max {item.maxGroupSize} Guests</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase block">Expert Guide</span>
                      <span className="font-semibold text-emerald-700">Fully Certified</span>
                    </div>
                  </div>

                  {/* Expand button bar and Quick booking */}
                  <div className="flex flex-wrap justify-between items-center gap-4 pt-1">
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="text-emerald-600 hover:text-emerald-700 text-xs font-bold uppercase tracking-wider flex items-center space-x-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Tour Details' : 'View Details & Highlights'}</span>
                      <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>

                    <button
                      onClick={() => handleBookNow(item.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wide px-4 py-2.5 rounded-xl shadow-xs hover:-translate-y-0.5 cursor-pointer transition-transform"
                    >
                      Book Tour
                    </button>
                  </div>

                </div>
              </div>

              {/* EXPANDABLE EXTRA CONTENT WRAPPER */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-gray-100 bg-gray-50/50"
                  >
                    <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Detailed narrative & Includes */}
                      <div className="space-y-5">
                        <div className="space-y-2">
                          <h4 className="text-xs uppercase font-bold tracking-widest text-gray-400 font-mono">Expedition Overview</h4>
                          <p className="text-sm text-gray-600 leading-relaxed font-light">
                            {item.longDescription}
                          </p>
                        </div>

                        {/* Included services */}
                        <div className="space-y-2.5">
                          <h4 className="text-xs uppercase font-bold tracking-widest text-gray-400 font-mono">Comprehensive Package Inclusions</h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                            {item.included.map((inc, i) => (
                              <li key={i} className="flex items-center space-x-2">
                                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Highlights & Quick CTA Column */}
                      <div className="space-y-5 flex flex-col justify-between">
                        <div className="space-y-3.5 bg-white p-5 rounded-xl border border-gray-100">
                          <h4 className="text-xs uppercase font-bold tracking-widest text-emerald-600 font-mono">Curated Highlights</h4>
                          <ul className="space-y-2.5 text-xs text-gray-700">
                            {item.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-start space-x-2.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Quick Booking Calculator and prompt */}
                        <div className="bg-emerald-950 text-white rounded-xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
                          <div className="text-center sm:text-left">
                            <h5 className="text-xs text-emerald-400 font-mono uppercase tracking-wider font-semibold">Ready to lock dates?</h5>
                            <p className="text-xs text-gray-300 mt-1 max-w-xs leading-normal">Our high-availability standard routes fill quickly. Book now to secure guide schedules.</p>
                          </div>
                          <button
                            onClick={() => handleBookNow(item.id)}
                            className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-lg whitespace-nowrap cursor-pointer hover:shadow-md transition-all shrink-0"
                          >
                            Set Booking Parameters
                          </button>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
