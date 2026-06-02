export type DestinationType = 'Beach' | 'Mountain' | 'Cultural' | 'City' | 'Adventure';

export interface Destination {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  type: DestinationType;
  location: string;
  price: number; // base price per person
  rating: number;
  reviewsCount: number;
  duration: string; // e.g. "5 Days, 4 Nights"
  image: string;
  popularity: number; // scale 1-10
  highlights: string[];
  included: string[];
  maxGroupSize: number;
}

export type PackageType = 'Economy' | 'Standard' | 'Luxury';

export interface Booking {
  id: string;
  destinationId: string;
  tourTitle: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  bookingDate: string;
  guestsCount: number;
  packageType: PackageType;
  guideRequested: boolean;
  totalCost: number;
  specialRequests?: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
