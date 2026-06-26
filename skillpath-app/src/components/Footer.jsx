import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ background: '#333', color: '#fff', padding: '2rem', marginTop: 'auto', textAlign: 'center' }}>
      <p>&copy; {new Date().getFullYear()} SkillPath Inc. All rights reserved.</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '1rem' }}>
        <Link to="/" style={{ color: '#fff' }}>Home</Link>
        <Link to="/about" style={{ color: '#fff' }}>About</Link>
        <Link to="/contact" style={{ color: '#fff' }}>Contact</Link>
      </div>
    </footer>
  );
};

export default Footer;