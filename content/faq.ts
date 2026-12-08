// Questions, verbatim from the approved copy deck
// (docs/ray-master/01_WEBSITE_BLUEPRINT/01_FINAL_WORD_FOR_WORD_WEBSITE_COPY.md,
// "12. QUESTIONS"). No price, deposit, cancellation, staffing or notice
// figure is published until Ray approves one in writing.

export const faqGroups: { title: string; faqs: { q: string; a: string }[] }[] = [
  {
    title: "Planning",
    faqs: [
      { q: "How do I begin?", a: "Send an inquiry with the date, location, occasion and approximate number of guests. Include anything else you already know. We will review the details and discuss the next steps." },
      { q: "How far ahead should I reach out?", a: "As early as you can, especially for holidays, larger occasions or unusual settings. If your date is close, you're still welcome to ask." },
      { q: "Is there a minimum or maximum number of guests?", a: "Tell us how many people you're inviting. The right format, staffing and availability are determined for each request." },
      { q: "Is there a minimum price?", a: "Pricing is not presented as a fixed package on this website. The proposed cost depends on your menu, setting, number of guests and services required. You can share a budget in your inquiry to help guide the conversation." },
      { q: "When is a date confirmed?", a: "A date is not confirmed just by submitting an inquiry. Availability, pricing and terms are agreed directly before any reservation is finalized." },
    ],
  },
  {
    title: "Food and service",
    faqs: [
      { q: "Can we choose what to eat?", a: "Absolutely. Tell us the dishes you love, things you'd rather avoid and the overall feeling you want. The menu conversation starts there." },
      { q: "Can you accommodate food allergies?", a: "Please disclose every allergy and dietary requirement before the menu is agreed. We will discuss what can be safely accommodated for the specific setting. Cross-contact and kitchen limitations must be evaluated individually." },
      { q: "Are the sample menus fixed?", a: "No. They are examples to help spark ideas. They are not a promise that particular dishes, ingredients or courses will always be available." },
      { q: "Will serving staff and equipment be included?", a: "That depends on the event. The proposal should identify the chef's responsibilities, the service team if needed, equipment, rentals and any additional charges." },
      { q: "Do we need a professional kitchen?", a: "Not always, but the facilities matter. Share what the kitchen is like and we can discuss what may be possible." },
      { q: "What happens with setup and cleanup?", a: "Setup and cleanup responsibilities are clarified in the proposal so you know what is included before booking." },
    ],
  },
  {
    title: "Travel and occasions",
    faqs: [
      { q: "Where is Chef Ray based?", a: "Connecticut, with roots in New Haven. Travel outside Connecticut is considered individually and subject to availability." },
      { q: "Can I inquire about a yacht, island or destination?", a: "Yes. Please include the location, access and kitchen details. An inquiry is not a guarantee that a setting can be accommodated." },
      { q: "Does Ray offer cooking lessons?", a: "Ray has led Italian cooking classes and demonstrations. Private lessons and new sessions are subject to format and date availability." },
      { q: "Do you work with event planners?", a: "Planners and hosts can both submit inquiries. Please tell us who is coordinating the event and the best way to reach them." },
    ],
  },
  {
    title: "Privacy",
    faqs: [
      { q: "Will you publish images from my event?", a: "Please tell us if privacy is important to your event. Photography, social sharing and publicity terms should be discussed and agreed in writing before the engagement." },
      { q: "Can I ask a question without submitting a full plan?", a: "Yes. Share what you know and use the notes field for anything you're unsure about." },
    ],
  },
];

export const questionsPage = {
  seo: {
    title: "Private Chef Questions | Chef Ray Gennaro",
    description: "Answers about requesting private dining, menus, locations, dietary needs and events with Chef Ray Gennaro.",
  },
  eyebrow: "Before you begin",
  lines: ["A few things you", "might want to know."] as [string, string],
  intro: "Every gathering is different. Here's how to get a conversation started.",
  close: {
    lines: ["Ready to talk", "about yours?"] as [string, string],
    body: "No perfect plan required. Just a good starting point.",
    cta: "Send an inquiry",
  },
} as const;
