import { badgeCatalog } from "../data/mockData";
import { Badge, ExploreLocation } from "../types";

export function computePoints(location: ExploreLocation, isFirstVisit: boolean, qualityScore: number): number {
  let points = location.reward;

  if (isFirstVisit) {
    points += 35;
  }

  if (location.isRare) {
    points += 40;
  }

  if (qualityScore >= 0.85) {
    points += 25;
  }

  return points;
}

export function detectNewBadge(visitedCount: number, categoryVisits: Record<string, number>, existing: Badge[]): Badge | undefined {
  const has = (id: string) => existing.some((b) => b.id === id);

  if (visitedCount >= 50 && !has("globetrotter")) {
    return badgeCatalog.find((b) => b.id === "globetrotter");
  }

  if (visitedCount >= 20 && !has("adventurer")) {
    return badgeCatalog.find((b) => b.id === "adventurer");
  }

  if (visitedCount >= 5 && !has("explorer")) {
    return badgeCatalog.find((b) => b.id === "explorer");
  }

  if ((categoryVisits.mountain ?? 0) >= 3 && !has("peak-seeker")) {
    return badgeCatalog.find((b) => b.id === "peak-seeker");
  }

  if ((categoryVisits.beach ?? 0) >= 3 && !has("coast-chaser")) {
    return badgeCatalog.find((b) => b.id === "coast-chaser");
  }

  return undefined;
}
