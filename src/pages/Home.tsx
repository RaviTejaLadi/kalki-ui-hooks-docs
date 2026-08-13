import React from 'react';
import { HeroSection } from './homePage/HeroSection';
import { FeaturesSection } from './homePage/FeaturesSection';
import InstallationSection from './homePage/InstallationSection';
import HooksSection from './homePage/HooksSection';
import Footer from '../components/Layout/Footer/Footer';

const Home: React.FC = () => {
  return (
    <div className="bg-background text-foreground">
      <HeroSection />
      <InstallationSection />
      <FeaturesSection />
      <HooksSection />
      <Footer />
    </div>
  );
};

export default Home;
