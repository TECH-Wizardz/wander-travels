// types.ts
export interface Highlight {
    title: string;
    imageName: string; // keep just the file name
  }
  
  export interface Logistics {
    accommodation: string;
    mealPlan: string;
    travelTime: string;
    transportMode: string;
  }
  
  export interface ItineraryDay {
    day: number;
    city: string;
    shortIntro: string;
    heroImageName: string; // keep just the file name
    activities: string[];
    highlights: Highlight[];
    logistics: Logistics;
    contactEmail?: string;
  }
  