import { Badge, Challenge, ExploreLocation, LeaderboardEntry, TravelPost, UserProfile } from "../types";

export const badgeCatalog: Badge[] = [
  { id: "explorer", name: "Explorer", rule: "Visit 5 places", icon: "compass" },
  { id: "adventurer", name: "Adventurer", rule: "Visit 20 places", icon: "trail-sign" },
  { id: "globetrotter", name: "Globetrotter", rule: "Visit 50 places", icon: "earth" },
  { id: "peak-seeker", name: "Peak Seeker", rule: "Visit 3 mountain spots", icon: "mountain" },
  { id: "coast-chaser", name: "Coast Chaser", rule: "Visit 3 beaches", icon: "wave" }
];

export const locationFeed: ExploreLocation[] = [
  { id: "loc-1", name: "Gateway of India", city: "Mumbai", category: "heritage", distanceKm: 2.1, reward: 70 },
  { id: "loc-2", name: "Marine Drive", city: "Mumbai", category: "city", distanceKm: 3.4, reward: 55 },
  { id: "loc-3", name: "Juhu Beach", city: "Mumbai", category: "beach", distanceKm: 7.2, reward: 65 },
  { id: "loc-4", name: "Sanjay Gandhi National Park", city: "Mumbai", category: "park", distanceKm: 11.2, reward: 80, isRare: true },
  { id: "loc-5", name: "Hanging Gardens", city: "Mumbai", category: "park", distanceKm: 5.8, reward: 50 },
  { id: "loc-6", name: "Karnala Fort Trail", city: "Panvel", category: "mountain", distanceKm: 37, reward: 110, isRare: true },
  { id: "loc-7", name: "Elephanta Caves", city: "Mumbai", category: "heritage", distanceKm: 12.6, reward: 90, isRare: true },
  { id: "loc-8", name: "Bandra Fort", city: "Mumbai", category: "heritage", distanceKm: 8.2, reward: 75 },
  { id: "loc-9", name: "Aksa Beach", city: "Mumbai", category: "beach", distanceKm: 18.9, reward: 95, isRare: true },
  { id: "loc-10", name: "Powai Lake Promenade", city: "Mumbai", category: "city", distanceKm: 13.3, reward: 68 },
  { id: "loc-11", name: "Tungareshwar Trailhead", city: "Vasai", category: "mountain", distanceKm: 44.2, reward: 130, isRare: true },
  { id: "loc-12", name: "Shivaji Park", city: "Mumbai", category: "park", distanceKm: 9.5, reward: 62 },
  { id: "loc-13", name: "Versova Beach Boardwalk", city: "Mumbai", category: "beach", distanceKm: 9.9, reward: 72 },
  { id: "loc-14", name: "Kanheri Caves", city: "Mumbai", category: "heritage", distanceKm: 15.7, reward: 98, isRare: true }
];

export const initialPosts: TravelPost[] = [
  {
    id: "post-1",
    locationId: "loc-1",
    locationName: "Gateway of India",
    userName: "Priya",
    caption: "Golden hour check-in with city lights.",
    mediaType: "photo",
    likes: 63,
    createdAt: "2h ago"
  },
  {
    id: "post-2",
    locationId: "loc-3",
    locationName: "Juhu Beach",
    userName: "Arjun",
    caption: "Sunset run and chai by the shore.",
    mediaType: "video",
    likes: 41,
    createdAt: "5h ago"
  }
];

export const leaderboardLocalSeed: LeaderboardEntry[] = [
  { id: "lb-1", userName: "Sana", city: "Mumbai", points: 1130, rank: 1 },
  { id: "lb-2", userName: "Kabir", city: "Mumbai", points: 980, rank: 2 },
  { id: "lb-3", userName: "Neha", city: "Mumbai", points: 910, rank: 3 },
  { id: "lb-4", userName: "Rohit", city: "Mumbai", points: 870, rank: 4 }
];

export const leaderboardCountrySeed: LeaderboardEntry[] = [
  { id: "c-1", userName: "Aarav", city: "Delhi", points: 2140, rank: 1 },
  { id: "c-2", userName: "Tara", city: "Bengaluru", points: 2010, rank: 2 },
  { id: "c-3", userName: "Mira", city: "Mumbai", points: 1960, rank: 3 },
  { id: "c-4", userName: "Vihaan", city: "Chennai", points: 1840, rank: 4 }
];

export const leaderboardGlobalSeed: LeaderboardEntry[] = [
  { id: "g-1", userName: "Noah", city: "Berlin", points: 3080, rank: 1 },
  { id: "g-2", userName: "Lina", city: "Dubai", points: 2930, rank: 2 },
  { id: "g-3", userName: "Kenji", city: "Tokyo", points: 2890, rank: 3 },
  { id: "g-4", userName: "Mia", city: "Toronto", points: 2750, rank: 4 }
];

export const weeklyChallenge: Challenge = {
  id: "ch-weekend-parks",
  title: "Weekend Green Quest",
  description: "Visit 3 parks this weekend and upload at least 1 video.",
  requiredVisits: 3,
  bonusPoints: 120
};

export const currentUserSeed: UserProfile = {
  id: "u-you",
  name: "You",
  city: "Mumbai",
  points: 420,
  visitedLocationIds: ["loc-2", "loc-5"],
  badges: [],
  followers: 28,
  following: 44
};
