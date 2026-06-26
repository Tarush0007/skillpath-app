import React from 'react';
import HeroSection from './HeroSection';
import FeatureCard from './FeatureCard';
import TestimonialSection from './TestimonialSection';
import CTABanner from './CTABanner';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <HeroSection />
      
      <section style={{ padding: '3rem 2rem', textAlign: 'center' }}>
        <h2>Core Specializations</h2>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <FeatureCard 
            icon="🌐" 
            title="Web Development & Engineering" 
            description="Master full-stack frameworks, adaptive UI principles, and responsive web systems layout." 
          />
          <FeatureCard 
            icon="🚀" 
            title="Product Development" 
            description="Take control of product lifecycles, UX strategies, and go-to-market deployments efficiently." 
          />
        </div>
      </section>

      <TestimonialSection />
      <CTABanner />
    </div>
  );
};

export default LandingPage;