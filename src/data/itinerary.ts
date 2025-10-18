// data.ts
import { ItineraryDay } from "@/types/Itinerary";

export const ITINERARY: ItineraryDay[] = [
  {
    day: 1,
    city: "Kandy",
    shortIntro:
      "Kandy, located in central Sri Lanka, is known for its rich cultural heritage and natural beauty. Home to the sacred Temple of the Tooth and surrounded by lush hills and serene lakes.",
    heroImageName: "kandy-temple-of-the-tooth.jpg",
    activities: [
      "Welcome at the airport",
      "Transfer to Kandy",
      "Enjoy a city tour in Kandy",
      "Visit Temple of the Tooth Relic",
    ],
    highlights: [
      { title: "Buddhist Temple", imageName: "buddhist-temple.jpg" },
      { title: "Cultural Show", imageName: "cultural-show.jpg" },
      { title: "Kandy Lake Walk", imageName: "kandy-lake-walk.jpg" },
      { title: "Royal Botanical Garden", imageName: "royal-botanical-garden.jpg" },
      { title: "Pinnawala Elephant Orphanage", imageName: "pinnawala-elephants.jpg" },
    ],
    logistics: {
      accommodation: "Thilanka Hotel (4★ Hotel)",
      mealPlan: "None",
      travelTime: "Airport to Kandy – 3 hours (approx.)",
      transportMode: "Private Car (Air Conditioned)",
    },
    contactEmail: "info@olankatravels.com",
  },
];
