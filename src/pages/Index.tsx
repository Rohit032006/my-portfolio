import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import AIChatBot from "@/components/AIChatBot";
import CursorTrail from "@/components/CursorTrail";

import StatsSection from "@/components/StatsSection";
import BackToTop from "@/components/BackToTop";
import CodingBackground from "@/components/CodingBackground";
import Preloader from "@/components/Preloader";
import CyberBackground from "@/components/CyberBackground";


const Index = () => (
  <div className="min-h-screen bg-background relative overflow-x-hidden cursor-none selection:bg-primary/30 selection:text-white">
    <Preloader />
    <CyberBackground />
    <CursorTrail />
    <CodingBackground />

    <Navbar />
    <HeroSection />
    <StatsSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <ExperienceSection />
    <ContactSection />
    <Footer />
    <FloatingActions />
    <AIChatBot />
    <BackToTop />
  </div>
);

export default Index;
