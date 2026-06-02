import React, { useState, useEffect } from 'react';
import { useTravel } from '../context/TravelContext';
import { PackageType, Booking } from '../types';
import { Calendar, Users, Briefcase, Award, CheckSquare, ShieldAlert, CheckCircle, ArrowRight, ArrowLeft, Heart } from 'lucide-react';

export default function BookingView() {
  const { destinations, selectedDestinationId, setSelectedDestinationId, addBooking, setActiveTab } = useTravel();

  // Selected tour ID
  const [destId, setDestId] = useState<string>(destinations[0]?.id || '');
  
  // Form State fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [guests, setGuests] = useState<number>(2);
  const [pkgType, setPkgType] = useState<PackageType>('Standard');
  const [guideRequested, setGuideRequested] = useState<boolean>(false);
  const [specialRequests, setSpecialRequests] = useState('');
  const [termsAgreed, setTermsAgreed] = useState<boolean>(false);

  // Success state
  const [savedBooking, setSavedBooking] = useState<Booking | null>(null);

  // Validation state
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Get selected destination structure
  const currentDest = destinations.find(d => d.id === destId);

  // Sync if selected from destinations page deep link
  useEffect(() => {
    if (selectedDestinationId) {
      setDestId(selectedDestinationId);
      // clean state trigger
      setSelectedDestinationId(null);
    }
  }, [selectedDestinationId, setSelectedDestinationId]);

  // Tomorrow's date validation helper string
  const getTomorrowDateString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Perform Realtime price calculations
  const calculateCosts = () => {
    if (!currentDest) return { base: 0, packageModifier: 0, guideFee: 0, tax: 0, total: 0 };
    
    const base = currentDest.price * guests;
    
    let pkgMultiplier = 0;
    if (pkgType === 'Standard') pkgMultiplier = 0.15; // +15%
    if (pkgType === 'Luxury') pkgMultiplier = 0.40; // +40%
    const packageModifier = base * pkgMultiplier;

    const guideFee = guideRequested ? 150 : 0; // Flat fee
    const tax = (base + packageModifier + guideFee) * 0.08; // 8% Tax & Conservation Fee
    
    const total = base + packageModifier + guideFee + tax;

    return {
      base: Math.round(base),
      packageModifier: Math.round(packageModifier),
      guideFee,
      tax: Math.round(tax),
      total: Math.round(total)
    };
  };

  const { base, packageModifier, guideFee, tax, total } = calculateCosts();

  // Validate and submit
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!fullName.trim()) errors.fullName = 'Full Name is required.';
    if (!email.trim()) {
      errors.email = 'Email Address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) errors.email = 'Please provide a valid email structure.';
    }
    
    if (!phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else {
      const phoneRegex = /^[+]?[0-9\s-]{7,15}$/;
      if (!phoneRegex.test(phone)) errors.phone = 'Provide a valid contact phone representation.';
    }

    if (!bookingDate) {
      errors.bookingDate = 'Please select a departure date.';
    } else {
      const selected = new Date(bookingDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selected < today) {
        errors.bookingDate = 'Departure date cannot exist in the past.';
      }
    }

    if (guests < 1) {
      errors.guests = 'At least 1 explorer is required.';
    } else if (currentDest && guests > currentDest.maxGroupSize) {
      errors.guests = `This package restricts group capacity to maximum ${currentDest.maxGroupSize} guests.`;
    }

    if (!termsAgreed) {
      errors.terms = 'You must review and agree to our travel liability terms.';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      // Scroll to error banner smoothly
      const errBanner = document.getElementById('error-notices-anchor');
      if (errBanner) errBanner.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // Success! Clear error boundaries and add to state database context
    setValidationErrors({});
    
    const newBooking = addBooking({
      destinationId: destId,
      tourTitle: currentDest?.title || 'Bespoke Private Expedition',
      userName: fullName,
      userEmail: email,
      userPhone: phone,
      bookingDate,
      guestsCount: guests,
      packageType: pkgType,
      guideRequested,
      totalCost: total,
      specialRequests: specialRequests.trim() || undefined
    });

    setSavedBooking(newBooking);
  };

  const handleResetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setBookingDate('');
    setGuests(2);
    setPkgType('Standard');
    setGuideRequested(false);
    setSpecialRequests('');
    setTermsAgreed(false);
    setSavedBooking(null);
  };

  // SUCCESS REPORT PANEL
  if (savedBooking) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-gray-100 shadow-xl rounded-3xl p-8 space-y-8 text-center" id="booking-success-card">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
          <CheckCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-mono uppercase bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold">Transaction Confirmed</span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-gray-900">Adventure Reserved Successfully!</h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            Your booking request has been securely processed. A digital copy of your itinerary details and confirmation QR have been sent directly to <strong className="text-gray-900 font-semibold">{savedBooking.userEmail}</strong>.
          </p>
        </div>

        {/* Breakdown Ticket */}
        <div className="border border-dashed border-gray-200 bg-gray-50/50 rounded-2xl p-6 text-left space-y-4 max-w-md mx-auto font-mono text-xs text-gray-600 relative overflow-hidden">
          {/* Side holes decorations on ticket layout */}
          <div className="absolute top-1/2 -left-3 w-6 h-6 bg-white rounded-full border border-gray-200 -translate-y-1/2" />
          <div className="absolute top-1/2 -right-3 w-6 h-6 bg-white rounded-full border border-gray-200 -translate-y-1/2" />

          <div className="flex justify-between font-bold text-gray-800 text-sm">
            <span>RES # {savedBooking.id}</span>
            <span className="text-emerald-700 font-semibold uppercase">{savedBooking.status}</span>
          </div>

          <div className="border-t border-gray-100 pt-3.5 space-y-2 text-gray-700">
            <p className="flex justify-between"><span>Tour Name:</span> <strong className="text-gray-900 truncate max-w-[240px]">{savedBooking.tourTitle}</strong></p>
            <p className="flex justify-between"><span>Lead Traveler:</span> <strong className="text-gray-900">{savedBooking.userName}</strong></p>
            <p className="flex justify-between"><span>Departure Date:</span> <strong className="text-gray-900">{savedBooking.bookingDate}</strong></p>
            <p className="flex justify-between"><span>Traveler size:</span> <strong className="text-gray-900">{savedBooking.guestsCount} Pax</strong></p>
            <p className="flex justify-between"><span>Tier class:</span> <strong className="text-gray-900">{savedBooking.packageType} Service</strong></p>
            <p className="flex justify-between"><span>Local Guide:</span> <strong className="text-gray-900">{savedBooking.guideRequested ? 'Yes' : 'No'}</strong></p>
          </div>

          <div className="border-t border-gray-100 pt-3.5 flex justify-between font-bold text-base text-gray-950 font-sans">
            <span>Total Cost Paid:</span>
            <span className="text-emerald-600 font-display">${savedBooking.totalCost} USD</span>
          </div>
        </div>

        {/* CTA triggers */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            onClick={() => { setActiveTab('my-bookings'); }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider py-3 px-6 rounded-xl cursor-pointer shadow-md flex items-center justify-center space-x-1"
          >
            <span>My Reservations Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleResetForm}
            className="bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-xs uppercase tracking-wider py-3 px-6 rounded-xl cursor-pointer border border-gray-200"
          >
            Book Another Tour
          </button>
        </div>
      </div>
    );
  }

  // CORE FORM AND CALCULATOR INTERFACE
  return (
    <div className="space-y-8 pb-16" id="booking-entry-container">
      
      {/* View Title */}
      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold font-mono">Real-time Booking Console</span>
        <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900">Custom Order Parameters</h1>
        <p className="text-sm text-gray-500 max-w-xl">
          Complete individual lead traveler inputs and match luxury lodging options to reserve your exclusive expedition.
        </p>
      </div>

      {/* ERROR SUMMARY BOX */}
      {Object.keys(validationErrors).length > 0 && (
        <div 
          className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start space-x-3 text-red-800 text-xs" 
          id="error-notices-anchor"
        >
          <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold font-display">Kindly resolve the following inputs:</h4>
            <ul className="list-disc list-inside space-y-0.5 text-red-700 font-light">
              {Object.values(validationErrors).map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* SPLIT SCREEN WORKSPACE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: THE SUBMISSION FORM */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-xs">
          <form onSubmit={handleBookingSubmit} className="space-y-6" id="booking-lead-form">
            
            <h2 className="text-lg font-bold font-display text-gray-900 border-b border-gray-50 pb-3">Traveler & Logistics Details</h2>

            <div className="space-y-4">
              {/* Tour target selection dropdown */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Select Excursion Route</label>
                <select
                  value={destId}
                  onChange={(e) => setDestId(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500 cursor-pointer font-semibold text-gray-800"
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title} (${d.price} Base / person)
                    </option>
                  ))}
                </select>
              </div>

              {/* Grid: Full Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Liam Sterling"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500"
                  />
                  {validationErrors.fullName && <p className="text-[11px] text-red-500 mt-1">{validationErrors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. liam@example.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500"
                  />
                  {validationErrors.email && <p className="text-[11px] text-red-500 mt-1">{validationErrors.email}</p>}
                </div>
              </div>

              {/* Grid: Phone & Booking Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Contact Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +1 (555) 019-2834"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500"
                  />
                  {validationErrors.phone && <p className="text-[11px] text-red-500 mt-1">{validationErrors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Departure Date</label>
                  <input
                    type="date"
                    min={getTomorrowDateString()}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500"
                  />
                  {validationErrors.bookingDate && <p className="text-[11px] text-red-500 mt-1">{validationErrors.bookingDate}</p>}
                </div>
              </div>

              {/* Grid: Visitor Count & Accommodation Tier Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Number of Explorers</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      min="1"
                      max={currentDest?.maxGroupSize || 12}
                      value={guests}
                      onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500"
                    />
                    <div className="text-xs text-gray-400 shrink-0 select-none">
                      (Max {currentDest?.maxGroupSize || 12})
                    </div>
                  </div>
                  {validationErrors.guests && <p className="text-[11px] text-red-500 mt-1">{validationErrors.guests}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Service accommodation Tier</label>
                  <select
                    value={pkgType}
                    onChange={(e) => setPkgType(e.target.value as PackageType)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500 cursor-pointer font-medium text-gray-700"
                  >
                    <option value="Economy">Economy Excursions (Base Fare)</option>
                    <option value="Standard">Standard Package (+15%)</option>
                    <option value="Luxury">Luxury Elite Level (+40%)</option>
                  </select>
                </div>
              </div>

              {/* Checkbox: Private Guide requested */}
              <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="guide-requested-box"
                  checked={guideRequested}
                  onChange={(e) => setGuideRequested(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 border-gray-300 rounded-sm focus:ring-emerald-500 mt-1 cursor-pointer"
                />
                <div>
                  <label htmlFor="guide-requested-box" className="text-xs font-bold text-gray-800 block cursor-pointer">
                    Request Private Bilingual Native Guide? (+ $150 USD flat fee)
                  </label>
                  <p className="text-[11px] text-gray-500 leading-normal mt-0.5">
                    Provides focused historical guidance, private transport channels, translations, and customized itinerary pacing. Highly recommended.
                  </p>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Special Needs & Accommodations (Optional)</label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Share detail concerning wheelchair accessibility, vegan meal plans, allergies, or milestone events..."
                  rows={2}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500"
                />
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start space-x-2.5 pt-2">
                <input
                  type="checkbox"
                  id="terms-checkbox"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 border-gray-300 rounded-sm focus:ring-emerald-500 mt-0.5 cursor-pointer"
                />
                <label htmlFor="terms-checkbox" className="text-xs text-gray-500 leading-relaxed cursor-pointer select-none">
                  I signify review and full agreement towards TerraTravel’s <strong className="text-gray-800 font-semibold underline">Cancellation policies</strong> (Full refund inside 14 departure days) and standard liability forms.
                </label>
              </div>
              {validationErrors.terms && <p className="text-[11px] text-red-500 mt-1">{validationErrors.terms}</p>}

            </div>

            {/* Direct Submit */}
            <div className="pt-4 border-t border-gray-100">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer text-center"
              >
                Confirm Booking & Authorize Ticket
              </button>
            </div>

          </form>
        </div>

        {/* RIGHT COLUMN: CALCULATOR SUMMARY PREVIEW */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Chosen Destination card thumbnail */}
          {currentDest && (
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs">
              <div className="relative h-44">
                <img
                  src={currentDest.image}
                  alt={currentDest.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute top-3 left-3 bg-emerald-600 text-white text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-sm">
                  Excursion Route
                </span>
                <div className="absolute bottom-3 left-4 text-white">
                  <h3 className="font-bold text-base font-display">{currentDest.title}</h3>
                  <p className="text-[11px] text-gray-200">{currentDest.location}</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50/50 text-xs text-gray-600 leading-relaxed italic border-t border-gray-50">
                "{currentDest.description}"
              </div>
            </div>
          )}

          {/* Core dynamic math summary */}
          <div className="bg-gray-900 text-gray-100 rounded-2xl p-6 shadow-md border border-gray-800 space-y-5" id="billing-summary-block">
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-widest border-b border-gray-800 pb-3">Billing Estimate Profile</h3>

            <div className="space-y-3.5 font-mono text-xs">
              
              <div className="flex justify-between">
                <span className="text-gray-400">Base Fare ({guests} Pax):</span>
                <span className="text-white font-medium">${base} USD</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Accomodation class ({pkgType}):</span>
                <span className="text-white font-medium">
                  {pkgType === 'Economy' ? '$0 USD (Base)' : `+$${packageModifier} USD`}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Private Native Guide:</span>
                <span className="text-white font-medium">
                  {guideRequested ? '+$150 USD' : '$0 USD'}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Tax & Conservation fee:</span>
                <span className="text-white font-medium">
                  +${tax} USD (8%)
                </span>
              </div>

              <div className="border-t border-gray-800 pt-3.5 flex justify-between font-sans font-bold text-lg text-white">
                <span>Final Total Sum:</span>
                <span className="text-emerald-400 font-display">${total} USD</span>
              </div>

            </div>

            <div className="bg-gray-800/50 border border-gray-800 p-4 rounded-xl text-[11px] text-gray-400 leading-relaxed font-light">
              <p className="font-semibold text-gray-300 mb-1">Price Trust Agreement:</p>
              Prices shown correspond to guaranteed group rates. No supplemental local fees, destination premiums, or unrequested tips will ever be charged. Deposit guarantees safety.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
