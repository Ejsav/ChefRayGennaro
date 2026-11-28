import Image from "next/image";
import { mediaVideo } from "@/lib/media";
import { HeroFilm } from "@/components/system/HeroFilm";

// The hero film, when the `hero-film` slot has one: a full-bleed loop behind
// the name. Its poster (a frame from the same clip) is the still every device
// sees first and the only thing phones ever load (see HeroFilm). Scrims keep
// the name legible over any frame. Renders nothing while the slot is empty.
export function HeroMedia() {
  const film = mediaVideo("hero-film");
  if (!film) return null;
  const poster = film.poster;

  return (
    <div aria-hidden className="hero-media absolute inset-0 -z-20">
      {poster ? <Image src={poster.src} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: poster.position }} /> : null}
      <HeroFilm webm={film.webm} mp4={film.mp4} poster={poster?.src} position={poster?.position} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,12,9,0.9)_0%,rgba(17,12,9,0.55)_45%,rgba(17,12,9,0.15)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,12,9,0.96)_0%,rgba(17,12,9,0.4)_40%,transparent_70%)]" />
    </div>
  );
}
