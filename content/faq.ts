// Frequently asked questions. Rewritten in the copy and conversion pass of
// 2026-12-09. No price, minimum, deposit, fee, cancellation term, staffing
// level or notice period is published: none has been approved by Ray. Answers
// say what the proposal settles rather than promising inclusions.

export type Faq = { id: string; q: string; a: string };

export const faqGroups: { title: string; faqs: Faq[] }[] = [
  {
    title: "Booking and pricing",
    faqs: [
      { id: "cost", q: "How much does a private chef experience cost?", a: "Pricing depends on your menu, guest count, location and service requirements. Share a few details about your event so Chef Ray can prepare a personalized proposal." },
      { id: "book", q: "How do I book?", a: "Start with the inquiry form. Tell Chef Ray what kind of experience you have in mind, the date or a flexible window, the town and an estimated guest count. He'll follow up to talk through the menu, availability and pricing." },
      { id: "confirmed", q: "When is my date confirmed?", a: "Not when you submit an inquiry. Your date is confirmed only once you've agreed the menu, pricing and terms directly with Chef Ray." },
      { id: "lead-time", q: "How far in advance should I reach out?", a: "As early as you can, especially for holidays and larger events. If your date is close, it's still worth asking." },
      { id: "included", q: "What's included?", a: "It depends on the event. Your proposal sets out what Chef Ray will provide, from the menu and cooking to service, equipment and cleanup, so you know exactly what's included before you book." },
      { id: "guests", q: "Is there a minimum or maximum number of guests?", a: "Tell Chef Ray how many guests you're expecting. The right format and availability are worked out for each event, from a dinner for two to a larger celebration." },
    ],
  },
  {
    title: "Menus and food",
    faqs: [
      { id: "menu", q: "Can I personalize the menu?", a: "Yes. Every private dining menu is created for the occasion. Tell Chef Ray the dishes you love, anything you'd rather avoid and the kind of evening you have in mind." },
      { id: "sample-menus", q: "Are the sample menus fixed?", a: "No. They're examples to spark ideas, not a set list. You can ask for a menu like one of them, and it will be adapted to your event." },
      { id: "dietary", q: "Can allergies and dietary needs be accommodated?", a: "Please share every allergy and dietary requirement before the menu is agreed. Chef Ray will discuss what can be safely accommodated in your setting. The risk of cross-contact and the limits of each kitchen are assessed individually, so no menu can be guaranteed free of an allergen until that conversation has happened." },
    ],
  },
  {
    title: "Weddings, events and destinations",
    faqs: [
      { id: "weddings", q: "Does Chef Ray cook for weddings?", a: "Rehearsal dinners, welcome dinners, intimate weddings and celebrations across a wedding weekend suit the way he works. For a larger wedding, share the guest count and the venue and he'll tell you honestly whether, and how, he can help." },
      { id: "corporate", q: "Can Chef Ray cook for a company dinner or retreat?", a: "Yes. Executive dinners, client evenings, team retreats and private parties are planned like any other occasion, around the guests, the setting and the format that suits them." },
      { id: "destination", q: "Will Chef Ray travel for an event?", a: "Destination inquiries are welcome. Share the place, the dates and the number of guests, and he'll tell you what's possible. Travel, timing and any extra help are set out in a proposal before anything is confirmed." },
    ],
  },
  {
    title: "At your home or venue",
    faqs: [
      { id: "kitchen", q: "What do I need in my kitchen?", a: "A working kitchen is usually enough, but the details matter. Describe your kitchen in the inquiry and Chef Ray will let you know what's needed." },
      { id: "equipment", q: "Will Chef Ray bring equipment?", a: "The Hartford Courant reported in 2025 that Chef Ray brings his own equipment to the dinners he cooks in clients' homes. What your event needs, and any rentals, is listed in your proposal." },
      { id: "cleanup", q: "Who handles cleanup?", a: "The Hartford Courant reported in 2025 that Chef Ray leaves the kitchen clean after an in-home dinner. What's included for your event is agreed in your proposal, so you know before you book." },
      { id: "area", q: "Where does Chef Ray cook?", a: "Chef Ray is based in New Haven and cooks across Connecticut. Destination inquiries are welcome, and each one is considered individually." },
    ],
  },
  {
    title: "Catering, classes and gifts",
    faqs: [
      { id: "catering", q: "Does Chef Ray offer catering?", a: "Yes. Chef Ray's Gourmet offers catering and trays for homes, holidays and offices. Tell Chef Ray the date, the number of people and what you'd like, and he'll follow up with options." },
      { id: "chef-or-catering", q: "Should I hire a private chef or a caterer?", a: "It depends on the occasion. A private chef cooks a menu written for your guests in your kitchen and serves it through the evening, which suits a seated dinner or a celebration at home. Catering prepares food to be delivered or set out, which suits a bigger gathering, an office or a holiday table. Chef Ray's Gourmet offers both, so describe the occasion and the guest count and Chef Ray will suggest the format that fits." },
      { id: "holidays", q: "Can I book Chef Ray for a holiday?", a: "Holidays are among the first dates to fill, so ask as early as you can. Chef Ray's Gourmet offers catering and trays for holiday tables, and a holiday dinner at home is planned like any other occasion, subject to his availability." },
      { id: "classes", q: "Does Chef Ray teach cooking classes?", a: "Yes. Chef Ray leads Italian cooking demonstrations at Consiglio's in New Haven, which Consiglio's books directly, and offers private lessons in your own kitchen by arrangement." },
      { id: "gift", q: "Can I give an experience as a gift?", a: "Yes. Tell Chef Ray who it's for and what you have in mind, a dinner or a lesson, and he'll arrange the details with you." },
      { id: "planners", q: "Does Chef Ray work with planners, assistants and venues?", a: "Yes. Event and wedding planners, venue coordinators, personal assistants, house and estate managers and concierges can all use the same inquiry. Say who is coordinating the event and the best way to reach them." },
    ],
  },
  {
    title: "Privacy",
    faqs: [
      { id: "photos", q: "Will photos from my event be published?", a: "Not without your agreement. If privacy matters for your event, say so, and photography and social sharing will be agreed with you in writing." },
      { id: "question-only", q: "Can I ask a question without a full plan?", a: "Of course. Share what you know and use the notes field for anything you're unsure about." },
    ],
  },
];

const byId = new Map(faqGroups.flatMap((g) => g.faqs).map((f) => [f.id, f]));
/** A short set of questions to place next to a call to action. */
export const faqSubset = (...ids: string[]) => ids.map((id) => byId.get(id)).filter((f): f is Faq => !!f);

/** The pricing model, in one paragraph, wherever pricing comes up. */
export const pricingNote =
  "Pricing depends on your menu, guest count, location and service requirements. Share a few details about your event so Chef Ray can prepare a personalized proposal.";

/** How an inquiry becomes an event. Only practices the site already states. */
export const howItWorks = {
  eyebrow: "How it works",
  heading: "Three steps to your event",
  steps: [
    { title: "Tell Chef Ray about your occasion", body: "Share your name, phone number and the kind of experience. Add the date, town and guest count if you know them." },
    { title: "Create your menu", body: "Chef Ray talks with you about the menu, your guests' preferences and any dietary needs." },
    { title: "Finalize your experience", body: "You receive a proposal with the menu, pricing and details. Your date is confirmed only once you've agreed to it." },
  ],
} as const;

export const questionsPage = {
  seo: {
    title: "Private Chef FAQs: Pricing, Menus & Booking | Chef Ray Gennaro",
    description: "Answers to common questions about booking private chef Ray Gennaro, including pricing, menus, dietary needs, kitchens, weddings, destinations, catering, classes and gifts.",
  },
  eyebrow: "FAQs",
  lines: ["Questions people ask", "before they plan"] as [string, string],
  intro: "Pricing, menus, dietary needs and what happens after you inquire. If your question isn't here, ask it in your inquiry.",
  close: {
    lines: ["Let's talk about", "your occasion"] as [string, string],
    body: "You don't need every detail. Your name, phone number and the kind of experience are enough to start.",
    cta: "Plan Your Event",
  },
} as const;
