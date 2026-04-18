import { ExploreLocation } from "../types";

// Local dummy search for Nearby Places.
// Replace this with Google Places API integration later.
export function searchNearbyPlaces(places: ExploreLocation[], query: string): ExploreLocation[] {
  const input = query.trim().toLowerCase();
  if (!input) {
    return places;
  }

  return places
    .filter((place) => {
      const haystack = `${place.name} ${place.city} ${place.category}`.toLowerCase();
      return haystack.includes(input);
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
