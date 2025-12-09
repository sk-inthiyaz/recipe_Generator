import React from 'react';

function RecipeDisplay({ recipe, loading }) {
  if (loading) {
    return (
      <div className="recipe-display-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Cooking up something delicious...</p>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="recipe-display-container">
        <div className="recipe-placeholder">
          <p>🥘 Your recipe will appear here once generated!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recipe-display-container">
      <div className="recipe-card">
        <h2>Your Recipe</h2>
        <div className="recipe-content">
          {recipe.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RecipeDisplay;
