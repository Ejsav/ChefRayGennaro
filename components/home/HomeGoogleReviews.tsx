import { Eyebrow } from "@/components/ui/Eyebrow";
import { getGoogleReviews } from "@/lib/google-reviews";

// Home › Reviews on Google. Renders nothing until Chef Ray's Google Business
// Profile is configured (lib/google-reviews.ts). With the listing's URL alone
// it is one quiet line linking to the reviews on Google; with the Places API
// switched on it shows what Google returns, as Google returns it: the rating
// and count, the reviews in Google's order and wording, each author credited
// and linked, and Google named as the source. Plain server-rendered HTML: no
// script, no widget, no layout shift. Never marked up as Review data.
const stars = (n: number) => `${n.toFixed(1)} out of 5`;

export async function HomeGoogleReviews() {
  const data = await getGoogleReviews();
  if (data.status === "off") return null;

  if (data.status === "fallback") {
    return (
      <section aria-label="Reviews on Google" className="tone-dark border-t border-line">
        <div className="container-x py-10">
          <a href={data.mapsUrl} rel="noopener" target="_blank" className="text-[0.7rem] uppercase tracking-[0.22em] text-fg-muted transition-colors hover:text-accent" data-track="out:google-reviews">
            Read Chef Ray&rsquo;s reviews on Google<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
    );
  }

  const { rating, count, reviews } = data;
  const all = data.reviewsUrl ?? data.mapsUrl;
  return (
    <section aria-labelledby="google-reviews-title" className="tone-dark section relative border-t border-line">
      <div className="container-x grid gap-y-14 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
        <div className="md:col-span-5 lg:col-span-4">
          <Eyebrow>Reviews on Google</Eyebrow>
          <h2 id="google-reviews-title" className="mt-10 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.02] tracking-[-0.01em]">
            {rating !== undefined ? <>{rating.toFixed(1)}<span className="italic text-accent"> of 5</span></> : "What guests wrote"}
          </h2>
          {count !== undefined ? (
            <p className="mt-6 max-w-[22rem] text-fg-muted">
              From {count} {count === 1 ? "review" : "reviews"} on Google.{reviews.length && reviews.length < count ? ` Shown here: the ${reviews.length} Google selects.` : ""}
            </p>
          ) : null}
          <p className="mt-6 flex flex-col gap-3 text-[0.7rem] uppercase tracking-[0.22em]">
            <a href={all} rel="noopener" target="_blank" className="transition-colors hover:text-accent" data-track="out:google-reviews">
              Read all reviews on Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {data.writeReviewUrl ? (
              <a href={data.writeReviewUrl} rel="noopener" target="_blank" className="text-fg-muted transition-colors hover:text-accent" data-track="out:google-review-write">
                Write a review<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </p>
        </div>

        {reviews.length ? (
          <ul className="border-t border-line md:col-span-7 lg:col-start-6">
            {reviews.map((r, i) => (
              <li key={`${r.author}-${i}`} className="border-b border-line py-7">
                <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span className="font-display text-[clamp(1.2rem,1.8vw,1.5rem)] leading-tight">
                    {r.authorUrl ? <a href={r.authorUrl} rel="noopener" target="_blank" className="transition-colors hover:text-accent">{r.author}<span className="sr-only"> (opens in a new tab)</span></a> : r.author}
                  </span>
                  <span className="text-[0.66rem] uppercase tracking-[0.22em] text-fg-muted">
                    <span aria-label={stars(r.rating)}>{"★".repeat(Math.round(r.rating))}</span>
                    {r.when ? ` · ${r.when}` : ""}
                  </span>
                </p>
                <p className="mt-3 max-w-[40rem] whitespace-pre-line text-fg-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="text-[0.62rem] uppercase tracking-[0.22em] text-fg-muted md:col-span-12">Reviews and rating: Google Maps</p>
      </div>
    </section>
  );
}
