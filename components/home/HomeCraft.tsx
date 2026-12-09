import Image from "next/image";
import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Shot, Title } from "@/components/home/Shot";
import { home } from "@/content/home";
import { classesPage, sources } from "@/content/research";
import { slotImage } from "@/lib/media";

// Home › Sharing the craft. Demonstrations at Consiglio's, hands-on classes
// at The Kitchen Company, mentoring. The next evening is shown only when
// Consiglio's lists one after today (Connecticut time); the page is rebuilt
// daily (app/page.tsx), so a past date never lingers. Never an invented event.
const todayInConnecticut = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const long = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function HomeCraft() {
  const { craft } = home;
  const today = todayInConnecticut();
  const next = classesPage.dates.find((d) => d.date >= today && !d.note);
  const venue = slotImage("home-craft-venue")?.image;
  return (
    <section aria-labelledby="craft-title" className="tone-linen section relative">
      <div className="container-x grid gap-y-14 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
        <div className="md:col-span-7">
          <Eyebrow>{craft.eyebrow}</Eyebrow>
          <Title id="craft-title" lines={craft.lines} className="mt-10" />
          <p className="text-lead mt-10 max-w-[34rem]" data-reveal>{craft.body}</p>

          <dl className="mt-12 border-t border-[rgb(var(--fg)/0.14)]">
            {craft.items.map((r) => (
              <div key={r.term} className="grid gap-2 border-b border-[rgb(var(--fg)/0.14)] py-6 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8 md:grid-cols-1 md:gap-2 lg:grid-cols-[minmax(0,15rem)_1fr] lg:gap-8" data-reveal>
                <dt className="font-display text-[1.3rem] leading-tight">{r.term}</dt>
                <dd className="text-fg-muted">{r.text}</dd>
              </div>
            ))}
          </dl>

          <a href={sources.consiglios.url} rel="noopener" target="_blank" className="group mt-10 flex items-center gap-5 bg-bg-elevated p-4 pr-6 transition-colors hover:bg-[rgb(var(--fg)/0.08)]" data-track="out:class-registration" data-reveal>
            {venue ? (
              <Image src={venue.src} alt={venue.alt} width={venue.width ?? 700} height={venue.height ?? 700} sizes="96px" className="h-20 w-20 shrink-0 object-cover sm:h-24 sm:w-24" />
            ) : null}
            <span className="min-w-0 flex-1">
              <span className="block text-eyebrow">{craft.nextLabel}</span>
              {next ? (
                <>
                  <span className="mt-2 block font-display text-[clamp(1.25rem,2vw,1.6rem)] leading-tight">{long(next.date)}</span>
                  <span className="mt-1 block text-sm text-fg-muted">{craft.nextNote}</span>
                </>
              ) : (
                <span className="mt-2 block text-fg-muted">{craft.noneNext}</span>
              )}
            </span>
            <span aria-hidden className="text-accent transition-transform duration-700 ease-out-expo group-hover:translate-x-1">↗</span>
            <span className="sr-only">(opens Consiglio&apos;s site in a new tab)</span>
          </a>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6" data-reveal>
            <Cta href={craft.primary.href} track="cta:home-classes">{craft.primary.label}</Cta>
            <Cta href={craft.secondary.href} variant="quiet" service={craft.secondary.service} track="cta:home-quote-lesson">{craft.secondary.label}</Cta>
          </div>
        </div>

        <div className="md:col-span-5 md:self-center lg:col-span-4 lg:col-start-9">
          <Shot slot="home-craft" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 90vw" className="mx-auto max-w-[26rem] md:max-w-none" />
        </div>
      </div>
    </section>
  );
}
