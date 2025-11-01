import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { BackgroundSceneLazy } from '../components/three/BackgroundSceneLazy';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Services } from '../components/sections/Services';
import { Portfolio } from '../components/sections/Portfolio';
import { Contact } from '../components/sections/Contact';
import { SEO } from '../components/common/SEO';

export const MainPage: React.FC = () => {
  return (
    <div className="App">
      {/* SEO Meta Tags */}
      <SEO />
      
      {/* Three.js Background */}
      <BackgroundSceneLazy />
      
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

