interface VerificationInput {
  gpsDistanceMeters: number;
  mediaAttached: boolean;
  timestampSkewMinutes: number;
}

export interface VerificationOutput {
  ok: boolean;
  checks: {
    gps: boolean;
    media: boolean;
    timestamp: boolean;
    visual: boolean;
  };
  qualityScore: number;
}

export function runMockVerification(input: VerificationInput): VerificationOutput {
  const gps = input.gpsDistanceMeters <= 120;
  const media = input.mediaAttached;
  const timestamp = input.timestampSkewMinutes <= 10;
  const qualityScore = Number((0.65 + Math.random() * 0.35).toFixed(2));
  const visual = qualityScore >= 0.72;

  return {
    ok: gps && media && timestamp && visual,
    checks: { gps, media, timestamp, visual },
    qualityScore
  };
}
