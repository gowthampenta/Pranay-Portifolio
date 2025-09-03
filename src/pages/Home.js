import React from "react";
import HeroSection from "../components/HeroSection";
import Companies from "../components/Companies";
import StatsSection from "../components/StatsSection";
import JourneySection from "../components/JourneySection";
import ExperienceSection from "../components/ExperienceSection";
import BrandsSection from "../components/BrandsSection";
import ExpertiseSection from "../components/ExpertiseSection";
import SkillsSection from "../components/SkillsSection";
import AboutSection from "../components/AboutSection";
import TestimonialsSection from "../components/TestimonialsSection";

function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <JourneySection />
      <Companies />
      <ExperienceSection />
      <BrandsSection />
      <ExpertiseSection />
      <SkillsSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}

export default Home;
