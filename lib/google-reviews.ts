// Google reviews of Chef Ray's Google Business Profile, through the Places API
// (New), Place Details. Server-only: the API key never reaches a browser, and
// no route of this site proxies the API, so nobody else can spend its quota.
//
// Off unless every prerequisite is configured (docs/discovery/GOOGLE.md):
//   GOOGLE_REVIEWS=on              the switch
//   GOOGLE_PLACE_ID                the verified listing's Place ID
//   GOOGLE_PLACES_API_KEY          a key restricted to Places API (New)
//   NEXT_PUBLIC_GBP_URL            the listing's public Google Maps URL
//   GOOGLE_REVIEWS_REVALIDATE      seconds between refreshes (default 3600)
//
// What Google returns is shown as Google returns it: the same reviews, in the
// same order, with their text unaltered and each author credited and linked.
// No review is chosen, filtered, shortened or rewritten, none becomes a site
// testimonial, and none is marked up as Review or AggregateRating data.
// Any failure (missing setting, timeout, error, malformed answer) yields the
// fallback: a plain link to the listing, or nothing if that is unknown too.

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  /** Google's own wording, e.g. "2 months ago" */
  when: string;
  publishTime?: string;
  url?: string;
};

export type GoogleReviewsResult =
  | { status: "off" }
  | { status: "fallback"; mapsUrl: string; reason: string }
  | {
      status: "ok";
      rating?: number;
      count?: number;
      reviews: GoogleReview[];
      mapsUrl: string;
      reviewsUrl?: string;
      writeReviewUrl?: string;
    };

export type ReviewsConfig = {
  enabled: boolean;
  placeId?: string;
  apiKey?: string;
  mapsUrl?: string;
  revalidate: number;
};

export function reviewsConfig(env: Record<string, string | undefined> = process.env): ReviewsConfig {
  const revalidate = Number(env.GOOGLE_REVIEWS_REVALIDATE);
  return {
    enabled: env.GOOGLE_REVIEWS === "on",
    placeId: env.GOOGLE_PLACE_ID?.trim() || undefined,
    apiKey: env.GOOGLE_PLACES_API_KEY?.trim() || undefined,
    mapsUrl: env.NEXT_PUBLIC_GBP_URL?.trim() || undefined,
    revalidate: Number.isFinite(revalidate) && revalidate >= 300 ? revalidate : 3600,
  };
}

const FIELDS = "rating,userRatingCount,reviews,googleMapsUri,googleMapsLinks";
const isHttps = (u: unknown): u is string => typeof u === "string" && /^https:\/\//.test(u);

type PlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string; placeUri?: string };
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    publishTime?: string;
    googleMapsUri?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
};

/** Turns Google's answer into what the page shows; anything unusable is dropped, never invented. */
export function normalizePlace(d: PlaceDetails, mapsUrl: string): Extract<GoogleReviewsResult, { status: "ok" }> {
  const reviews = (d.reviews ?? []).flatMap((r): GoogleReview[] => {
    const text = r.text?.text ?? r.originalText?.text;
    const author = r.authorAttribution?.displayName;
    if (!text || !author || typeof r.rating !== "number") return [];
    return [{
      author,
      authorUrl: isHttps(r.authorAttribution?.uri) ? r.authorAttribution!.uri : undefined,
      authorPhoto: isHttps(r.authorAttribution?.photoUri) ? r.authorAttribution!.photoUri : undefined,
      rating: r.rating,
      text,
      when: r.relativePublishTimeDescription ?? "",
      publishTime: r.publishTime,
      url: isHttps(r.googleMapsUri) ? r.googleMapsUri : undefined,
    }];
  });
  return {
    status: "ok",
    rating: typeof d.rating === "number" ? d.rating : undefined,
    count: typeof d.userRatingCount === "number" ? d.userRatingCount : undefined,
    reviews,
    mapsUrl: isHttps(d.googleMapsUri) ? d.googleMapsUri : mapsUrl,
    reviewsUrl: isHttps(d.googleMapsLinks?.reviewsUri) ? d.googleMapsLinks!.reviewsUri : undefined,
    writeReviewUrl: isHttps(d.googleMapsLinks?.writeAReviewUri) ? d.googleMapsLinks!.writeAReviewUri : undefined,
  };
}

export async function getGoogleReviews(cfg: ReviewsConfig = reviewsConfig(), fetchImpl: typeof fetch = fetch): Promise<GoogleReviewsResult> {
  if (!cfg.mapsUrl) return { status: "off" };
  if (!cfg.enabled) return { status: "fallback", mapsUrl: cfg.mapsUrl, reason: "disabled" };
  if (!cfg.placeId || !cfg.apiKey) return { status: "fallback", mapsUrl: cfg.mapsUrl, reason: "not configured" };
  if (!/^[A-Za-z0-9_-]{10,}$/.test(cfg.placeId)) return { status: "fallback", mapsUrl: cfg.mapsUrl, reason: "invalid place id" };
  try {
    const res = await fetchImpl(`https://places.googleapis.com/v1/places/${cfg.placeId}?languageCode=en`, {
      headers: { "X-Goog-Api-Key": cfg.apiKey, "X-Goog-FieldMask": FIELDS },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: cfg.revalidate },
    } as RequestInit);
    if (!res.ok) {
      console.warn(`[google-reviews] Places API answered HTTP ${res.status}`);
      return { status: "fallback", mapsUrl: cfg.mapsUrl, reason: `http ${res.status}` };
    }
    return normalizePlace((await res.json()) as PlaceDetails, cfg.mapsUrl);
  } catch (e) {
    console.warn(`[google-reviews] ${(e as Error).name}: ${(e as Error).message}`);
    return { status: "fallback", mapsUrl: cfg.mapsUrl, reason: "unavailable" };
  }
}
