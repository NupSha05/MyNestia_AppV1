
export type AppState = 'ONBOARDING' | 'LOGIN' | 'SIGNUP' | 'HOME' | 'COMPATIBILITY_TEST' | 'DISCOVERY' | 'USER_DETAIL' | 'PROPERTIES' | 'DETAILS' | 'PROFILE' | 'CHAT';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  preferredRoommateGender?: 'Male' | 'Female' | 'Both';
  discipline: string;
  routine: 'Night-owl' | '9-5' | string;
  noiseTolerance: 'Silence' | 'Music-friendly' | string;
  cleanliness: 'Organized' | 'Flexible' | string;
  budget: [number, number];
  tags: string[];
  imageUrl: string;
  matchScore?: number;
  moveInDate?: string;
  answers?: CompatibilityAnswer;
  preferredLocalities?: string[];
  testCompleted?: boolean;
  isVerified?: boolean;
  // New fields
  city: string;
  interests: string[];
  rules: {
    smoking: 'Allowed' | 'Non-smoker only';
    alcohol: 'Allowed' | 'No-alcohol';
    guests: 'Flexible' | 'Prior notice' | 'No stay';
    diet: 'No-restriction' | 'Veg-only';
  };
}

export interface Property {
  id: string;
  name: string;
  type: 'Boys' | 'Girls' | 'Co-Ed';
  city: string;
  location: string;
  price: number;
  commuteTime: string;
  detailedCommute: {
    mode: string;
    time: string;
  }[];
  hygieneScore: number;
  noiseLevel: number;
  safetyIndex: number;
  amenities: string[];
  nearbyFacilities: string[];
  hasMetro?: boolean;
  hasAirport?: boolean;
  hasHospital?: boolean;
  hasMarket?: boolean;
  trustFeatures: string[];
  imageUrl: string;
  gallery?: string[];
  isVerified?: boolean;
  virtualTourUrl?: string; // New field for video or 360 tour
}

export interface CompatibilityAnswer {
  discipline: string;
  routine: string;
  noise: string;
  cleanliness: string;
}

export const generateVibeTags = (answers?: CompatibilityAnswer): string[] => {
  if (!answers) return ['New Member', 'Exploring'];
  const tags: string[] = [];
  const discMap: Record<string, string> = {
    'MBA Student': 'Business Mind',
    'Engineering Student': 'Tech Geek',
    'Arts / Creative': 'Creative Soul',
    'Working Professional': 'Goal Oriented'
  };
  if (discMap[answers.discipline]) tags.push(discMap[answers.discipline]);
  const routineMap: Record<string, string> = {
    '9-5 Academic': 'Consistent Learner',
    'Night-owl Editor': 'Late Night Editor',
    'Early Morning Hustler': 'Early Riser'
  };
  if (routineMap[answers.routine]) tags.push(routineMap[answers.routine]);
  if (answers.routine === 'Early Morning Hustler' || answers.routine === '9-5 Academic') tags.push('Fitness Enthusiast');
  const noiseMap: Record<string, string> = {
    'Silence Required': 'Silent Scholar',
    'Music-friendly': 'Music Lover',
    'Occasional Chill Vibes': 'Social Butterfly'
  };
  if (noiseMap[answers.noise]) tags.push(noiseMap[answers.noise]);
  const cleanMap: Record<string, string> = {
    'Organized / OCD': 'Tidy Expert',
    'Flexible / Creative': 'Creative Chaos',
    'Middle of the road': 'Balanced'
  };
  if (cleanMap[answers.cleanliness]) tags.push(cleanMap[answers.cleanliness]);
  return [...new Set(tags)].slice(0, 4);
};
