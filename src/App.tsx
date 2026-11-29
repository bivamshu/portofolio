
import { Routes, Route } from "react-router-dom";

import Masthead from "./components/layout/Masthead";
import NewsTicker from "./components/layout/NewsTicker";

import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillsSection from "./sections/SkillsSection";
import FeaturedWorksSection from "./sections/FeaturedSection";
import ResearchSection from "./sections/ResearchSection";
import BlogSection from "./sections/BlogSection";
import ResumeSection from "./sections/ResumeSection";
import ContactSection from "./sections/ContactSection";
import Footer from "./components/layout/Footer";

import BlogIndexPage from "./pages/blog/BlogIndexPage";
import BlogLayout from "./components/blog/BlogLayout";
import ArticlePage from "./pages/blog/ArticlePage";

function HomePage() {
  return (
    <>
      <Masthead />
      <NewsTicker />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <FeaturedWorksSection />
        <ResearchSection />
        <BlogSection />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route element={<BlogLayout />}>
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
        </Route>
      </Routes>

    </div>
  );
}

export default App;
