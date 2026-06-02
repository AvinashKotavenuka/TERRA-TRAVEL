import React, { createContext, useContext, useState, useEffect } from 'react';
import { Destination, Booking, ContactMessage, PackageType } from '../types';
import { DESTINATIONS } from '../data';

interface TravelContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedDestinationId: string | null;
  setSelectedDestinationId: (id: string | null) => void;
  bookings: Booking[];
  addBooking: (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking;
  cancelBooking: (id: string) => void;
  confirmBooking: (id: string) => void;
  destinations: Destination[];
  messages: ContactMessage[];
  addMessage: (message: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
}

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<string>('home');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Page tracking scroll-to-top transition
  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Hydrate bookings on start
  useEffect(() => {
    const cached = localStorage.getItem('tourism_portal_bookings');
    if (cached) {
      try {
        setBookings(JSON.parse(cached));
      } catch (e) {
        console.error('Failed to parse cached bookings', e);
      }
    } else {
      // Seed a beautiful past mock booking to make "My Bookings" look rich on load
      const defaultBooking: Booking = {
        id: 'B-1025',
        destinationId: 'kyoto',
        tourTitle: 'Historic Kyoto Exploration',
        userName: 'Samantha Green',
        userEmail: 'samantha.g@example.com',
        userPhone: '+1 (555) 762-4321',
        bookingDate: '2026-10-14',
        guestsCount: 2,
        packageType: 'Luxury',
        guideRequested: true,
        totalCost: 2440, // Base price 1120 * 2 + Luxury options & guide
        status: 'Confirmed',
        createdAt: '2026-05-20T10:30:00Z',
        specialRequests: 'Celebrating our anniversary! A quiet, high-integrity tea room setting is highly desired.'
      };
      setBookings([defaultBooking]);
      localStorage.setItem('tourism_portal_bookings', JSON.stringify([defaultBooking]));
    }

    const cachedMsgs = localStorage.getItem('tourism_portal_messages');
    if (cachedMsgs) {
      try {
        setMessages(JSON.parse(cachedMsgs));
      } catch (e) {
        console.error('Failed to parse messages', e);
      }
    }
  }, []);

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const nextId = 'B-' + Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      ...bookingData,
      id: nextId,
      status: 'Confirmed', // Immediate simulation confirmation adds pure delight!
      createdAt: new Date().toISOString()
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('tourism_portal_bookings', JSON.stringify(updated));
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: 'Cancelled' as const } : b);
    setBookings(updated);
    localStorage.setItem('tourism_portal_bookings', JSON.stringify(updated));
  };

  const confirmBooking = (id: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status: 'Confirmed' as const } : b);
    setBookings(updated);
    localStorage.setItem('tourism_portal_bookings', JSON.stringify(updated));
  };

  const addMessage = (msgData: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    const newMsg: ContactMessage = {
      ...msgData,
      id: 'M-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString()
    };
    const updated = [newMsg, ...messages];
    setMessages(updated);
    localStorage.setItem('tourism_portal_messages', JSON.stringify(updated));
  };

  return (
    <TravelContext.Provider value={{
      activeTab,
      setActiveTab,
      selectedDestinationId,
      setSelectedDestinationId,
      bookings,
      addBooking,
      cancelBooking,
      confirmBooking,
      destinations: DESTINATIONS,
      messages,
      addMessage
    }}>
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravel must be used within a TravelProvider');
  }
  return context;
};
