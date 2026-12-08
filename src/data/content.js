import { photo } from './images.js';

export const LOCATION_CARDS = [
  { city: 'Bangalore', tag: 'Tech capital', image: photo('glass', 800) },
  { city: 'Mysore', tag: 'Heritage and calm', image: photo('villaDusk', 800) },
  { city: 'Hyderabad', tag: 'Fast-growing west', image: photo('villaModern', 800) },
  { city: 'Chennai', tag: 'Coastal living', image: photo('villaWhite', 800) },
  { city: 'Pune', tag: 'Green and connected', image: photo('house', 800) },
  { city: 'Mumbai', tag: 'City by the sea', image: photo('tower', 800) },
];

// Illustrative copy, shown in the UI with a "sample" label.
export const TESTIMONIALS = [
  { name: 'Sample buyer', city: 'Bangalore', quote: 'The filters let me narrow things to a shortlist in minutes, and the wishlist kept everything in one place.' },
  { name: 'Sample tenant', city: 'Pune', quote: 'Rent, size and furnishing were clear on every card, so comparing homes was easy.' },
  { name: 'Sample business owner', city: 'Chennai', quote: 'Having commercial spaces in their own category saved a lot of scrolling.' },
];
