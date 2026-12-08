// Copy built from the research of 2026-12-08 (docs/FACTS_PENDING.md, rows
// R-01 to R-29) and held back until Ray confirms it. Each block names the
// switch in lib/site.ts (`site.confirmed`) that releases it; the switches stay
// false until Eric records Ray's confirmation. A local review build
// (NEXT_PUBLIC_REVIEW=1, refused on Vercel and in CI) shows every block so
// the compositions can be judged before anyone is asked to approve them.
//
// Wording rules for this file:
//   · say only what the cited evidence says, in the plainest form;
//   · where sources disagree (ages, restaurant spellings, start year), say
//     less, never pick a version;
//   · no prices, capacities, programme dates or client names: they are
//     historical or unconfirmed (R-10, R-25 to R-29);
//   · a brand in a photograph is documentary context, never an endorsement.

import type { site } from "@/lib/site";

export type Gate = keyof typeof site.confirmed;

/** Paragraphs added to a biography chapter (content/chef.ts) once confirmed. */
export const chapterAdditions: Record<string, { gate: Gate; paragraph: string; source: string }[]> = {
  "where-it-started": [
    {
      gate: "heritage",
      // R-02: the names as Ray printed them on 2025-08-10. The Courant spells
      // two of them differently; Ray chooses the printed form.
      paragraph: "His father, Chef Gennaro, owned and cooked in restaurants of his own: Gennaro's Ristorante D'Amalfi, Amalfi Grille, Christina's Cafe and Ristorante Amalfi in East Haven.",
      source: "R-01, R-02",
    },
  ],
  "the-kitchen": [
    {
      gate: "education",
      // R-05 (Courant, one secondary source). Campus, degree and year (R-06)
      // are Ray's own statement and stay out until he confirms the credential.
      paragraph: "He is a graduate of Johnson & Wales University's culinary program.",
      source: "R-05",
    },
  ],
  today: [
    {
      gate: "community",
      // R-14, R-15. No dates, no participants, no claim that a planned meal
      // took place or that a programme is ongoing.
      paragraph: "He also gives his time beyond the table, cooking for Connecticut firefighters and mentoring young cooks.",
      source: "R-14, R-15",
    },
  ],
};

/** /chef › In print and on air. Released by `press`. */
export const record = {
  gate: "press" as Gate,
  eyebrow: "In print and on air",
  heading: "Where Ray's work has been noticed.",
  items: [
    {
      // R-09: cited as text with attribution. No scans; no link until a
      // published URL is verified and the publisher's terms allow it.
      kind: "In print",
      outlet: "Hartford Courant",
      title: "“The Jordan of cooking”",
      detail: "A feature by Pam McLoughlin on Ray's house calls, published in December 2025.",
      href: undefined as string | undefined,
    },
    {
      // R-11: the visit only. No programme, episode or topic is established.
      kind: "On air",
      outlet: "iHeartRadio, Hartford",
      title: "In the studio",
      detail: "A visit to the station's Hartford studio in December 2025.",
      href: undefined as string | undefined,
      slot: "record-radio",
    },
  ],
  note: "Headlines are the publishers' own.",
};

/** /experiences › Where Ray teaches. Released by `venues`. */
export const teaching = {
  gate: "venues" as Gate,
  eyebrow: "Where Ray teaches",
  heading: "Classes in New Haven County.",
  // Row 6, R-12, R-13. No class dates, prices or seat counts (R-26).
  body: "Ray has taught hands-on classes at The Kitchen Company in North Haven and cooking demonstrations at Consiglio's in New Haven. Ask about upcoming dates, or about a class of your own.",
  slot: "teach-venue",
  cta: { href: "/inquire?experience=cooking-with-ray", label: "Ask about a class" },
};

/** /experiences › Also by arrangement. Each line has its own switch. */
export const alsoByArrangement = {
  eyebrow: "Also by arrangement",
  heading: "Beyond the dinner itself.",
  items: [
    {
      gate: "catering" as Gate,
      // R-19: coverage, menus, minimums and lead times to confirm first.
      name: "Catering and trays",
      body: "Trays for holidays, homes and offices, delivered in Connecticut.",
    },
    {
      gate: "giftCertificates" as Gate,
      // R-20: offered only as an inquiry; no purchase flow until terms exist.
      name: "Gift certificates",
      body: "An evening with Ray, given as a gift. Ask and Ray will arrange it.",
    },
    {
      gate: "foodTruck" as Gate,
      // R-23: a lead only, until Ray confirms the truck is active.
      name: "Food truck",
      body: "Ray's cooking, served from a food truck at your event.",
    },
  ],
  cta: { href: "/inquire", label: "Ask about these" },
};
