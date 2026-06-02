import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, CheckCircle, HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { GENERAL_FAQS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactView() {
  const { addMessage, messages } = useTravel();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Status indicators
  const [validated, setValidated] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showNotification, setShowNotification] = useState(false);

  // Accordion FAQ states
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please provide your Full Name.';
    
    if (!email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please provide a valid email structure.';
    }

    if (!subject.trim()) nextErrors.subject = 'A Subject heading is required.';
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Message must consist of at least 10 comprehensive characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    addMessage({ name, email, subject, message });
    
    // Clear forms and show visual success states
    setValidated(true);
    setShowNotification(true);
    
    setTimeout(() => {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setValidated(false);
    }, 1500);

    setTimeout(() => {
      setShowNotification(false);
    }, 6000);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <div className="space-y-16 pb-16" id="contact-view-container">
      
      {/* Title */}
      <div className="space-y-2">
        <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold font-mono">24/7 Premium Assistance</span>
        <h1 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 font-display">Contact Our Advisory Desk</h1>
        <p className="text-sm text-gray-500 max-w-xl">
          Pitch questions to our high-integrity travel architects. Enjoy guaranteed triage response times within 2 business hours.
        </p>
      </div>

      {/* CORE CONTACT LAYOUT: TWO COLUMNS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: CONTACT DETAILS AND HEADQUARTERS SCHEMATIC */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs space-y-5">
            <h2 className="text-sm font-mono font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50 pb-2">Direct Headquarters</h2>
            
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start space-x-3">
                <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-gray-900 font-semibold block">Office Location:</strong>
                  <span>742 Travel Gateway Blvd, Suite 200, San Francisco, CA 94103</span>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-gray-900 font-semibold block">Advisory Hotline:</strong>
                  <span>+1 (800) 555-TERRA (8377)</span>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-gray-900 font-semibold block">Inquiries Email:</strong>
                  <span>concierge@terratravel.example.com</span>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-gray-900 font-semibold block">Business Hours:</strong>
                  <span>Mon - Fri: 8:00 AM - 6:00 PM PST</span>
                  <span className="block text-xs text-gray-400 mt-0.5">Emergency support active on-trip 24/7/365</span>
                </div>
              </li>
            </ul>
          </div>

          {/* CUSTOM INTERACTIVE MAP REPRESENTATION (STYLIZED SVG BUILD) */}
          <div className="bg-emerald-950 text-white p-6 rounded-2xl shadow-md border border-emerald-900 space-y-4">
            <div className="flex justify-between items-center border-b border-emerald-900 pb-2.5">
              <span className="text-xs uppercase font-mono text-emerald-400 font-bold font-display">Live Satellite Pinpoint</span>
              <span className="text-[10px] font-mono font-medium text-gray-400">Coords: 37.7749° N, 122.4194° W</span>
            </div>

            {/* Styled Custom Blueprint Map Element using Tailwind + HTML SVG elements */}
            <div className="relative h-44 bg-emerald-900 rounded-xl overflow-hidden border border-emerald-800">
              {/* Grid abstract paths */}
              <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#a7f3d0" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                {/* Simulated streets lines */}
                <path d="M 0,40 Q 120,60 280,30 L 400,20" fill="none" stroke="#6ee7b7" strokeWidth="3" />
                <path d="M 40,0 Q 80,120 120,200" fill="none" stroke="#6ee7b7" strokeWidth="2.5" />
                <path d="M 220,0 L 220,200" fill="none" stroke="#6ee7b7" strokeWidth="2" />
                <path d="M 0,140 L 400,120" fill="none" stroke="#6ee7b7" strokeWidth="1.5" />
                {/* Park schematic */}
                <rect x="250" y="60" width="80" height="40" fill="#047857" rx="6" opacity="0.6" />
                <text x="260" y="85" fill="#a7f3d0" fontSize="8" fontFamily="sans-serif">Central Plaza</text>
              </svg>

              {/* Pulsing Target Beacon Anchor */}
              <div className="absolute top-1/2 left-[55%] -translate-x-1/2 -translate-y-1/2 z-10">
                <span className="absolute inline-flex h-8 w-8 rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <div className="relative w-4.5 h-4.5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center shadow-md">
                  <div className="w-1.5 h-1.5 bg-emerald-950 rounded-full" />
                </div>
              </div>

              {/* Micro labels */}
              <div className="absolute bottom-3 left-4 bg-emerald-950/90 backdrop-blur-xs px-2.5 py-1 rounded-md text-[9px] font-mono tracking-widest text-[#a7f3d0] border border-emerald-800 uppercase font-medium">
                Headquarter Office Block
              </div>
            </div>

            <p className="text-[11px] text-gray-300 font-light leading-normal">
              Located right off Exit 56 on Travel Gateway Boulevard. Client parking is fully complimentary with validation in high-bay structures.
            </p>
          </div>

        </div>

        {/* RIGHT COLUMN: CONTACT INTAKE FORM */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-xs space-y-6">
          
          <div className="space-y-1">
            <h2 className="text-lg font-bold font-display text-gray-900">Direct Message Channel</h2>
            <p className="text-xs text-gray-500">Provide feedback, report bugs, or request customizable itineraries.</p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-portal-form">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); if (errors.name) delete errors.name; }}
                placeholder="e.g. Liam Sterling"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500 font-medium"
              />
              {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) delete errors.email; }}
                placeholder="e.g. liam@example.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500 font-medium"
              />
              {errors.email && <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>}
            </div>

            {/* Subject heading */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Subject Heading</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => { setSubject(e.target.value); if (errors.subject) delete errors.subject; }}
                placeholder="e.g. Destination customize request or Booking alteration"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500 font-medium"
              />
              {errors.subject && <p className="text-[11px] text-red-500 mt-1">{errors.subject}</p>}
            </div>

            {/* Message block */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 font-mono">Write message</label>
              <textarea
                value={message}
                onChange={(e) => { setMessage(e.target.value); if (errors.message) delete errors.message; }}
                placeholder="Tell us exactly how we can engineer your ultimate travel destination experience..."
                rows={4}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50 focus:bg-white focus:border-emerald-500 font-medium"
              />
              {errors.message && <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>}
            </div>

            {/* Buttons Row with Feedback and Simulation */}
            <div className="pt-2">
              {validated ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center space-x-2 text-emerald-800 text-xs">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Message Triaged Successfully! Thank you.</span>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer inline-flex items-center justify-center space-x-2"
                >
                  <span>Submit Message to Advisory Panel</span>
                  <Send className="w-4 h-4 text-emerald-200" />
                </button>
              )}
            </div>

          </form>

          {/* SIMULATED CONTACT LOG / AUTO-RESPOND NOTIFICATION */}
          {messages.length > 0 && (
            <div className="bg-gray-50 p-4.5 rounded-xl border border-gray-200 space-y-3 font-mono text-xs">
              <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider flex items-center space-x-1.5 leading-none">
                <span>Recent Message Logs</span>
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
              </span>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {messages.map((m) => (
                  <div key={m.id} className="border-b border-gray-250 pb-2 text-gray-600 space-y-1">
                    <p className="flex justify-between text-gray-800">
                      <strong>RE: {m.subject}</strong>
                      <span className="text-[9px] text-gray-400">ID: {m.id}</span>
                    </p>
                    <p className="text-[11px] text-gray-500 font-sans italic">"{m.message}"</p>
                    <p className="text-[9px] text-emerald-600 font-semibold uppercase flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                      <span>Automatic Concierge Auto-Triage: Active advisory response dispatched</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* FREQUENTLY ASKED QUESTIONS ACCORDION (MODULES REVIEW / SECURITY) */}
      <section className="space-y-6" id="faq-accordions-group">
        <div className="max-w-xl space-y-1">
          <span className="text-xs uppercase tracking-widest text-emerald-600 font-bold">Frequently Asked Inquiries</span>
          <h2 className="text-2xl font-bold font-display text-gray-900">Standard Travel Disclosures</h2>
          <p className="text-sm text-gray-500">
            A concise digest of critical pricing, scheduling, and standard guidelines to safeguard tourist deposits.
          </p>
        </div>

        {/* FAQs list */}
        <div className="max-w-3xl space-y-3.5">
          {GENERAL_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div 
                key={idx} 
                className={`transition-all duration-200 overflow-hidden rounded-2xl border ${
                  isOpen 
                    ? 'border-emerald-200 shadow-md ring-1 ring-emerald-500/10 bg-white' 
                    : 'border-gray-150 hover:border-gray-250 bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 cursor-pointer focus:outline-hidden"
                >
                  <span className="font-bold text-gray-800 text-sm md:text-base tracking-tight flex items-center space-x-2">
                    <HelpCircle className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-emerald-600' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-gray-100 bg-gray-50/50"
                    >
                      <p className="p-5 text-sm text-gray-650 leading-relaxed font-normal">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
