// Sample menus, first written from the approved copy deck (docs/ray-master,
// "03. MENUS"); page copy revised 2026-12-09. They are illustrative examples, not historical menus and not
// current offerings: every dish is to be confirmed with Ray before it is
// treated as one. The permanent disclaimer sits directly beneath them.
//
// Each menu shows one real photograph from Ray's kitchen (media slot). The
// label describes the photograph, never a dish on the sample menu, so no
// picture is passed off as a course it is not.

import type { PlateTone } from "@/components/ui/Plate";

export type Course = { label: string; dish: string };
export type Menu = {
  slug: string;
  title: string;
  /** the deck's "Setting" line */
  setting: string;
  intro: string;
  courses: Course[];
  photo: { slot: string; label: string; alt: string; tone: PlateTone };
};

export const menus: Menu[] = [
  {
    slug: "sunday-new-haven",
    title: "Sunday, the New Haven way",
    setting: "A family gathering · All seasons",
    intro: "A long table, familiar flavors, and the kind of meal nobody wants to rush.",
    courses: [
      { label: "Antipasto", dish: "Roasted peppers, sharp provolone, marinated olives, cured meats, warm bread" },
      { label: "Primo", dish: "Rigatoni with slow-cooked tomato sauce and grated pecorino" },
      { label: "Secondo", dish: "Braised meatballs and braciole, served family style" },
      { label: "Contorno", dish: "Garlicky broccoli rabe" },
      { label: "Dolce", dish: "Ricotta cheesecake and espresso" },
    ],
    photo: { slot: "menu-sunday", label: "The Sunday skillet", tone: "ember", alt: "Meatballs in tomato sauce in a black skillet." },
  },
  {
    slug: "late-summer-connecticut",
    title: "Late summer in Connecticut",
    setting: "An evening with friends · Late summer",
    intro: "The best ingredients of the season, with just enough restraint to let them speak.",
    courses: [
      { label: "To begin", dish: "Tomatoes, basil, fresh mozzarella, aged balsamic" },
      { label: "Pasta", dish: "Hand-cut pasta, sweet corn, brown butter, pecorino" },
      { label: "Seafood", dish: "Simply prepared local fish, charred lemon, herb sauce" },
      { label: "On the side", dish: "Market greens and roasted seasonal vegetables" },
      { label: "Dolce", dish: "Peaches, mascarpone and almond crumble" },
    ],
    photo: { slot: "menu-late-summer", label: "Fried golden", tone: "linen", alt: "A fried rice ball on tomato sauce, seen from above." },
  },
  {
    slug: "evening-by-the-water",
    title: "An evening by the water",
    setting: "Waterfront gathering · Summer",
    intro: "Fresh, bright flavors for a dinner that moves at its own pace.",
    courses: [
      { label: "To begin", dish: "Chilled seafood and lemon" },
      { label: "Pasta", dish: "Linguine with clams, garlic, olive oil and parsley" },
      { label: "Main", dish: "Grilled fish with seasonal vegetables and a fresh herb finish" },
      { label: "On the side", dish: "Roasted potatoes, citrus and sea salt" },
      { label: "Dolce", dish: "Lemon olive-oil cake and berries" },
    ],
    photo: { slot: "menu-water", label: "Into the pan", tone: "tide", alt: "Two shrimp searing in a steel pan on the stove." },
  },
  {
    slug: "winter-table",
    title: "A winter table",
    setting: "A milestone dinner · Winter",
    intro: "Slow cooking, rich flavors and a reason to stay at the table a little longer.",
    courses: [
      { label: "To begin", dish: "Escarole and white bean soup" },
      { label: "Pasta", dish: "Short-rib agnolotti with sage and brown butter" },
      { label: "Main", dish: "Braised beef with saffron risotto" },
      { label: "On the side", dish: "Roasted winter greens" },
      { label: "Dolce", dish: "Tiramisù and coffee" },
    ],
    photo: { slot: "menu-winter", label: "Ray, at work", tone: "smoke", alt: "Chef Ray Gennaro looking down at his work in low light." },
  },
];

export const menusPage = {
  seo: {
    title: "Sample Italian-American Private Dining Menus | Chef Ray Gennaro",
    description:
      "Sample Italian-American menus from private chef Ray Gennaro, from a New Haven Sunday table to an evening by the water. Each one is a starting point for a menu written for your occasion.",
  },
  eyebrow: "Sample menus",
  lines: ["Menus rooted in tradition", "and written for you"] as [string, string],
  intro:
    "These sample menus show how Chef Ray cooks, from a New Haven Sunday table to a summer evening by the water. Each one is a starting point. Your menu is written for your occasion, your guests and the season.",
  selector: "Choose a sample menu",
  cta: "Request a Menu Like This",
  disclaimer:
    "Sample menus for inspiration. Your menu is created with Chef Ray for your occasion, the season and your guests, including any allergies or dietary needs.",
  close: {
    lines: ["You don't need", "a menu to begin"] as [string, string],
    body: "Tell Chef Ray the occasion, your guests and a few dishes you love. That's enough to start.",
    cta: "Plan Your Event",
  },
} as const;
