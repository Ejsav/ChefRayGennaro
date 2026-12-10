import { officialOrigin, site } from "@/lib/site";
import { experiences, experienceHref } from "@/content/experiences";
import { weddings, destinationDining, type ServiceLanding } from "@/content/services";
import { faqGroups, pricingNote, howItWorks } from "@/content/faq";
import { pressPage, sources, classesPage, communityPage, timeline } from "@/content/research";
import { chapters, chefPage } from "@/content/chef";
import { menus } from "@/content/menus";

// /llms.txt and /llms-full.txt (llmstxt.org), generated from the same content
// the pages render, so they never drift from the site. Plain facts with their
// sources, the official domain only, and no instructions addressed to the
// reader. Nothing confidential: no recipients, leads, prices beyond the
// publicly listed class ticket, or unconfirmed services.

const url = (path: string) => `${officialOrigin}${path === "/" ? "" : path}`;
const link = (title: string, path: string, note?: string) => `- [${title}](${url(path)})${note ? `: ${note}` : ""}`;

const summary =
  "Chef Ray Gennaro (full name Raymond Gennaro Aurioso) is a private chef based in New Haven, Connecticut. He grew up in his family's Italian-American restaurant kitchens, studied culinary arts at Johnson & Wales University and cooks private dinners, weddings and celebrations, private events and destination occasions, with menus written for each one. Destination inquiries are welcome and considered individually.";

const facts = [
  `Public name: ${site.publicName}. Full name: ${site.legalName}.`,
  `Business: ${site.brand}, operated by ${site.company}, registered in Connecticut on May 24, 2021 (Connecticut Secretary of the State).`,
  "Home base: New Haven, Connecticut. Service across Connecticut. Destination inquiries are welcome and considered individually; no other region is a standing service area.",
  "Cuisine: Italian-American at its roots, with a range that has included American and Spanish cooking (News 12).",
  "Training: culinary arts at Johnson & Wales University (Hartford Courant; Chef Ray's own account).",
  "Pricing: set individually for each occasion in a written proposal. No published private-dining prices.",
  `How to inquire: the form at ${url("/inquire")} (name, phone and the kind of event are enough). No payment is taken on the site, and nothing is booked until a proposal is agreed.`,
];

function serviceBlock(p: ServiceLanding): string[] {
  return [
    `## ${p.name}`,
    "",
    `${p.intro} ${p.intro2}`,
    "",
    ...p.sections.flatMap((s) => [`### ${s.heading}`, "", ...s.body, ...(s.list ? ["", ...s.list.items.map((i) => `- ${i}`)] : []), ""]),
    `### ${p.share.heading}`,
    "",
    ...p.share.items.map((i) => `- ${i}`),
    "",
    `### ${p.audience.heading}`,
    "",
    p.audience.body,
    "",
    ...p.faqs.flatMap((f) => [`**${f.q}** ${f.a}`, ""]),
    `Page: ${url(p.path)}`,
    "",
  ];
}

export function llmsTxt(): string {
  return [
    `# ${site.publicName}`,
    "",
    `> ${summary}`,
    "",
    ...facts.map((f) => `- ${f}`),
    "",
    "## Services",
    "",
    ...experiences.map((e) => link(e.name, experienceHref(e), e.card.description)),
    link("Cooking classes", "/classes", "Italian cooking demonstrations at Consiglio's in New Haven, hands-on classes in North Haven and private lessons at home."),
    link("Sample menus", "/menus", "Illustrative Italian-American menus. Each event's menu is written for it."),
    "",
    "## About Chef Ray",
    "",
    link("Meet the Chef", "/chef", "His family's restaurants in New Haven, his training, his restaurant years, private dining and teaching."),
    link("Press", "/press", "Hartford Courant, New Haven Register, News 12, WTNH, iHeartRadio and Edible Nutmeg, each linked to the original."),
    link("Community", "/community", "The CT Food & Fire Project, cooking for Connecticut fire departments since 2020."),
    link("Portfolio", "/gallery", "Photographs of his food, events and classes."),
    "",
    "## Planning",
    "",
    link("Plan Your Event", "/inquire", "The inquiry form. Phone is required, email optional."),
    link("Frequently asked questions", "/questions", "Pricing, menus, dietary needs, weddings, destinations, kitchens and catering."),
    link("Service area", "/private-chef", "Connecticut, with destination inquiries considered individually."),
    "",
    "## Optional",
    "",
    link("Full text for language models", "/llms-full.txt", "The facts, services, questions and press on one page."),
    link("Privacy", "/privacy"),
    link("Terms", "/terms"),
    "",
  ].join("\n");
}

export function llmsFullTxt(): string {
  const press = [...pressPage.coverage, ...pressPage.onAir].map((c) => {
    const s = sources[c.source];
    const href = "url" in s && s.url ? ` (${s.url})` : "";
    return `- ${s.outlet}, ${c.kind.toLowerCase()}${"date" in s && s.date ? `, ${s.date}` : ""}: ${c.summary}${href}`;
  });
  return [
    `# ${site.publicName}`,
    "",
    `> ${summary}`,
    "",
    "## Facts",
    "",
    ...facts.map((f) => `- ${f}`),
    "",
    "## Biography",
    "",
    chefPage.fullName,
    "",
    ...chapters.flatMap((c) => [`### ${c.heading}`, "", ...c.body, ""]),
    "### Timeline",
    "",
    ...timeline.map((t) => `- ${t.when}: ${t.what}`),
    "",
    "## Experiences",
    "",
    ...experiences.flatMap((e) => [
      `### ${e.name}`,
      "",
      e.lead,
      "",
      ...e.body,
      "",
      `Who it's for: ${e.forWhom}`,
      "",
      `How planning begins: ${e.begins}`,
      "",
      `Page: ${url(experienceHref(e))}`,
      "",
    ]),
    ...serviceBlock(weddings),
    ...serviceBlock(destinationDining),
    "## Cooking classes",
    "",
    classesPage.lead,
    "",
    classesPage.consiglios.body,
    "",
    classesPage.kitchenCompany.body,
    "",
    classesPage.private.body,
    "",
    `Page: ${url("/classes")}`,
    "",
    "## Sample menus",
    "",
    "Illustrative menus, not fixed offerings. Each event's menu is written for it.",
    "",
    ...menus.map((m) => `- ${m.title} (${m.setting}): ${m.courses.map((c) => c.dish).join("; ")}`),
    "",
    "## Community",
    "",
    ...communityPage.fire.body,
    "",
    communityPage.mentoring.body,
    "",
    "## Press and broadcast",
    "",
    "Headlines and characterizations are the publications' own.",
    "",
    ...press,
    "",
    "## How an inquiry works",
    "",
    ...howItWorks.steps.map((s, i) => `${i + 1}. ${s.title}. ${s.body}`),
    "",
    pricingNote,
    "",
    "## Frequently asked questions",
    "",
    ...faqGroups.flatMap((g) => [`### ${g.title}`, "", ...g.faqs.flatMap((f) => [`**${f.q}** ${f.a}`, ""])]),
    `Inquiries: ${url("/inquire")}`,
    "",
  ].join("\n");
}
