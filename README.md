# 💪 FitForge – Fitness Website

A responsive fitness web application built with **React.js**, using **ExerciseDB API** and **YouTube Data API** to deliver exercise search, tutorials, and workout planning.

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6 |
| APIs | ExerciseDB (RapidAPI), YouTube Data API v3 |
| Styling | Pure CSS with CSS Variables |
| Performance | Lazy Loading, Media Optimization |

## 🔑 API Keys Setup

Create a `.env` file in the project root:

```env
REACT_APP_RAPIDAPI_KEY=your_rapidapi_key_here
REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key_here
```

### Getting API Keys

**ExerciseDB (RapidAPI):**
1. Go to https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb
2. Subscribe to the free plan
3. Copy your RapidAPI key

**YouTube Data API v3:**
1. Go to https://console.cloud.google.com
2. Create a project → Enable "YouTube Data API v3"
3. Create API credentials → Copy the key

## 🚀 Setup & Run

```bash
npm install
npm start
```

App runs at: `http://localhost:3000`

## ✨ Features

- 🔍 Search exercises by name, body part, or equipment
- 🏋️ Filter by muscle group: chest, back, shoulders, arms, legs, core
- 🎥 Integrated YouTube tutorial videos per exercise
- 📱 Fully responsive design
- ⚡ Lazy loading for performance
- ❤️ Save favourite exercises (localStorage)
- 📊 Exercise detail pages with full instructions

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Top navigation
│   ├── HeroSection.js     # Landing hero
│   ├── SearchBar.js       # Exercise search
│   ├── BodyPartList.js    # Body part filter chips
│   ├── ExerciseCard.js    # Exercise grid card
│   ├── ExerciseList.js    # Paginated exercise grid
│   ├── ExerciseDetail.js  # Full exercise page
│   └── YoutubeVideos.js   # Related tutorial videos
├── pages/
│   ├── Home.js            # Main landing + search
│   └── ExercisePage.js    # Exercise detail route
├── services/
│   └── api.js             # ExerciseDB + YouTube API calls
├── hooks/
│   └── useFavourites.js   # Favourites hook
└── utils/
    └── helpers.js         # Utilities
```
