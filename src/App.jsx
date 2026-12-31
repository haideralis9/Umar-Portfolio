import data from "./data/portfolioData.js";
import AnnouncementBar from "./components/AnnouncementBar.jsx";
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import CompanyLogoStrip from "./components/CompanyLogoStrip.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import EducationSection from "./components/EducationSection.jsx";
import PortfolioGallery from "./components/PortfolioGallery.jsx";
import CertificationsSection from "./components/CertificationsSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import PreviewNotes from "./components/PreviewNotes.jsx";

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <AnnouncementBar />
      <Navbar />
      <main id="main">
        <HeroSection />
        <CompanyLogoStrip />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <ServicesSection />
        <PortfolioGallery />
        <CertificationsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
      {data.previewMode && <PreviewNotes />}
    </>
  );
}
