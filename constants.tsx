
import React from 'react';
import { UserProfile, Property } from './types';

export const TOP_CITIES = [
  'Delhi', 'Noida', 'Ghaziabad', 'Faridabad', 'Mumbai', 'Mumbai', 'Hyderabad', 'Chennai', 'Kolkata', 'Bangalore'
];

export const DELHI_NEIGHBORHOODS = [
  'Hauz Khas', 'Malviya Nagar', 'Laxmi Nagar', 'Rohini', 'Mukherjee Nagar', 
  'GTB Nagar', 'Saket', 'Qutub Institutional Area', 'Lajpat Nagar', 
  'Karol Bagh', 'Okhla', 'Janakpuri', 'Greater Kailash', 'Vasant Kunj'
];

const USER_IMAGES = {
  males: [
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&q=80&w=400&h=400'
  ],
  females: [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1531746020798-e795c5399c97?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=400&h=400',
    'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&q=80&w=400&h=400'
  ]
};

const UNIQUE_PG_NAMES = [
  "Silver Oak Manor", "Emerald Residency", "Sapphire Suites", "Radiant Rooms", "Comfort Cove", 
  "Zenith Living", "Elite Enclave", "Harmony House", "Serene Stay", "Urban Oasis", 
  "Prime Pulse", "Metro Majestic", "Global Guestline", "Heritage Hearth", "Modern Mansion", 
  "Cozy Corner", "Peaceful Palace", "Dynamic Dwelling", "Vibrant Villa", "Smart Stay Hub", 
  "Deluxe Dorms", "Classic Casa", "Premium Pad", "Boutique Boarding", "Royal Residence", 
  "Grand Gatehouse", "Skyline Shelters", "Oasis Living", "Tranquil Terrace", "Aspire Accommodations", 
  "Beacon Boarding", "Crest Cottage", "Driftwood Dorms", "Echo Estates", "Falcon Flats", 
  "Grove Guest House", "Horizon Haven", "Ironwood Inn", "Jade Junction", "Kinetic Karibu", 
  "Lotus Lodge", "Mist Manor", "North Star Nest", "Orchid Outpost", "Pearl Place", 
  "Quartz Quarters", "Ruby Retreat", "Sunward Stay", "Topaz Township", "Unity Union", 
  "Velvet View", "Willow Way", "Xanadu Xpace", "Yellow Yard", "Zephyr Zone"
];

const DEFAULT_RULES: UserProfile['rules'] = {
  smoking: 'Non-smoker only',
  alcohol: 'Allowed',
  guests: 'Flexible',
  diet: 'No-restriction'
};

export const MOCK_USERS: UserProfile[] = [
  { id: 'M1', name: 'Aarav Mehta', age: 21, gender: 'Male', city: 'Delhi', preferredRoommateGender: 'Male', discipline: 'Engineering', routine: '9-5', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [8000, 12000], tags: [], imageUrl: USER_IMAGES.males[0], matchScore: 92, moveInDate: '1st Sept', isVerified: true, interests: ['Gaming', 'Coding', 'Music'], rules: {...DEFAULT_RULES} },
  { id: 'M2', name: 'Rohan Malhotra', age: 22, gender: 'Male', city: 'Delhi', preferredRoommateGender: 'Both', discipline: 'Arts', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [9000, 14000], tags: [], imageUrl: USER_IMAGES.males[1], matchScore: 94, moveInDate: 'Immediate', isVerified: false, interests: ['Photography', 'Design', 'Netflix'], rules: {...DEFAULT_RULES, smoking: 'Allowed'} },
  { id: 'M3', name: 'Kabir Singh', age: 24, gender: 'Male', city: 'Delhi', preferredRoommateGender: 'Male', discipline: 'MBA Student', routine: '9-5', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [15000, 20000], tags: [], imageUrl: USER_IMAGES.males[2], matchScore: 81, moveInDate: 'Oct', isVerified: true, interests: ['Finance', 'Travel', 'Tennis'], rules: {...DEFAULT_RULES, alcohol: 'No-alcohol'} },
  { id: 'M4', name: 'Ishaan Verma', age: 20, gender: 'Male', city: 'Delhi', preferredRoommateGender: 'Male', discipline: 'Medical', routine: 'Early Morning', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [10000, 15000], tags: [], imageUrl: USER_IMAGES.males[3], matchScore: 78, moveInDate: 'Sept', isVerified: true, interests: ['Biology', 'Swimming', 'Cooking'], rules: {...DEFAULT_RULES, diet: 'Veg-only'} },
  { id: 'M5', name: 'Arjun Reddy', age: 23, gender: 'Male', city: 'Bangalore', preferredRoommateGender: 'Both', discipline: 'Tech Professional', routine: '9-5', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [18000, 25000], tags: [], imageUrl: USER_IMAGES.males[4], matchScore: 88, moveInDate: 'Immediate', isVerified: true, preferredLocalities: ['Indiranagar', 'Koramangala'], interests: ['AI', 'Beer Tasting', 'Hiking'], rules: {...DEFAULT_RULES} },
  { id: 'M6', name: 'Vikram Das', age: 22, gender: 'Male', city: 'Bangalore', preferredRoommateGender: 'Male', discipline: 'Engineering', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [12000, 16000], tags: [], imageUrl: USER_IMAGES.males[5], matchScore: 85, moveInDate: 'Sept', isVerified: true, preferredLocalities: ['HSR Layout'], interests: ['Pub Hopping', 'Valorant'], rules: {...DEFAULT_RULES, guests: 'Prior notice'} },
  { id: 'M7', name: 'Siddharth Iyer', age: 25, gender: 'Male', city: 'Bangalore', preferredRoommateGender: 'Both', discipline: 'Research', routine: '9-5', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [14000, 18000], tags: [], imageUrl: USER_IMAGES.males[6], matchScore: 90, moveInDate: 'Oct', isVerified: true, preferredLocalities: ['Whitefield'], interests: ['Books', 'Classical Music'], rules: {...DEFAULT_RULES, smoking: 'Non-smoker only'} },
  { id: 'M8', name: 'Nakul Jain', age: 21, gender: 'Male', city: 'Delhi', preferredRoommateGender: 'Male', discipline: 'Commerce', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Middle', budget: [8000, 11000], tags: [], imageUrl: USER_IMAGES.males[7], matchScore: 72, moveInDate: 'Immediate', isVerified: false, interests: ['Trading', 'Movies'], rules: {...DEFAULT_RULES} },
  { id: 'M9', name: 'Sahil Khanna', age: 23, gender: 'Male', city: 'Noida', preferredRoommateGender: 'Male', discipline: 'Design', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [13000, 17000], tags: [], imageUrl: USER_IMAGES.males[8], matchScore: 84, moveInDate: 'Sept', isVerified: true, interests: ['UI/UX', 'Gym'], rules: {...DEFAULT_RULES} },
  { id: 'M10', name: 'Raghav Gupta', age: 22, gender: 'Male', city: 'Gurgaon', preferredRoommateGender: 'Both', discipline: 'Law', routine: '9-5', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [11000, 15000], tags: [], imageUrl: USER_IMAGES.males[9], matchScore: 89, moveInDate: 'Oct', isVerified: true, interests: ['Debating', 'History'], rules: {...DEFAULT_RULES} },
  { id: 'F1', name: 'Simran Kaur', age: 23, gender: 'Female', city: 'Delhi', preferredRoommateGender: 'Female', discipline: 'MBA', routine: 'Night-owl', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [10000, 15000], tags: [], imageUrl: USER_IMAGES.females[0], matchScore: 88, moveInDate: 'Immediate', isVerified: true, interests: ['Management', 'Dance'], rules: {...DEFAULT_RULES} },
  { id: 'F2', name: 'Ananya Singh', age: 22, gender: 'Female', city: 'Delhi', preferredRoommateGender: 'Female', discipline: 'Arts', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [12000, 18000], tags: [], imageUrl: USER_IMAGES.females[1], matchScore: 85, moveInDate: '15th Sept', isVerified: true, interests: ['Painting', 'Coffee'], rules: {...DEFAULT_RULES, smoking: 'Allowed'} },
  { id: 'F3', name: 'Priya Sharma', age: 21, gender: 'Female', city: 'Delhi', preferredRoommateGender: 'Female', discipline: 'Psychology', routine: '9-5', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [9000, 13000], tags: [], imageUrl: USER_IMAGES.females[2], matchScore: 91, moveInDate: 'Sept', isVerified: true, interests: ['Meditation', 'Cats'], rules: {...DEFAULT_RULES} },
  { id: 'F4', name: 'Ishita Roy', age: 24, gender: 'Female', city: 'Kolkata', preferredRoommateGender: 'Both', discipline: 'Media', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [14000, 20000], tags: [], imageUrl: USER_IMAGES.females[3], matchScore: 82, moveInDate: 'Oct', isVerified: true, interests: ['Journalism', 'Baking'], rules: {...DEFAULT_RULES} },
  { id: 'F5', name: 'Sneha Rao', age: 22, gender: 'Female', city: 'Bangalore', preferredRoommateGender: 'Female', discipline: 'Tech', routine: '9-5', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [16000, 22000], tags: [], imageUrl: USER_IMAGES.females[4], matchScore: 95, moveInDate: 'Immediate', isVerified: true, preferredLocalities: ['Koramangala', 'Electronic City'], interests: ['Swift', 'Yoga'], rules: {...DEFAULT_RULES} },
  { id: 'F6', name: 'Megha Nair', age: 23, gender: 'Female', city: 'Bangalore', preferredRoommateGender: 'Both', discipline: 'Business', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [13000, 19000], tags: [], imageUrl: USER_IMAGES.females[5], matchScore: 87, moveInDate: 'Sept', isVerified: true, preferredLocalities: ['Jayanagar'], interests: ['Marketing', 'Solo Travel'], rules: {...DEFAULT_RULES} },
  { id: 'F7', name: 'Aditi Bose', age: 21, gender: 'Female', city: 'Mumbai', preferredRoommateGender: 'Female', discipline: 'Literature', routine: 'Early Morning', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [10000, 14000], tags: [], imageUrl: USER_IMAGES.females[6], matchScore: 84, moveInDate: 'Oct', isVerified: true, interests: ['Poetry', 'Sea Walk'], rules: {...DEFAULT_RULES} },
  { id: 'F8', name: 'Tanvi Kapoor', age: 22, gender: 'Female', city: 'Hyderabad', preferredRoommateGender: 'Female', discipline: 'Finance', routine: '9-5', noiseTolerance: 'Silence', cleanliness: 'Organized', budget: [11000, 15000], tags: [], imageUrl: USER_IMAGES.females[7], matchScore: 89, moveInDate: 'Immediate', isVerified: false, interests: ['Stocks', 'Sushi'], rules: {...DEFAULT_RULES} },
  { id: 'F9', name: 'Zara Khan', age: 23, gender: 'Female', city: 'Pune', preferredRoommateGender: 'Both', discipline: 'Fashion', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Flexible', budget: [15000, 21000], tags: [], imageUrl: USER_IMAGES.females[8], matchScore: 80, moveInDate: 'Sept', isVerified: true, interests: ['Skincare', 'Shopping'], rules: {...DEFAULT_RULES} },
  { id: 'F10', name: 'Kiara Advani', age: 24, gender: 'Female', city: 'Delhi', preferredRoommateGender: 'Female', discipline: 'Architecture', routine: 'Night-owl', noiseTolerance: 'Music-friendly', cleanliness: 'Organized', budget: [14000, 18000], tags: [], imageUrl: USER_IMAGES.females[9], matchScore: 92, moveInDate: 'Oct', isVerified: true, interests: ['Sketching', 'History'], rules: {...DEFAULT_RULES} },
];

const ROOM_IMAGES = [
  'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1556911220-e150223eaa33?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1536376074432-8d64059253e9?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1512918766671-ad651ec96a82?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1616594831291-1e70ecea8c5f?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800&h=600',
  'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800&h=600'
];

const generateProperties = (): Property[] => {
  const props: Property[] = [];
  let nameIndex = 0;
  
  const MOCK_TOUR_URL = 'https://www.youtube.com/embed/dQw4w9WgXcQ';

  const getGallery = (startIndex: number) => {
    const gallery = [];
    for (let i = 0; i < 6; i++) {
      gallery.push(ROOM_IMAGES[(startIndex + i) % ROOM_IMAGES.length]);
    }
    return gallery;
  };

  // DELHI
  for (let i = 1; i <= 5; i++) {
    const boysGallery = getGallery(nameIndex * 5);
    props.push({
      id: `DEL-B-${i}`, name: UNIQUE_PG_NAMES[nameIndex++], type: 'Boys', city: 'Delhi', location: DELHI_NEIGHBORHOODS[i % DELHI_NEIGHBORHOODS.length],
      price: 10000 + (i * 1000), commuteTime: '10 mins', detailedCommute: [{ mode: 'Rickshaw', time: '10 mins' }],
      hygieneScore: 4.5, noiseLevel: 3, safetyIndex: 4.5, amenities: ['Wifi', 'Mess'], nearbyFacilities: ['Metro', 'Market'],
      hasMetro: i % 2 === 0, hasMarket: true, hasHospital: i === 3, hasAirport: false,
      trustFeatures: ['Verified'], imageUrl: boysGallery[0], gallery: boysGallery, isVerified: true,
      virtualTourUrl: MOCK_TOUR_URL
    });
    
    const girlsGallery = getGallery(nameIndex * 5);
    props.push({
      id: `DEL-G-${i}`, name: UNIQUE_PG_NAMES[nameIndex++], type: 'Girls', city: 'Delhi', location: DELHI_NEIGHBORHOODS[(i+5) % DELHI_NEIGHBORHOODS.length],
      price: 11000 + (i * 1000), commuteTime: '5 mins', detailedCommute: [{ mode: 'Walk', time: '5 mins' }],
      hygieneScore: 4.8, noiseLevel: 4, safetyIndex: 5.0, amenities: ['Wifi', 'Security', 'AC'], nearbyFacilities: ['Metro', 'Hospital'],
      hasMetro: true, hasHospital: true, hasMarket: i % 3 === 0, hasAirport: i === 5,
      trustFeatures: ['CCTV'], imageUrl: girlsGallery[0], gallery: girlsGallery, isVerified: true,
      virtualTourUrl: MOCK_TOUR_URL
    });
  }

  // BANGALORE
  const blrLocs = ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Electronic City'];
  for (let i = 1; i <= 5; i++) {
    const boysGallery = getGallery(nameIndex * 5);
    props.push({
      id: `BLR-B-${i}`, name: UNIQUE_PG_NAMES[nameIndex++], type: 'Boys', city: 'Bangalore', location: blrLocs[i-1],
      price: 14000 + (i * 500), commuteTime: '15 mins', detailedCommute: [{ mode: 'Bus', time: '15 mins' }],
      hygieneScore: 4.6, noiseLevel: 3, safetyIndex: 4.6, amenities: ['Gym', 'Mess'], nearbyFacilities: ['Metro', 'Market'],
      hasMetro: true, hasMarket: true, hasAirport: i === 1, hasHospital: i % 2 === 0,
      trustFeatures: ['Verified'], imageUrl: boysGallery[0], gallery: boysGallery, isVerified: true,
      virtualTourUrl: MOCK_TOUR_URL
    });

    const girlsGallery = getGallery(nameIndex * 5);
    props.push({
      id: `BLR-G-${i}`, name: UNIQUE_PG_NAMES[nameIndex++], type: 'Girls', city: 'Bangalore', location: blrLocs[i-1],
      price: 15000 + (i * 500), commuteTime: '8 mins', detailedCommute: [{ mode: 'Walk', time: '8 mins' }],
      hygieneScore: 4.9, noiseLevel: 4, safetyIndex: 4.9, amenities: ['Security', 'Pool'], nearbyFacilities: ['Market', 'Hospital'],
      hasMarket: true, hasHospital: true, hasMetro: i % 2 !== 0, hasAirport: false,
      trustFeatures: ['Staff Verified'], imageUrl: girlsGallery[0], gallery: girlsGallery, isVerified: true,
      virtualTourUrl: MOCK_TOUR_URL
    });
  }

  return props;
};

export const MOCK_PROPERTIES = generateProperties();

export const QutubMinarSkyline = () => (
  <svg viewBox="0 0 400 100" className="w-full opacity-30 absolute bottom-0 left-0 pointer-events-none fill-white" aria-hidden="true">
    <path d="M50 100 L60 40 L70 100 Z M120 100 L130 60 L140 100 Z M190 100 L200 10 L210 100 Z M260 100 L270 50 L280 100 Z M330 100 L340 70 L350 100 Z" />
    <rect x="0" y="95" width="400" height="5" />
  </svg>
);
