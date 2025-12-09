import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import RecipeInput from './RecipeInput';
import RecipeDisplay from './RecipeDisplay';

function Home() {
  const [username, setUsername] = useState('');
  const [recipe, setRecipe] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Get username from URL params
    const params = new URLSearchParams(location.search);
    const usernameParam = params.get('username');

    if (!usernameParam) {
      // If no username, redirect to login
      navigate('/');
      return;
    }

    setUsername(usernameParam);
  }, [location, navigate]);

  const handleLogout = () => {
    setUsername('');
    setRecipe('');
    navigate('/');
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>🍳 Recipe Generator</h1>
        <div className="user-info">
          <span>Welcome, {username}!</span>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      
      <RecipeInput 
        setRecipe={setRecipe} 
        loading={loading} 
        setLoading={setLoading} 
      />
      
      <RecipeDisplay recipe={recipe} loading={loading} />
    </div>
  );
}

export default Home;
