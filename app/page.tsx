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
import { HomeGoogleReviews } from "@/components/home/HomeGoogleReviews";
import { HomeInquiry } from "@/components/sections/HomeInquiry";
import { HomePageJsonLd } from "@/components/seo/Breadcrumbs";

// Rebuilt daily so the next class date (HomeCraft) never shows a past evening.
export const revalidate = 86400;

// The home page, commercial before biographical (flagship directive of
// 2026-12-10): the hero, the four experiences, the Courant feature as proof,
// the cuisine, the film, the chef's story, selected work, recognition,
// teaching, the CT Food & Fire Project, and the inquiry form itself.
export default function Home() {
  return (
    <>
      <HomePageJsonLd />
      <Hero />
      <ExperiencesPreview />
      <HomeCourant />
      <HomeCuisine />
      <ChefInMotion />
      <HomeStory />
      <HomeWork />
      <HomeRecognition />
      {/* Renders nothing until the Google Business Profile is configured. */}
      <HomeGoogleReviews />
      <HomeCraft />
      <HomeFire />
      <HomeInquiry />
    </>
  );
}
