import { ScamAlert, EmergencyContact } from "@/types";

export const scamAlerts: ScamAlert[] = [
  {
    id: "s1", title: "Avoid Fake Tour Guides", icon: "UserX", severity: "high",
    description: "Unauthorized tour guides may approach you at major attractions. They often provide incorrect information and charge exorbitant fees.",
    prevention: ["Always hire government-approved guides with ID cards", "Ask for credentials before hiring", "Use hotel-recommended guides from The Urban Mango", "Agree on fees before starting the tour", "Check reviews online before booking"],
  },
  {
    id: "s2", title: "Use Registered Taxis", icon: "Car", severity: "high",
    description: "Unregistered taxi drivers may overcharge or take longer routes. Some may claim that your hotel is closed or has moved to another location.",
    prevention: ["Use app-based cabs (Uber/Ola) for transparent pricing", "Use prepaid taxi services at the airport", "Never follow a driver who claims your hotel is closed", "Confirm the approximate fare before starting", "Share your ride details with hotel staff"],
  },
  {
    id: "s3", title: "Avoid Fake Jewelry Shops", icon: "Gem", severity: "high",
    description: "Some shops sell imitation jewelry at genuine prices. Be cautious of touts offering 'special discounts' or 'exclusive deals'.",
    prevention: ["Shop only at government-certified jewelry stores", "Ask for a certificate of authenticity", "Check for hallmark on gold jewelry", "Avoid shops recommended by touts or auto drivers", "Compare prices at multiple stores before purchasing"],
  },
  {
    id: "s4", title: "Beware of Fake Handicrafts", icon: "Brush", severity: "medium",
    description: "Machine-made items are often sold as authentic handmade crafts. Quality varies widely and prices are often inflated for tourists.",
    prevention: ["Visit government emporiums for authentic handicrafts", "Look for the GI tag on traditional products", "Learn to distinguish machine-made from handmade", "Bargain reasonably - very low prices indicate poor quality", "Ask about the artisan behind the product"],
  },
  {
    id: "s5", title: "Avoid Unauthorized Ticket Sellers", icon: "Ticket", severity: "medium",
    description: "Touts outside monuments may sell fake or overpriced tickets. Some may offer 'VIP entry' that doesn't exist.",
    prevention: ["Always buy tickets from the official counter", "Composite tickets offer better value for multiple monuments", "Ignore touts offering 'skip the line' deals", "Check official ticket prices online in advance", "Ask hotel staff about official ticket prices"],
  },
  {
    id: "s6", title: "Protect Your Wallet", icon: "Shield", severity: "high",
    description: "Pickpocketing can occur in crowded markets and public transport. Keep your valuables secure at all times.",
    prevention: ["Use a money belt or hidden pouch", "Don't keep all cash in one place", "Use the room safe at The Urban Mango", "Be alert in crowded areas like Bapu Bazaar", "Keep photocopies of important documents"],
  },
  {
    id: "s7", title: "UPI Safety Tips", icon: "Smartphone", severity: "medium",
    description: "Digital payment fraud is increasing. Be careful when scanning QR codes or sharing UPI details.",
    prevention: ["Use UPI only with trusted merchants", "Verify the amount before entering UPI PIN", "Don't scan random QR codes", "Set daily transaction limits", "Use a separate account for travel expenses"],
  },
  {
    id: "s8", title: "Safe ATM Usage", icon: "Banknote", severity: "medium",
    description: "ATM skimming and card cloning can happen. Use ATMs in safe locations.",
    prevention: ["Use ATMs inside banks or shopping malls", "Cover the keypad when entering PIN", "Check for skimming devices on card slot", "Notify your bank about travel plans", "Use credit cards over debit cards when possible"],
  },
  {
    id: "s9", title: "Hotel Safety Tips", icon: "Hotel", severity: "medium",
    description: "Ensure your accommodation is safe and secure.",
    prevention: ["Always lock your door with the deadbolt", "Use the peephole before opening the door", "Keep valuables in the room safe", "Share your location with family back home", "The Urban Mango has 24/7 security and CCTV"],
  },
  {
    id: "s10", title: "Women Safety Tips", icon: "Shield", severity: "high",
    description: "Solo female travelers should take extra precautions in unfamiliar areas.",
    prevention: ["Avoid isolated areas after dark", "Use verified cabs instead of street autos", "Share your location with hotel staff", "Keep emergency numbers saved on speed dial", "The Urban Mango provides safe accommodation for women travelers"],
  },
  {
    id: "s11", title: "Night Travel Tips", icon: "Moon", severity: "medium",
    description: "Traveling at night requires extra caution in any city.",
    prevention: ["Avoid traveling alone after 10 PM", "Use app-based cabs with tracking", "Stay in well-lit areas", "Inform hotel about your return time", "Always carry the hotel address and phone number"],
  },
];

export const emergencyContacts: EmergencyContact[] = [
  { id: "e1", service: "Police", number: "100", description: "For any emergency requiring police assistance", icon: "Shield" },
  { id: "e2", service: "Ambulance", number: "108", description: "Medical emergencies and ambulance service", icon: "Ambulance" },
  { id: "e3", service: "Fire Department", number: "101", description: "For fire-related emergencies", icon: "Flame" },
  { id: "e4", service: "Tourist Helpline", number: "1363", description: "Multi-language tourist assistance", icon: "Headphones" },
  { id: "e5", service: "Women Helpline", number: "1090", description: "Women in distress hotline", icon: "ShieldHalf" },
  { id: "e6", service: "Child Helpline", number: "1098", description: "Children in need of care and protection", icon: "Heart" },
  { id: "e7", service: "The Urban Mango", number: "07942694352", description: "Our front desk - 24/7 assistance", icon: "Phone" },
];
