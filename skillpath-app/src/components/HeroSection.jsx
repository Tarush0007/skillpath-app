import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="hero-section" style={{ padding: '4rem 2rem', textAlign: 'center', background: '#eef2f3' }}>
      <h1>Accelerate Your Career with SkillPath</h1>
      <p>Discover personalized learning paths, master in-demand skills, and build your dream product development portfolio.</p>
      <Link to="/contact">
        <button style={{ padding: '0.75rem 1.5rem', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Get Started
        </button>
      </Link>
    </section>
  );
};

export default HeroSection;