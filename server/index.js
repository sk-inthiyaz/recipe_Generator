const express = require('express');
const cors = require('cors');
const axios = require('axios');
const passport = require('passport');
const session = require('express-session');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));
app.use(passport.initialize());
app.use(passport.session());

// Passport serialization
passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

// Google OAuth Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: 'http://localhost:5000/auth/google/callback'
  },
  (accessToken, refreshToken, profile, done) => {
    // Here you would typically save the user to your database
    const user = {
      id: profile.id,
      displayName: profile.displayName,
      email: profile.emails[0].value,
      photo: profile.photos[0].value
    };
    return done(null, user);
  }
));

// OAuth Routes
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: 'http://localhost:3000/error' }),
  (req, res) => {
    // Successful authentication
    const userName = req.user.displayName;
    res.redirect(`http://localhost:3000/home?username=${encodeURIComponent(userName)}`);
  }
);

// Check authentication status
app.get('/auth/status', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      authenticated: true,
      user: req.user
    });
  } else {
    res.json({
      authenticated: false
    });
  }
});

// Logout route
app.post('/auth/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.json({ success: true });
  });
});

// Recipe Generation API Route using Hugging Face
app.post('/api/generate-recipe', async (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients) {
    return res.status(400).json({ error: 'Missing ingredients' });
  }

  try {
    // Call Hugging Face API to generate recipe
    const prompt = `Create a detailed recipe using these ingredients: ${ingredients}. Include recipe name, ingredients list with measurements, and step-by-step cooking instructions.`;
    
    const response = await axios.post(
      'https://api-inference.huggingface.co/models/gpt2',
      {
        inputs: prompt,
        parameters: {
          max_length: 500,
          temperature: 0.7,
          top_p: 0.9,
          do_sample: true,
          return_full_text: false
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.HUGGING_FACE_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    let recipe = '';
    if (response.data && response.data[0] && response.data[0].generated_text) {
      recipe = response.data[0].generated_text;
    } else {
      recipe = `Recipe for ${ingredients}:\n\nIngredients:\n- ${ingredients.split(',').join('\n- ')}\n\nInstructions:\n1. Prepare all ingredients\n2. Cook according to your preference\n3. Season to taste\n4. Serve and enjoy!`;
    }

    res.json({ recipe });
  } catch (error) {
    console.error('Recipe Generation Error:', error.response?.data || error.message);
    
    // Fallback recipe if API fails
    const fallbackRecipe = `Recipe using ${ingredients}:\n\nIngredients:\n${ingredients.split(',').map(i => `- ${i.trim()}`).join('\n')}\n\nInstructions:\n1. Prepare and wash all ingredients\n2. Chop vegetables and prepare proteins\n3. Heat oil in a pan over medium heat\n4. Cook ingredients according to type and preference\n5. Season with salt, pepper, and herbs\n6. Serve hot and enjoy your meal!\n\nNote: This is a basic template. Adjust cooking times and methods based on your ingredients.`;
    
    res.json({ recipe: fallbackRecipe });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
