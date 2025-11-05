import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { ProjectsSection } from "@/components/sections/projects";
import { SkillsSection } from "@/components/sections/skills";
import { ProcessSection } from "@/components/sections/process";
import { ExperienceSection } from "@/components/sections/experience";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { ContactSection } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <main className="relative">
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-gradient-to-b from-orange-500/10 via-slate-900/0 to-transparent blur-3xl" />
      <div className="px-4 sm:px-6 lg:px-8">
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <SkillsSection />
        <ProcessSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
