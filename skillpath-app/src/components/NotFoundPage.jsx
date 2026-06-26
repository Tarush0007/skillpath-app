import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="not-found-page" style={{ padding: '5rem 2rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '4rem', color: '#dc3545' }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ margin: '1.5rem 0', color: '#666' }}>
        Oops! The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/">
        <button style={{ padding: '0.75rem 1.5rem', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Back to Homepage
        </button>
      </Link>
    </div>
  );
};

export default NotFoundPage;