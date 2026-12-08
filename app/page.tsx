import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { ChefInMotion } from "@/components/sections/ChefInMotion";
import { ExperiencesPreview } from "@/components/sections/ExperiencesPreview";
import { TheFood } from "@/components/sections/TheFood";
import { ChefIntro } from "@/components/sections/ChefIntro";
import { Method } from "@/components/sections/Method";
import { HomeWorld } from "@/components/sections/HomeWorld";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { home } from "@/content/home";

// The home page in the copy deck's fixed order: hero, premise, chef in
// motion, experiences, food, story, the wider world (heritage, classes,
// press, community), process, finale.
export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <ChefInMotion />
      <ExperiencesPreview index="III" />
      <TheFood />
      <ChefIntro index="V" />
      <HomeWorld />
      <Method />
      <InquiryClose close={home.finale} track="cta:home-finale" />
    </>
  );
}
