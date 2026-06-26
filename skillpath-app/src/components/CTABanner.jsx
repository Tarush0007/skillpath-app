import React from 'react';
import { Link } from 'react-router-dom';

const CTABanner = () => {
  return (
    <section className="cta-banner" style={{ padding: '3rem 2rem', background: '#007bff', color: '#fff', textAlign: 'center' }}>
      <h2>Ready to Start Your Journey?</h2>
      <p>Join thousands of students mastering modern Web Development and Product Development today.</p>
      <Link to="/contact">
        <button style={{ padding: '0.75rem 1.5rem', background: '#fff', color: '#007bff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', marginTop: '1rem' }}>
          Contact Us Now
        </button>
      </Link>
    </section>
  );
};

export default CTABanner;