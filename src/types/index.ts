export type LocationCategory = "mountain" | "beach" | "city" | "heritage" | "park";

export interface ExploreLocation {
  id: string;
  name: string;
  city: string;
  category: LocationCategory;
  distanceKm: number;
  reward: number;
  isRare?: boolean;
}

export interface TravelPost {
  id: string;
  locationId: string;
  locationName: string;
  userName: string;
  caption: string;
  mediaType: "photo" | "video";
  likes: number;
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  rule: string;
  icon: string;
}

export interface UserProfile {
  id: string;
  name: string;
  city: string;
  points: number;
  visitedLocationIds: string[];
  badges: Badge[];
  followers: number;
  following: number;
}

export interface LeaderboardEntry {
  id: string;
  userName: string;
  city: string;
  points: number;
  rank: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  requiredVisits: number;
  bonusPoints: number;
}

export interface CheckInResult {
  ok: boolean;
  reason?: string;
  pointsEarned?: number;
  unlockedBadge?: Badge;
}
