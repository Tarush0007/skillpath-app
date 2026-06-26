import React, { useState } from 'react';

const ContactPage = () => {
 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('All fields are required. Please check your inputs.');
      return;
    }
    setSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page" style={{ padding: '3rem 2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Contact Us</h1>
      <p>Have questions about WDE or Product Dev projects? Send us a message.</p>

      {error && <div style={{ color: 'red', marginBottom: '1rem', fontWeight: 'bold' }}>{error}</div>}
      {success && <div style={{ color: 'green', marginBottom: '1rem', fontWeight: 'bold' }}>🎉 Message sent successfully! We'll get back to you shortly.</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Subject</label>
          <input type="text" name="subject" value={formData.subject} onChange={handleChange} style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Message</label>
          <textarea name="message" value={formData.message} onChange={handleChange} rows="5" style={{ width: '100%', padding: '0.5rem' }}></textarea>
        </div>

        <button type="submit" style={{ padding: '0.75rem', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
          Submit Message
        </button>
      </form>
    </div>
  );
};

export default ContactPage;