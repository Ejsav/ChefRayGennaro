import { Hero } from "@/components/sections/Hero";
import { HomeCourant } from "@/components/home/HomeCourant";
import { ExperiencesPreview } from "@/components/sections/ExperiencesPreview";
import { HomeCuisine } from "@/components/home/HomeCuisine";
import { ChefInMotion } from "@/components/sections/ChefInMotion";
import { HomeStory } from "@/components/home/HomeStory";
import { HomeFire } from "@/components/home/HomeFire";
import { HomeCraft } from "@/components/home/HomeCraft";
import { HomeRecognition } from "@/components/home/HomeRecognition";
import { HomeWork } from "@/components/home/HomeWork";
import { InquiryClose } from "@/components/sections/InquiryClose";
import { home } from "@/content/home";

// Rebuilt daily so the next class date (HomeCraft) never shows a past evening.
export const revalidate = 86400;

// The home page (homepage directive of 2026-12-08): the hero, the Courant
// feature, the ways to book, the cuisine, the film, the chef's story, the
// CT Food & Fire Project, teaching, recognition, selected work, the close.
export default function Home() {
  return (
    <>
      <Hero />
      <HomeCourant />
      <ExperiencesPreview />
      <HomeCuisine />
      <ChefInMotion />
      <HomeStory />
      <HomeFire />
      <HomeCraft />
      <HomeRecognition />
      <HomeWork />
      <InquiryClose close={home.finale} track="cta:home-finale" />
    </>
  );
}
