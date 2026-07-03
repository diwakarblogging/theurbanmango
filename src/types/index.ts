export interface Room {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  images: string[];
  capacity: string;
  area: string;
  features: string[];
  facilities: string[];
  rating: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  authorImage: string;
  date: string;
  readingTime: string;
  tags: string[];
  category: string;
  relatedPosts: string[];
}

export interface TravelGuideItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  distance: string;
  travelTime: string;
  rating: number;
  bestTime: string;
  openingHours: string;
  photographyTips: string;
  travelTips: string;
  coordinates: { lat: number; lng: number };
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  flag: string;
  rating: number;
  review: string;
  image: string;
  stayDate: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Statistic {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export interface NearbyAttraction {
  id: string;
  name: string;
  distance: string;
  category: string;
  image: string;
  description: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: { time: string; activity: string; description: string }[];
}

export interface Itinerary {
  id: string;
  title: string;
  duration: string;
  description: string;
  days: ItineraryDay[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  distance: string;
  rating: number;
  image: string;
  description: string;
  priceRange: string;
}

export interface LocalTip {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  tips: string[];
}

export interface ScamAlert {
  id: string;
  title: string;
  description: string;
  prevention: string[];
  severity: 'high' | 'medium' | 'low';
  icon: string;
}

export interface EmergencyContact {
  id: string;
  service: string;
  number: string;
  description: string;
  icon: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}
