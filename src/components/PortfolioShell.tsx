"use client";

import { useState } from "react";
import type { PortfolioProject } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PortfolioSection } from "./PortfolioSection";
import { ServicesSection } from "./ServicesSection";
import { AboutSection } from "./AboutSection";
import { ProcessSection } from "./ProcessSection";
import { WhyWorkWithMeSection } from "./WhyWorkWithMeSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { VideoPreviewModal } from "./VideoPreviewModal";

export function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );
  const [projectValue, setProjectValue] = useState("");

  const handleBookSimilar = (project: PortfolioProject) => {
    setProjectValue(`${project.category} — ${project.title}`);
    setSelectedProject(null);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main id="top" className="flex-1">
        <HeroSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <ServicesSection />
        <AboutSection />
        <ProcessSection />
        <WhyWorkWithMeSection />
        <ContactSection
          projectValue={projectValue}
          onProjectChange={setProjectValue}
        />
      </main>

      <Footer />

      <VideoPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={handleBookSimilar}
      />
    </div>
  );
}
