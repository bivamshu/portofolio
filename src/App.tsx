
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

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
import NotFoundPage from "./pages/NotFoundPage";

import ScrollManager from "./components/layout/ScrollManager";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import { usePageTitle } from "./lib/usePageTitle";

// Loaded on demand: these pull in the Tiptap editor or are admin-only.
const ArticlePage = lazy(() => import("./pages/blog/ArticlePage"));
const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage"));
const AdminDashboardPage = lazy(() => import("./pages/admin/AdminDashboardPage"));
const AdminArticlesPage = lazy(() => import("./pages/admin/AdminArticlesPage"));
const ArticleEditorPage = lazy(() => import("./pages/admin/ArticleEditorPage"));

function PageLoading() {
  return (
    <p className="px-6 py-24 text-center font-ui text-xs uppercase tracking-[0.2em] text-black/50">
      Loading...
    </p>
  );
}

function HomePage() {
  usePageTitle();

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
      <AuthProvider>
        <ScrollManager />
        <Suspense fallback={<PageLoading />}>
        <Routes>
          {/* Public homepage */}
          <Route path="/" element={<HomePage />} />

          {/* Public blog */}
          <Route element={<BlogLayout />}>
            <Route path="/blog" element={<BlogIndexPage />} />
            <Route path="/blog/:slug" element={<ArticlePage />} />
          </Route>

          {/* Public admin login */}
          <Route
            path="/admin/login"
            element={<AdminLoginPage />}
          />

          {/* Protected admin routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/admin"
              element={<AdminDashboardPage />}
            />

            <Route
              path="/admin/articles"
              element={<AdminArticlesPage />}
            />

            <Route
              path="/admin/articles/new"
              element={<ArticleEditorPage />}
            />

            <Route
              path="/admin/articles/:id/edit"
              element={<ArticleEditorPage />}
            />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </AuthProvider>
    </div>
  );
}

export default App;
