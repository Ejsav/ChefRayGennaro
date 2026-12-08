import Link from "next/link";
import { homeWorld } from "@/content/research";

// Home › More of Ray's world: heritage, classes, press and community, each a
// door to its page. Text only, so the home page repeats no photograph.
export function HomeWorld() {
  return (
    <section aria-labelledby="world-title" className="section tone-linen">
      <div className="container-x">
        <p className="text-eyebrow" data-reveal>{homeWorld.eyebrow}</p>
        <h2 id="world-title" className="text-h1 mt-6 max-w-[16ch] [text-wrap:balance]" data-reveal>{homeWorld.heading}</h2>
        <ul className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {homeWorld.items.map((i, n) => (
            <li key={i.href} className={`border-b border-line sm:[&:nth-child(odd)]:border-r lg:border-r ${n === homeWorld.items.length - 1 ? "lg:border-r-0" : ""}`} data-reveal>
              <Link href={i.href} className="group block h-full p-6 md:p-8">
                <p className="text-eyebrow text-fg-muted">{i.kicker}</p>
                <h3 className="mt-5 font-display text-[1.55rem] leading-tight">
                  <span className="link-underline pb-0.5">{i.title}</span>
                </h3>
                <p className="mt-4 text-fg-muted">{i.body}</p>
                <span aria-hidden className="mt-6 inline-block text-accent transition-transform duration-700 ease-out-expo group-hover:translate-x-1.5">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
