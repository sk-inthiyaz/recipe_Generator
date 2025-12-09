import React, { useState } from 'react';
import axios from 'axios';

function RecipeInput({ setRecipe, loading, setLoading }) {
  const [ingredients, setIngredients] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!ingredients.trim()) {
      setError('Please enter some ingredients');
      return;
    }

    setError('');
    setLoading(true);
    setRecipe('');

    try {
      const response = await axios.post('http://localhost:5000/api/generate-recipe', {
        ingredients: ingredients.trim(),
      });

      setRecipe(response.data.recipe);
      setIngredients('');
    } catch (err) {
      console.error('Error generating recipe:', err);
      setError('Failed to generate recipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recipe-input-container">
      <h2>Enter Your Ingredients</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          className="ingredients-input"
          placeholder="Enter ingredients (e.g., chicken, rice, tomatoes, onions...)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          rows="4"
          disabled={loading}
        />
        {error && <p className="error-message">{error}</p>}
        <button 
          type="submit" 
          className="generate-button" 
          disabled={loading}
        >
          {loading ? 'Generating Recipe...' : 'Generate Recipe'}
        </button>
      </form>
    </div>
  );
}

export default RecipeInput;
