import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/Home";
import ProjectsPage from "./pages/Projects";
import BlogPage from "./pages/Blog";
import AboutPage from "./pages/About";
import SearchPage from "./pages/Search";
import ProjectDetailPage from "./pages/ProjectDetail";
import PostDetailPage from "./pages/PostDetail";
import TermsPage from "./pages/Terms";
import PrivacyPage from "./pages/Privacy";
import NotFoundPage from "./pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}> 
        <Route index element={<HomePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:id" element={<ProjectDetailPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:id" element={<PostDetailPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
