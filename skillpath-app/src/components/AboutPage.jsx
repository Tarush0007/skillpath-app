import React from 'react';

const AboutPage = () => {
  return (
    <div className="about-page" style={{ padding: '3rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>About SkillPath</h1>
      <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
        SkillPath is a state-of-the-art interactive framework designed to bridge the gap between education and modern technical domains.
      </p>
      
      <h3>Our Core Purpose</h3>
      <p>
        Whether focusing on <strong>WDE (Web Development & Engineering)</strong> or executing full-scale <strong>Product Development</strong> initiatives, our platform provides curated roadmaps customized to student paces.
      </p>

      <h3>Key Features</h3>
      <ul>
        <li>Interactive Sandbox Environments</li>
        <li>Controlled state tracking for iterative progression</li>
        <li>Industry-verified certification paths</li>
      </ul>
    </div>
  );
};

export default AboutPage;