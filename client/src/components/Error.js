import React from 'react';
import { useNavigate } from 'react-router-dom';

function Error() {
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate('/');
  };

  return (
    <div className="error-container">
      <div className="error-card">
        <h1>❌ Authentication Error</h1>
        <p>Oops! Something went wrong during authentication.</p>
        <p>Please try logging in again.</p>
        <button className="retry-button" onClick={handleRetry}>
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default Error;
