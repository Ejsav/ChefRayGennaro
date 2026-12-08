// Sample menus, verbatim from the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "03. MENUS"). They are illustrative examples, not historical menus and not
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
    photo: { slot: "menu-sunday", label: "From Ray's kitchen", tone: "ember", alt: "Meatballs in tomato sauce in a black skillet." },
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
    photo: { slot: "menu-late-summer", label: "From Ray's kitchen", tone: "linen", alt: "A fried rice ball on tomato sauce, seen from above." },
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
    photo: { slot: "menu-water", label: "From Ray's kitchen", tone: "tide", alt: "Linguine with shrimp in a white bowl." },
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
    title: "Sample Menus | Chef Ray Gennaro",
    description:
      "Explore illustrative Italian-American private dining menus and seasonal food ideas from Chef Ray Gennaro. Every proposal is discussed individually.",
  },
  eyebrow: "The kitchen",
  lines: ["The food is where the", "story gets interesting."] as [string, string],
  intro:
    "A menu should sound like the night you want to have. These examples show different directions a gathering might take. They are not fixed packages or records of previous events.",
  selector: "Explore a menu",
  cta: "Start with this style of menu",
  disclaimer:
    "Sample concepts for inspiration only. Dishes, ingredients, service and availability are discussed with Chef Ray before a proposal is agreed. Menus may change with season, sourcing, allergies and preferences.",
  close: {
    lines: ["You don't have to", "know the menu yet."] as [string, string],
    body: "Tell us the occasion, the people and a few dishes you love. That's more than enough to begin.",
    cta: "Plan your menu",
  },
} as const;
