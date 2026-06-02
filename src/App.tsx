import React from 'react';
import { TravelProvider, useTravel } from './context/TravelContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import DestinationsView from './components/DestinationsView';
import BookingView from './components/BookingView';
import MyBookingsView from './components/MyBookingsView';
import ContactView from './components/ContactView';
import { motion, AnimatePresence } from 'motion/react';

function DashboardSwitch() {
  const { activeTab } = useTravel();

  const renderView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'destinations':
        return <DestinationsView />;
      case 'book':
        return <BookingView />;
      case 'my-bookings':
        return <MyBookingsView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex-grow">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

export default function App() {
  return (
    <TravelProvider>
      <div className="min-h-screen flex flex-col bg-bg-soft text-ink antialiased selection:bg-sage selection:text-white">
        {/* Navigation Top Header */}
        <Header />

        {/* Dynamic Canvas Area */}
        <DashboardSwitch />

        {/* Informative footer */}
        <Footer />
      </div>
    </TravelProvider>
  );
}
