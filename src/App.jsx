// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import ScrollToTopButton from './components/common/ScrollToTopButton';

// Single page component that contains all sections
const Portfolio = () => {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="projects">
        <Projects />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  );
};

const MainLayout = () => {
  const { themeClasses } = useTheme();
  const location = useLocation();

  
  const getPageMeta = (pathname) => {
    const baseTitle = "Mohamed Ghazouan | Full-Stack Developer";
    const baseDescription = "Passionate full-stack developer specializing in React, Laravel, and building scalable web applications. View my projects, skills, and professional journey.";

    // Since we're using single page, we can keep the dynamic meta for potential future routes
    switch (pathname) {
      case '/': return { title: baseTitle, description: "Mohamed Ghazouan: Building Tomorrow's Web Today. Full-Stack Developer available for hire." };
      default: return { title: baseTitle, description: baseDescription };
    }
  };

  const meta = getPageMeta(location.pathname);

  return (
    <>
     
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {/* OpenGraph Tags for Social Sharing */}
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        {/* Add og:image when you have one */}
      

      <div className={`${themeClasses.bg} ${themeClasses.text} font-sans relative overflow-x-hidden transition-colors duration-500 min-h-screen flex flex-col`}>
        <Header />
        <main className="relative z-10 flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="*" element={<Portfolio />} /> {/* Redirect all routes to single page */}
          </Routes>
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </>
  );
};

export default function App() {
  return (
   
    <Router>
      <ThemeProvider>
        <MainLayout />
      </ThemeProvider>
    </Router>
    
  );
}