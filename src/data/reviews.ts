export interface PatientReview {
  id: string;
  patientName: string;
  rating: number;
  date: string;
  treatment?: string;
  content: string;
  source: "Google";
  verified: boolean;
}

// Per strict anti-fabrication guidelines:
// Do not fabricate patient reviews or ratings.
// Verified Google Reviews can be added via /admin or directly here once exported
// from the clinic's verified Google Business Profile.
export const VERIFIED_REVIEWS: PatientReview[] = [];

export const REVIEW_STATUS = {
  hasVerifiedReviews: false,
  note: "Live Google Business Profile reviews have not yet been imported. Add verified patient reviews in Admin -> Reviews or connect your Google Business Profile Place ID.",
};
