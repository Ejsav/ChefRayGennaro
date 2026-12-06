// The chef in his own words, and the people he has cooked for in theirs.
// Only real words, approved in writing by the person who said them. An empty
// array hides its section. The template's sample testimonials were removed
// (2026-12-06): invented praise has no place on a real chef's site.

/** The chef's own words. The first appears on the home page. */
export const quotes: { text: string; context?: string; sample?: boolean }[] = [];

/** Client words, approved by the client in writing. Attribution describes,
 *  it doesn't identify. */
export const testimonials: { quote: string; attribution: string; sample?: boolean }[] = [];

/** Verifiable figures for the chef section, e.g.
 *  { figure: "15", label: "years in professional kitchens" }. */
export const credentials: { figure: string; label: string }[] = [];

/** Press and appearances, when they exist. */
export const press: { outlet: string; title: string; url?: string; year?: string }[] = [];
