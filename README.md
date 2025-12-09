# Recipe Generator Workshop

A full-stack web application that generates recipes using Hugging Face API with Google OAuth authentication.

## Project Structure

```
Recipe_Generator/
├── server/
│   ├── index.js          # Express server with OAuth & API routes
│   ├── package.json      # Server dependencies
│   └── .env             # Environment variables
└── client/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Login.js         # Challenge 1 - Login page
    │   │   ├── Error.js         # Challenge 1 - Error page
    │   │   ├── Home.js          # Challenge 2 - Main page
    │   │   ├── RecipeInput.js   # Challenge 2 - Input component
    │   │   └── RecipeDisplay.js # Challenge 2 - Display component
    │   ├── App.js          # Router setup
    │   ├── App.css         # Styling
    │   └── index.js
    └── package.json        # Client dependencies
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google OAuth App credentials
- Hugging Face API token

## Setup Instructions

### 1. Google OAuth App Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client ID"
5. Configure the OAuth consent screen if prompted
6. Application type: Web application
7. Add authorized redirect URI: `http://localhost:5000/auth/google/callback`
8. Click "Create"
9. Note down your Client ID and Client Secret

### 2. Hugging Face API Token

1. Go to [Hugging Face](https://huggingface.co/)
2. Sign up or log in
3. Navigate to Settings > Access Tokens
4. Create a new token (read access is sufficient)
5. Copy and save the token securely

### 3. Server Setup

```bash
cd server
npm install
```

Update the `.env` file with your credentials:
```
PORT=5000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
HUGGING_FACE_TOKEN=your_hugging_face_token
SESSION_SECRET=your_random_secret_key_here
```

Start the server:
```bash
npm start
```

The server will run on http://localhost:5000

### 4. Client Setup

```bash
cd client
npm install
```

Start the client:
```bash
npm start
```

The client will run on http://localhost:3000

## Features Implemented

### Challenge 1: Authentication
- ✅ Login page with Google OAuth
- ✅ Error page for authentication failures
- ✅ OAuth flow with Google

### Challenge 2: Recipe Generation
- ✅ Home page with user info and logout
- ✅ Recipe input component for entering ingredients
- ✅ Recipe display component showing generated recipes
- ✅ Integration with Hugging Face API

### Challenge 3: Advanced Features
- ✅ Complete routing with React Router
- ✅ Responsive design
- ✅ Loading states
- ✅ Error handling
- ✅ Beautiful UI with gradient backgrounds

## How to Use

1. Click "Sign in with Google" on the login page
2. Authorize the application
3. Enter ingredients in the text area (e.g., "chicken, rice, tomatoes, onions")
4. Click "Generate Recipe"
5. Wait for the AI to create your recipe
6. View your custom recipe with ingredients and instructions

## Technologies Used

### Backend
- Express.js
- Passport.js (Google OAuth)
- Express Session
- Axios
- CORS
- dotenv

### Frontend
- React
- React Router
- Axios
- CSS3

### APIs
- Google OAuth 2.0 API
- Hugging Face Inference API (GPT-2)

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use, you can change them:
- Server: Update `PORT` in `.env`
- Client: Set `PORT=3001` before running `npm start`

### OAuth Errors
- Verify your Google OAuth credentials in `.env`
- Make sure callback URL matches exactly: `http://localhost:5000/auth/google/callback`
- Check that both server and client are running
- Ensure your OAuth consent screen is configured

### Recipe Generation Fails
- Verify your Hugging Face API token is correct
- Check that you have a valid Hugging Face account
- The app includes fallback recipes if the API fails
- Note: Hugging Face free tier may have rate limits

## License

MIT License
