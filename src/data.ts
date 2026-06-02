import { Destination } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'bali',
    title: 'Tropical Bali Escape',
    description: 'Bask in tropical sun, historic temples, and pristine azure coastal waters of Indonesia.',
    longDescription: 'Explore the spiritual heartland of Bali. From the cultural capital of Ubud, framed by terraced rice fields and active volcanoes, to the pristine white sand shores of Uluwatu. This comprehensive, premium guided tour takes you through spectacular sea temples, traditional barong dances, hidden waterfalls, and snorkeling in marine national parks.',
    type: 'Beach',
    location: 'Bali, Indonesia',
    price: 890,
    rating: 4.9,
    reviewsCount: 142,
    duration: '6 Days, 5 Nights',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    popularity: 10,
    highlights: [
      'Sunset visit to the dramatic cliffside Uluwatu Temple',
      'Private snorkeling cruise around Nusa Penida islands',
      'Traditional Balinese cooking masterclass in Ubud',
      'Early morning trek to absolute sunrise at Mount Batur'
    ],
    included: [
      '5-Star villa accommodation',
      'Daily breakfast & select gourmet dinners',
      'Private air-conditioned transport',
      'Professional local tour guide',
      'All sanctuary and park entry fees'
    ],
    maxGroupSize: 12
  },
  {
    id: 'swiss-alps',
    title: 'Majestic Swiss Alps adventure',
    description: 'Immerse yourself in snow-covered peaks, scenic railway routes, and cozy alpine villages.',
    longDescription: 'Journey deep into the dramatic valleys of Zermatt and Interlaken. Witness the towering majesty of the Matterhorn, ride the iconic Glacier Express railway paneled with panoramic viewing roofs, and breathe in crisp alpine air. Perfect for lovers of fresh trails, gourmet chocolate tasting, luxury chalet comfort, and grand landscapes.',
    type: 'Mountain',
    location: 'Valais, Switzerland',
    price: 1450,
    rating: 4.8,
    reviewsCount: 96,
    duration: '5 Days, 4 Nights',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    popularity: 9,
    highlights: [
      'Panoramic train ticket on the historic Glacier Express',
      'Summit cable car ride to Matterhorn Glacier Paradise',
      'Private Swiss cheese and chocolate culinary workshop',
      'Guided alpine trek past crystal glacier lakes'
    ],
    included: [
      'Boutique ski-resort lodging',
      'All local transit and cable car passes',
      'Daily authentic Swiss breakfasts',
      'Guided high-altitude navigation',
      'Premium winter gear rentals'
    ],
    maxGroupSize: 10
  },
  {
    id: 'kyoto',
    title: 'Historic Kyoto Exploration',
    description: 'Step back in time among golden temples, bamboo groves, and ancient wooden tea houses.',
    longDescription: 'Kyoto is the absolute heart of Japan’s traditional cultural heritage. Wander through thousands of vibrant orange gates at Fushimi Inari, listen to the whispering wind inside Arashiyama Bamboo Grove, explore towering Zen temples, and experience a historic tea ceremony hosted by an authorized tea master.',
    type: 'Cultural',
    location: 'Kyoto, Japan',
    price: 1120,
    rating: 4.95,
    reviewsCount: 210,
    duration: '7 Days, 6 Nights',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    popularity: 10,
    highlights: [
      'Private, authentic Japanese Tea Ceremony',
      'Early access tour of Fushimi Inari Shrine',
      'Sake tasting tour in the historic Fushimi district',
      'Traditional multi-course kaiseki dinner event'
    ],
    included: [
      'Authentic Ryokan (Japanese Inn) stay with onsen access',
      'Bullet train regional passes',
      'English/Japanese speaking local guide',
      'All entrance fees & workshop ingredients',
      'Traditional tea-wear rental'
    ],
    maxGroupSize: 8
  },
  {
    id: 'nyc',
    title: 'Vibrant New York City Lights',
    description: 'Feel the electric energy of Manhattan, elite theaters, world-class dining, and lush Central Park.',
    longDescription: 'Immerse yourself in the relentless spirit of New York City. Walk the high line, sail around the Statue of Liberty under golden hour hues, watch award-winning Broadway plays, and tour Michelin-starred standard dining as well as authentic regional street eats across Chinatown, Little Italy, and Brooklyn.',
    type: 'City',
    location: 'New York, USA',
    price: 950,
    rating: 4.7,
    reviewsCount: 118,
    duration: '4 Days, 3 Nights',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    popularity: 8,
    highlights: [
      'VIP sunset observation deck access at SUMMIT One Vanderbilt',
      'Premium seating tickets to an premier Broadway show',
      'Curated food security and history walk across Lower East Side',
      'Private early-morning vintage bicycle tour of Central Park'
    ],
    included: [
      'Premium downtown boutique hotel stay',
      'All subway and ferry transfers',
      'Included Broadway entry ticket',
      'Professional local guide and culture historian',
      'Two group culinary banquets included'
    ],
    maxGroupSize: 15
  },
  {
    id: 'iceland',
    title: 'Aurora & Fire Iceland Explorer',
    description: 'Marvel at geothermal hot springs, black sand beaches, and the dancing Northern Lights.',
    longDescription: 'Iceland offers is a geological wonderland. Scale active geothermal geysers, dip in pristine mineral pools like the Blue Lagoon, trek past majestic Gullfoss and Seljalandsfoss cascades, roam black volcanic coastlines in Vík, and hunt for the ethereal dance of the Aurora Borealis in dark sky reserves.',
    type: 'Adventure',
    location: 'Reykjavik, Iceland',
    price: 1380,
    rating: 4.88,
    reviewsCount: 88,
    duration: '5 Days, 4 Nights',
    image: 'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=1200&q=80',
    popularity: 9,
    highlights: [
      'Premium midnight Aurora hunt with expert solar forecasters',
      'Soak in the mineral-dense waters of Retort geothermal Lagoon',
      'Glacier hike and ice cave exploration with safety rigs',
      'Full transit along the iconic Golden Circle region'
    ],
    included: [
      'Eco-lodge glass-roof accommodation',
      'All terrain specialized 4x4 group travel',
      'Professional glacier safety guide and gear',
      'Complimentary arctic winter suit utility use',
      'All lagoon admission passes'
    ],
    maxGroupSize: 10
  },
  {
    id: 'machu-picchu',
    title: 'Inca Trail & Machu Picchu',
    description: 'Trek the legendary stone paths of the Andes to the breathtaking cloud forest citadel.',
    longDescription: 'Unveil the mysteries of the lost civilization of the Incas. Ascend high into the Peruvian Andes, strolling along cobble routes, meeting local weavers, tasting delicious Andean potato variations, and arriving at the Sun Gate in the early morning fog to see Machu Picchu gleaming in the soft golden rays.',
    type: 'Adventure',
    location: 'Cusco, Peru',
    price: 1050,
    rating: 4.92,
    reviewsCount: 165,
    duration: '6 Days, 5 Nights',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80',
    popularity: 9,
    highlights: [
      'First-entry ticket to the Machu Picchu Citadel circuit',
      'Exotic rail ride on the high-altitude Vistadome train',
      'Exploration of the ancient salt mines at Maras',
      'Traditional Pachamanca hot-stone underground dinner event'
    ],
    included: [
      'Traditional Cusco boutique hotels & luxury glamping tents',
      'All local permits and Citadel entrance passes',
      'Highly certified indigenous guide',
      'All meals throughout the mountain expedition',
      'Porter service for main baggage'
    ],
    maxGroupSize: 8
  }
];

export const GENERAL_FAQS = [
  {
    question: 'Are flight bookings included in the prices?',
    answer: 'Our packages cover all activities, local boutique lodging, custom land/sea transfers, park admissions, premium equipment, and guide services once you arrive at the designated destination. Flights from your home country are not included, allowing you to choose your preferred airlines and use frequent flyer miles.'
  },
  {
    question: 'What is the policy for cancellation and modifications?',
    answer: 'We offer full refunds for cancellations made up to 14 days before the official tour start date. If cancelled between 7 and 13 days, a 50% refund is issued. Modifying your tour dates is free up to 10 days before departure, subject to availability.'
  },
  {
    question: 'Are these tours suitable for kids and senior citizens?',
    answer: 'Most of our tours are designed to accommodate travelers of all physical capabilities. For active adventure trips (like the Glacier Trek or the mountain Inca Trail), we offer alternative lower-intensity routes so that every member can feel comfortable and safe. Check the "max group size" and highlights, or message our staff directly.'
  },
  {
    question: 'Are meals and hydration covered?',
    answer: 'Yes! Daily breakfasts are fully included in all packages. Most destinations also include unique culinary events, such as a traditional Balinese masterclass, Kyoto kaiseki banquet, or Peruvian Pachamanca feast. We accommodate all dietary profiles (vegan, gluten-free, halal, etc.).'
  }
];
