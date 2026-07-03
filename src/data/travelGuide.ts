import { TravelGuideItem, Itinerary, NearbyAttraction, Restaurant } from "@/types";

export const attractions: TravelGuideItem[] = [
  { id: "hawa-mahal", name: "Hawa Mahal", slug: "hawa-mahal", image: "https://images.unsplash.com/photo-1600111477043-6cadf1cc3c63?w=800&q=80", description: "The iconic 'Palace of Winds' with 953 windows, built in 1799 for royal ladies to observe street festivals.", distance: "2.5 km", travelTime: "10 mins", rating: 4.6, bestTime: "Early Morning", openingHours: "9:00 AM - 4:30 PM", photographyTips: "Best photographed in the early morning golden hour from the street opposite.", travelTips: "Visit early to avoid crowds. Combined ticket available with City Palace.", coordinates: { lat: 26.9239, lng: 75.8267 } },
  { id: "city-palace", name: "City Palace", slug: "city-palace", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80", description: "A magnificent palace complex in the heart of Jaipur, still home to the royal family.", distance: "3 km", travelTime: "12 mins", rating: 4.7, bestTime: "Late Morning", openingHours: "9:30 AM - 5:00 PM", photographyTips: "The Chandra Mahal and Mubarak Mahal offer stunning architectural shots.", travelTips: "Hire a guide for 2-3 hours to fully appreciate the history. Combined ticket available.", coordinates: { lat: 26.9258, lng: 75.8236 } },
  { id: "jantar-mantar", name: "Jantar Mantar", slug: "jantar-mantar", image: "https://images.unsplash.com/photo-1599232268118-7e61f0d9a90d?w=800&q=80", description: "An astronomical observatory built in 1734, featuring the world's largest stone sundial.", distance: "3 km", travelTime: "12 mins", rating: 4.5, bestTime: "Late Morning", openingHours: "9:00 AM - 4:30 PM", photographyTips: "Wide-angle lens recommended for the massive sundial structures.", travelTips: "Don't miss the audio guide for fascinating astronomical facts.", coordinates: { lat: 26.9247, lng: 75.8245 } },
  { id: "amer-fort", name: "Amer Fort", slug: "amer-fort", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80", description: "A majestic hill fort built in red sandstone and marble, a UNESCO World Heritage site.", distance: "8 km", travelTime: "25 mins", rating: 4.8, bestTime: "Early Morning", openingHours: "8:00 AM - 5:30 PM", photographyTips: "Capture the fort from Maotha Lake for reflection shots. The Sheesh Mahal is stunning.", travelTips: "Take the jeep or elephant ride up. Allocate at least 3-4 hours. Reach early.", coordinates: { lat: 26.9855, lng: 75.8513 } },
  { id: "nahargarh", name: "Nahargarh Fort", slug: "nahargarh-fort", image: "https://images.unsplash.com/photo-1567932330272-0e0956eb4b2f?w=800&q=80", description: "A stunning fort offering panoramic sunset views over the Pink City.", distance: "6 km", travelTime: "20 mins", rating: 4.6, bestTime: "Sunset", openingHours: "10:00 AM - 5:30 PM", photographyTips: "Sunset views of Jaipur city from the fort walls are spectacular.", travelTips: "Combine with Jaigarh Fort. Ideal for sunset photography.", coordinates: { lat: 26.9375, lng: 75.8175 } },
  { id: "jaigarh-fort", name: "Jaigarh Fort", slug: "jaigarh-fort", image: "https://images.unsplash.com/photo-1600111477043-6cadf1cc3c63?w=800&q=80", description: "The 'Fort of Victory' housing the world's largest cannon on wheels.", distance: "9 km", travelTime: "30 mins", rating: 4.5, bestTime: "Late Morning", openingHours: "9:00 AM - 5:00 PM", photographyTips: "The cannon and the armory make for unique photo subjects.", travelTips: "Walk from Amer Fort or take a jeep. The armory museum is a highlight.", coordinates: { lat: 26.9855, lng: 75.8513 } },
  { id: "albert-hall", name: "Albert Hall Museum", slug: "albert-hall", image: "https://images.unsplash.com/photo-1599232268118-7e61f0d9a90d?w=800&q=80", description: "The oldest museum in Rajasthan, housed in a stunning Indo-Saracenic building.", distance: "4 km", travelTime: "15 mins", rating: 4.4, bestTime: "Late Morning", openingHours: "9:00 AM - 5:00 PM", photographyTips: "The building exterior and the Egyptian mummy are highlights.", travelTips: "Visit on a weekday to avoid crowds. Night viewing is also available.", coordinates: { lat: 26.9124, lng: 75.8196 } },
  { id: "birla-mandir", name: "Birla Mandir", slug: "birla-mandir", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80", description: "A stunning white marble temple dedicated to Lord Vishnu and Goddess Lakshmi.", distance: "5 km", travelTime: "15 mins", rating: 4.5, bestTime: "Evening Aarti", openingHours: "6:00 AM - 12:00 PM, 3:00 PM - 9:00 PM", photographyTips: "The temple glows beautifully at night with LED lighting.", travelTips: "Visit during evening aarti for a spiritual experience. Maintain silence.", coordinates: { lat: 26.9012, lng: 75.8145 } },
  { id: "patrika-gate", name: "Patrika Gate", slug: "patrika-gate", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80", description: "A vibrant, Instagram-famous gate featuring stunning Rajasthani artwork.", distance: "8 km", travelTime: "20 mins", rating: 4.8, bestTime: "Morning", openingHours: "24 Hours", photographyTips: "A must-visit for photographers. Best colors in morning light.", travelTips: "Visit early to avoid crowds. Located near JECC and Chokhi Dhani.", coordinates: { lat: 26.8564, lng: 75.8045 } },
  { id: "jal-mahal", name: "Jal Mahal", slug: "jal-mahal", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80", description: "A beautiful palace floating in the middle of Man Sagar Lake.", distance: "5 km", travelTime: "15 mins", rating: 4.4, bestTime: "Sunset", openingHours: "Visible from outside 24/7", photographyTips: "Best photographed from the road across the lake at sunset.", travelTips: "Cannot enter the palace. Best viewed from the opposite bank.", coordinates: { lat: 26.9531, lng: 75.8465 } },
  { id: "bapu-bazaar", name: "Bapu Bazaar", slug: "bapu-bazaar", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80", description: "Jaipur's most famous market for textiles, handicrafts, and traditional jewelry.", distance: "3 km", travelTime: "10 mins", rating: 4.3, bestTime: "Evening", openingHours: "10:00 AM - 9:00 PM", photographyTips: "Capture the vibrant chaos and colorful shop facades.", travelTips: "Bargain hard. Start from 50% of quoted price. Cash preferred.", coordinates: { lat: 26.9157, lng: 75.8224 } },
  { id: "johari-bazaar", name: "Johari Bazaar", slug: "johari-bazaar", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80", description: "The jewelers' market known for exquisite Kundan and Meenakari jewelry.", distance: "3.5 km", travelTime: "12 mins", rating: 4.4, bestTime: "Evening", openingHours: "10:00 AM - 9:00 PM", photographyTips: "Jewelry photography may require permission in some shops.", travelTips: "Look for certified shops for authentic jewelry. Ask for a certificate.", coordinates: { lat: 26.9178, lng: 75.8205 } },
  { id: "central-park", name: "Central Park", slug: "central-park", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80", description: "A large urban park perfect for morning walks and relaxing amidst nature.", distance: "4 km", travelTime: "12 mins", rating: 4.2, bestTime: "Morning", openingHours: "5:00 AM - 8:00 PM", photographyTips: "Good for nature photography and bird watching.", travelTips: "Ideal for morning exercise and evening strolls. Free entry.", coordinates: { lat: 26.9024, lng: 75.8045 } },
];

export const itineraries: Itinerary[] = [
  {
    id: "one-day",
    title: "One Day Jaipur Itinerary",
    duration: "1 Day",
    description: "Perfect for travelers with limited time. Cover the highlights of the Pink City.",
    days: [
      { day: 1, title: "Jaipur Highlights", activities: [
        { time: "6:00 AM", activity: "Morning at Hawa Mahal", description: "Start early to capture the iconic facade in golden light." },
        { time: "8:00 AM", activity: "Breakfast at The Urban Mango", description: "Enjoy a traditional Rajasthani breakfast." },
        { time: "9:00 AM", activity: "Amer Fort Exploration", description: "Spend 3 hours exploring the magnificent fort." },
        { time: "12:30 PM", activity: "Lunch at a Local Restaurant", description: "Try authentic Dal Baati Churma." },
        { time: "2:00 PM", activity: "City Palace & Jantar Mantar", description: "Explore the royal palace and observatory." },
        { time: "5:00 PM", activity: "Shopping at Bapu Bazaar", description: "Shop for textiles, handicrafts and souvenirs." },
        { time: "7:00 PM", activity: "Sunset at Nahargarh Fort", description: "End the day with panoramic views of Jaipur." },
      ]},
    ],
  },
  {
    id: "two-day",
    title: "Two Day Jaipur Itinerary",
    duration: "2 Days",
    description: "A relaxed itinerary covering major attractions with time for shopping and local experiences.",
    days: [
      { day: 1, title: "Heritage & Culture", activities: [
        { time: "6:30 AM", activity: "Sunrise at Hawa Mahal", description: "Photograph the Palace of Winds in soft morning light." },
        { time: "8:30 AM", activity: "Breakfast & Check-in", description: "Enjoy breakfast at your hotel." },
        { time: "9:30 AM", activity: "City Palace Tour", description: "Explore the museum and royal residence." },
        { time: "12:00 PM", activity: "Jantar Mantar Visit", description: "Discover the ancient astronomical instruments." },
        { time: "1:30 PM", activity: "Lunch", description: "Traditional Rajasthani thali." },
        { time: "3:00 PM", activity: "Albert Hall Museum", description: "Explore Rajasthan's oldest museum." },
        { time: "6:00 PM", activity: "Evening at Patrika Gate", description: "Visit the Instagram-famous colorful gate." },
      ]},
      { day: 2, title: "Forts & Markets", activities: [
        { time: "6:00 AM", activity: "Amer Fort Sunrise", description: "Early morning visit to avoid crowds." },
        { time: "10:00 AM", activity: "Jaigarh Fort", description: "Explore the fort with the world's largest cannon." },
        { time: "12:30 PM", activity: "Lunch", description: "Local Rajasthani cuisine." },
        { time: "2:00 PM", activity: "Shopping at Johari Bazaar", description: "Explore jewelry and handicrafts." },
        { time: "5:00 PM", activity: "Sunset at Nahargarh Fort", description: "End with panoramic sunset views." },
      ]},
    ],
  },
  {
    id: "weekend",
    title: "Weekend Jaipur Plan",
    duration: "3 Days",
    description: "The ultimate weekend getaway covering everything from heritage to food to shopping.",
    days: [
      { day: 1, title: "Arrival & Heritage", activities: [
        { time: "12:00 PM", activity: "Check-in at The Urban Mango", description: "Settle in and freshen up." },
        { time: "2:00 PM", activity: "Lunch at Chokhi Dhani", description: "Experience the ethnic village resort with Rajasthani cuisine." },
        { time: "5:00 PM", activity: "Patrika Gate & JECC", description: "Photography session at the iconic gate." },
        { time: "8:00 PM", activity: "Evening Market Walk", description: "Explore Bapu Bazaar in the evening lights." },
      ]},
      { day: 2, title: "Forts & Palaces", activities: [
        { time: "5:30 AM", activity: "Sunrise at Amer Fort", description: "Beat the crowds and heat." },
        { time: "9:00 AM", activity: "Breakfast at Hotel", description: "Return for a hearty breakfast." },
        { time: "10:00 AM", activity: "City Palace & Jantar Mantar", description: "Heritage tour." },
        { time: "1:00 PM", activity: "Lunch", description: "Try Laxmi Mishthan Bhandar for authentic food." },
        { time: "3:00 PM", activity: "Hawa Mahal & Johari Bazaar", description: "Explore the palace and nearby markets." },
        { time: "6:00 PM", activity: "Sunset at Nahargarh", description: "Panoramic city views." },
      ]},
      { day: 3, title: "Culture & Departure", activities: [
        { time: "7:00 AM", activity: "Morning Walk at Central Park", description: "Relaxing nature walk." },
        { time: "9:00 AM", activity: "Breakfast & Check-out", description: "Final Rajasthani breakfast." },
        { time: "10:00 AM", activity: "Last Minute Shopping", description: "Pick up souvenirs at Bapu Bazaar." },
        { time: "12:00 PM", activity: "Departure", description: "Airport/Railway station transfer." },
      ]},
    ],
  },
];

export const nearbyRestaurants: Restaurant[] = [
  { id: "r1", name: "Chokhi Dhani", cuisine: "Rajasthani", distance: "4 km", rating: 4.5, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", description: "Ethnic village resort offering authentic Rajasthani thali and cultural performances.", priceRange: "₹1,000 - ₹1,500" },
  { id: "r2", name: "Laxmi Mishthan Bhandar", cuisine: "Indian", distance: "2 km", rating: 4.6, image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80", description: "Famous for traditional Rajasthani sweets and snacks since 1950s.", priceRange: "₹300 - ₹600" },
  { id: "r3", name: "The Forresta Kitchen & Bar", cuisine: "Multi-cuisine", distance: "3 km", rating: 4.3, image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&q=80", description: "Contemporary dining with rooftop seating and fusion cuisine.", priceRange: "₹1,500 - ₹2,500" },
  { id: "r4", name: "Tapri Central", cuisine: "Tea & Snacks", distance: "3.5 km", rating: 4.4, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80", description: "Iconic tea house serving chai and Indian fusion snacks with railway theme.", priceRange: "₹400 - ₹800" },
  { id: "r5", name: "Niros Restaurant", cuisine: "Indian & Continental", distance: "2.5 km", rating: 4.2, image: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&q=80", description: "Heritage restaurant serving Indian and continental dishes since 1949.", priceRange: "₹800 - ₹1,500" },
];

export const nearbyAttractions: NearbyAttraction[] = [
  { id: "na1", name: "Hawa Mahal", distance: "2.5 km", category: "Monument", image: "https://images.unsplash.com/photo-1600111477043-6cadf1cc3c63?w=400&q=80", description: "The iconic Palace of Winds." },
  { id: "na2", name: "City Palace", distance: "3 km", category: "Palace", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&q=80", description: "Royal palace in the heart of Jaipur." },
  { id: "na3", name: "Amer Fort", distance: "8 km", category: "Fort", image: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=400&q=80", description: "UNESCO World Heritage hill fort." },
  { id: "na4", name: "Jantar Mantar", distance: "3 km", category: "Monument", image: "https://images.unsplash.com/photo-1599232268118-7e61f0d9a90d?w=400&q=80", description: "Ancient astronomical observatory." },
  { id: "na5", name: "Bapu Bazaar", distance: "3 km", category: "Market", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&q=80", description: "Famous shopping street." },
  { id: "na6", name: "Nahargarh Fort", distance: "6 km", category: "Fort", image: "https://images.unsplash.com/photo-1567932330272-0e0956eb4b2f?w=400&q=80", description: "Sunset point with city views." },
];
