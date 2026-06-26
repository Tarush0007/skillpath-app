import React from 'react';

const TestimonialSection = () => {
  const testimonials = [
    { id: 1, name: "Alex Johnson", role: "Product Developer", text: "SkillPath completely transformed how I learn. The project-based approach helped me land my dream job!" },
    { id: 2, name: "Sarah Lee", role: "WDE Specialist", text: "The structured curricula and real-world milestones kept me motivated every single day." }
  ];

  return (
    <section className="testimonial-section" style={{ padding: '3rem 2rem', background: '#f9f9f9', textAlign: 'center' }}>
      <h2>What Our Learners Say</h2>
      <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
        {testimonials.map(t => (
          <div key={t.id} style={{ maxWidth: '400px', background: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            <p style={{ fontStyle: 'italic' }}>"{t.text}"</p>
            <h4>- {t.name}, <span style={{ fontWeight: 'normal', color: '#666' }}>{t.role}</span></h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;