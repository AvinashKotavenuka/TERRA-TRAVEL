import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { Booking } from '../types';
import { Calendar, Users, Briefcase, Ticket, Trash2, XCircle, ChevronDown, CheckSquare, Sparkles, MapPin, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MyBookingsView() {
  const { bookings, cancelBooking, destinations } = useTravel();
  const [selectedTicket, setSelectedTicket] = useState<Booking | null>(null);
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);

  // Helper to find image and metadata for a booking's destination
  const getDestinationMeta = (destId: string) => {
    return destinations.find(d => d.id === destId);
  };

  const handleCancelTrigger = (booking: Booking) => {
    setBookingToCancel(booking);
  };

  const confirmCancellation = () => {
    if (bookingToCancel) {
      cancelBooking(bookingToCancel.id);
      setBookingToCancel(null);
    }
  };

  const handlePrintMockTicket = (booking: Booking) => {
    setSelectedTicket(booking);
  };

  return (
    <div className="space-y-8 pb-16" id="my-bookings-container">
      
      {/* Page Title */}
      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold font-mono">Traveler Security Dashboard</span>
        <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 font-display">My Bookings & Reservations</h1>
        <p className="text-sm text-gray-500 max-w-xl">
          Track upcoming departures, download mock entry boarding tickets, or request security cancellations inside our authorized concierge console.
        </p>
      </div>

      {/* EMPTY BOOKINGS CHECK */}
      {bookings.length === 0 ? (
        <div className="bg-white border border-gray-150 py-16 px-6 rounded-2xl text-center space-y-4 max-w-lg mx-auto shadow-xs">
          <div className="w-12 h-12 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto">
            <Ticket className="w-6 h-6 text-gray-400" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-lg text-gray-900 font-display">No Tour Reservations Found</h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">Your reservation terminal is current empty. Let's browse stunning destinations and select active guides to register departure dates!</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: ACTIVE LISTINGS OF REGISTERED DEPARTURES */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Active Departure Logs</h2>
            {bookings.map((b) => {
              const meta = getDestinationMeta(b.destinationId);
              const isCancelled = b.status === 'Cancelled';
              return (
                <div 
                  key={b.id}
                  className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                    isCancelled ? 'border-gray-100 bg-gray-100/50 opacity-75' : 'border-gray-150 shadow-xs'
                  }`}
                  id={`booking-card-${b.id}`}
                >
                  <div className="flex flex-col sm:flex-row">
                    
                    {/* Small preview thumbnail */}
                    {meta && (
                      <div className="w-full sm:w-44 h-36 sm:h-auto shrink-0 relative bg-gray-50">
                        <img
                          src={meta.image}
                          alt={meta.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <span className="absolute bottom-2 left-3 text-white text-[10px] font-mono leading-none bg-black/60 px-2.5 py-1 rounded-sm">
                          {meta.type}
                        </span>
                      </div>
                    )}

                    {/* Details structure */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold text-emerald-600 font-mono tracking-wider uppercase block">
                            CONFIRMATION ID: {b.id}
                          </span>
                          <h3 className="font-bold text-base text-gray-900 font-display">
                            {b.tourTitle}
                          </h3>
                        </div>
                        <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-md ${
                          isCheckedStatus(b.status)
                        }`}>
                          {b.status}
                        </span>
                      </div>

                      {/* Specs */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-gray-500 font-mono py-1.5 border-y border-gray-50">
                        <div>
                          <span className="text-[9px] text-gray-400 block uppercase">Depart Date</span>
                          <span className="font-semibold text-gray-700">{b.bookingDate}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-400 block uppercase">traveler count</span>
                          <span className="font-semibold text-gray-700">{b.guestsCount} Pax</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-400 block uppercase">Services level</span>
                          <span className="font-semibold text-gray-700">{b.packageType}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-gray-400 block uppercase">paid value</span>
                          <span className="font-semibold text-emerald-600">${b.totalCost} USD</span>
                        </div>
                      </div>

                      {/* Notes / Requests */}
                      {b.specialRequests && (
                        <div className="text-[11px] text-gray-500 bg-gray-50 p-2 rounded-lg leading-normal italic">
                          <strong>Note:</strong> "{b.specialRequests}"
                        </div>
                      )}

                      {/* Action triggers */}
                      <div className="flex flex-wrap justify-between items-center gap-4 pt-1">
                        <div>
                          {!isCancelled && (
                            <button
                              onClick={() => handlePrintMockTicket(b)}
                              className="text-emerald-600 hover:text-emerald-700 font-semibold text-xs flex items-center space-x-1 cursor-pointer"
                            >
                              <Printer className="w-4 h-4" />
                              <span>Inspect Boarding Ticket</span>
                            </button>
                          )}
                        </div>

                        {!isCancelled && (
                          <button
                            onClick={() => handleCancelTrigger(b)}
                            className="text-red-500 hover:text-red-700 font-semibold text-xs flex items-center space-x-1 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Cancel Reservation</span>
                          </button>
                        )}
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT PANEL: PACKING AND CHECKLIST PREPARATION */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Traveler Checklist</h2>
            
            <div className="bg-emerald-950 text-white rounded-2xl p-6 shadow-md border border-emerald-900 space-y-4">
              <div className="flex items-center space-x-2 text-emerald-400">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-display font-semibold text-sm uppercase tracking-wide">Pre-Departure Tasks</h3>
              </div>
              <p className="text-xs text-emerald-200/80 leading-relaxed font-light">
                Secure peaceful transit. Go down standard checks before arriving at host terminals:
              </p>
              
              <ul className="space-y-3 pt-1 text-xs text-gray-200">
                <li className="flex items-start space-x-2">
                  <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-500 rounded-sm" id="c1" />
                  <label htmlFor="c1" className="cursor-pointer select-none">Verify passport validity (at least 6 months)</label>
                </li>
                <li className="flex items-start space-x-2">
                  <input type="checkbox" defaultChecked className="mt-0.5 accent-emerald-500 rounded-sm" id="c2" />
                  <label htmlFor="c2" className="cursor-pointer select-none">Store down confirmed TerraTravel Ticket receipt</label>
                </li>
                <li className="flex items-start space-x-2">
                  <input type="checkbox" className="mt-0.5 accent-emerald-500 rounded-sm" id="c3" />
                  <label htmlFor="c3" className="cursor-pointer select-none">Verify high-altitude gear checklists</label>
                </li>
                <li className="flex items-start space-x-2">
                  <input type="checkbox" className="mt-0.5 accent-emerald-500 rounded-sm" id="c4" />
                  <label htmlFor="c4" className="cursor-pointer select-none">Notify primary bank of international flight routing</label>
                </li>
              </ul>
              <div className="border-t border-emerald-900 pt-3 text-[10px] text-emerald-300 font-mono">
                Need on-ground coordination? Chat with our support concierge any hour of the day.
              </div>
            </div>
          </div>

        </div>
      )}

      {/* MODAL PRINTABLE MOCK TICKET */}
      <AnimatePresence>
        {selectedTicket && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full border border-gray-100 p-6 md:p-8 space-y-6 relative"
            >
              <button 
                onClick={() => setSelectedTicket(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 bg-gray-50 rounded-full"
              >
                <XCircle className="w-5 h-5" />
              </button>

              <div className="text-center space-y-1 pb-4 border-b border-gray-100">
                <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">Official Boarding Voucher</span>
                <h3 className="font-bold text-xl font-display text-gray-900 mt-1">TerraTravel Express Pass</h3>
                <p className="text-xs text-gray-400">Present this boarding pass alongside original ID to coordinate guide schedules.</p>
              </div>

              {/* Boarding Ticket body */}
              <div className="border-2 border-dashed border-emerald-600/30 rounded-2xl p-5 bg-emerald-50/20 relative space-y-4 text-xs text-gray-700">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] uppercase font-mono text-gray-400 block">Lead Explorer</span>
                    <strong className="text-sm text-gray-900 font-bold">{selectedTicket.userName}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase font-mono text-gray-400 block">Reservation Code</span>
                    <strong className="text-sm text-emerald-700 font-mono font-bold">{selectedTicket.id}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-emerald-600/10 pt-4">
                  <div>
                    <span className="text-[9px] uppercase font-mono text-gray-400 block">Excursion Route</span>
                    <span className="font-bold text-gray-800">{selectedTicket.tourTitle}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase font-mono text-gray-400 block">Departure Date</span>
                    <span className="font-bold text-gray-800">{selectedTicket.bookingDate}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-emerald-600/10 pt-4 font-mono text-[10px]">
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase block">Size</span>
                    <strong className="text-gray-800">{selectedTicket.guestsCount} Pax</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase block">Tier Class</span>
                    <strong className="text-gray-800">{selectedTicket.packageType}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-gray-400 uppercase block">Guide Service</span>
                    <strong className="text-emerald-700">{selectedTicket.guideRequested ? 'Bilingual Requested' : 'None'}</strong>
                  </div>
                </div>

                {/* Simulated Barcode */}
                <div className="border-t border-dashed border-gray-200 pt-5 flex flex-col items-center space-y-1">
                  <div className="w-full h-11 bg-gray-900 rounded-sm flex items-center justify-between px-2 text-white font-mono text-[9px] select-none tracking-[6px] text-center overflow-hidden">
                    ||||||| | ||||| | |||||| || | |||| ||| ||| | ||||| | |||
                  </div>
                  <span className="text-[9px] text-gray-400 font-mono">DIGITAL VOUCHER ONLY - VERIFIABLE CLOUD TRANSACTION</span>
                </div>

              </div>

              {/* Modal footer Close */}
              <div className="text-center pt-2">
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  Close Pass Visualizer
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL CANCEL CONFIRMATION */}
      <AnimatePresence>
        {bookingToCancel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-md w-full border border-gray-100 p-6 md:p-8 space-y-6 relative"
            >
              <button 
                onClick={() => setBookingToCancel(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 bg-gray-50 rounded-full"
              >
                <XCircle className="w-5 h-5" />
              </button>

              <div className="text-center space-y-2">
                <div className="mx-auto w-12 h-12 bg-red-50 text-clay rounded-full flex items-center justify-center">
                  <Trash2 className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xl font-display text-gray-900 mt-2">Cancel Excursion?</h3>
                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  Are you absolutely sure you want to cancel your reservation for <strong className="text-gray-800 font-bold">{bookingToCancel.tourTitle}</strong>? 
                  You will receive a 100% travel credit notice in accordance with our earth-conscious expedition guidelines.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setBookingToCancel(null)}
                  className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs uppercase px-4 py-3 rounded-xl cursor-pointer font-sans"
                >
                  Keep Reservation
                </button>
                <button
                  onClick={confirmCancellation}
                  className="bg-[#B67352] hover:bg-opacity-90 text-white font-bold text-xs uppercase px-4 py-3 rounded-xl cursor-pointer font-sans"
                >
                  Confirm Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Utility styling switcher
function isCheckedStatus(status: 'Pending' | 'Confirmed' | 'Cancelled') {
  if (status === 'Confirmed') return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/30';
  if (status === 'Cancelled') return 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/30';
  return 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/30';
}
