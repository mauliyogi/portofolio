import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Landing from "./Landing";
import Portfolio from "./Portfolio";
import Projects from "./Projects";
import Blog from "./Blog";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="projects" element={<Projects />} />
          <Route path="blog" element={<Blog />} />
          <Route path="about" element={<Portfolio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
