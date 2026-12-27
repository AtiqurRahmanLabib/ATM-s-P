import HeroSection from "@/components/sections/home/HeroSection";
import AboutPreviewSection from "@/components/sections/home/AboutPreviewSection";
import SkillsOverviewSection from "@/components/sections/home/SkillsOverviewSection";
import FeaturedProjectsSection from "@/components/sections/home/FeaturedProjectsSection";
import ExperiencePreviewSection from "@/components/sections/home/ExperiencePreviewSection";
import EducationSection from "@/components/sections/home/EducationSection";
import ServicesPreviewSection from "@/components/sections/home/ServicesPreviewSection";
import ContactCtaSection from "@/components/sections/home/ContactCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreviewSection />
      <SkillsOverviewSection />
      <FeaturedProjectsSection />
      <ExperiencePreviewSection />
      <EducationSection />
      <ServicesPreviewSection />
      <ContactCtaSection />
    </>
  );
}
