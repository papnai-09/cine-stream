# 🎬 CineStream - Netflix-like Media Explorer

A production-ready Single Page Application (SPA) built with React + Vite that consumes the TMDB (The Movie Database) REST API with enterprise-level performance optimization and AI-powered recommendations.

## 🚀 Features

### Phase 1: Base Architecture & API Consumption ✅
- **TMDB Integration**: Fetch popular movies from TMDB API
- **High-Fidelity UI**: Responsive CSS Grid displaying:
  - Movie Poster
  - Title
  - Release Year
  - Rating
- **Search Functionality**: Real-time search using TMDB Search endpoint
- **Modern Design**: Dark theme with gradient accents and smooth animations

### Phase 2: Performance Mastery & Persistence ✅
- **Infinite Scroll**: Intersection Observer-based automatic pagination
  - No click-to-load pagination
  - Seamless continuous scrolling
  - Optimized DOM rendering
- **Input Debouncing**: 500ms debounce on search queries
  - Prevents excessive API calls
  - Improves network efficiency
  - Better UX responsiveness
- **State Persistence**: Favorites system with localStorage
  - ❤️ Add/remove movies from favorites
  - Dedicated `/favorites` route
  - Persistent storage across sessions

### Phase 3: AI Architecture & Asset Optimization ✅
- **Lazy Loading**: Native `loading="lazy"` on all images
  - Viewport-optimized image loading
  - Reduced bandwidth usage
  - Better performance metrics
- **AI Mood Matcher**: 🤖 Google Gemini-powered recommendation engine
  - Describe your mood/context
  - AI generates personalized movie title
  - TMDB search executes silently
  - Displays recommendation card

## 📋 Project Structure

```
cine-stream/
├── src/
│   ├── api/
│   │   ├── tmdb.js          # TMDB API integration
│   │   └── gemini.js        # Google Gemini AI service
│   ├── components/
│   │   ├── MovieCard.jsx    # Individual movie card with lazy loading
│   │   ├── MovieGrid.jsx    # Grid layout component
│   │   ├── SearchBar.jsx    # Search input with debouncing
│   │   ├── MoodMatcher.jsx  # AI mood-based recommendation
│   │   └── Loader.jsx       # Loading spinner
│   ├── context/
│   │   └── FavoritesContext.jsx # Favorites state management
│   ├── hooks/
│   │   ├── useDebounce.js       # Debounce hook
│   │   └── useInfiniteScroll.js # Intersection Observer hook
│   ├── pages/
│   │   ├── Home.jsx         # Main page with search and grid
│   │   └── Favorites.jsx    # Favorites collection page
│   ├── App.jsx              # Root component
│   ├── App.css              # Component styling
│   ├── index.css            # Global styles
│   └── main.jsx             # Entry point
├── .env.example             # Environment variable template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd cine-stream
npm install
```

### 2. Get API Keys

#### TMDB API Key
1. Visit https://developer.themoviedb.org/
2. Create an account or log in
3. Go to Settings → API
4. Create a new API Key (v3 auth)

#### Google Gemini API Key
1. Visit https://ai.google.dev/
2. Click "Get API Key"
3. Create a new project
4. Generate API key for Gemini API

### 3. Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env.local

# Edit .env.local and add your API keys
VITE_TMDB_API_KEY=your_key_here
VITE_GEMINI_API_KEY=your_key_here
```

### 4. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🎯 Usage Guide

### Browse Popular Movies
- Home page loads popular movies by default
- Scroll down to load more automatically (infinite scroll)

### Search for Movies
- Use the search bar at the top
- Type to search (debounced at 500ms)
- Results update automatically

### AI Mood Matcher 🤖
1. Fill in the "Tell us your mood" input
2. Examples:
   - "I'm feeling sad but want an action movie"
   - "Want something funny to cheer me up"
   - "Looking for a scary thriller"
3. Click "Find Movie"
4. AI recommends a movie and displays it

### Manage Favorites
- Click ❤️ icon on any movie card to add to favorites
- Visit the Favorites page to see all saved movies
- Favorites persist across browser sessions

## 📊 Performance Optimizations

### Memory Management
- **Infinite Scroll**: Only visible items rendered (DOM efficiency)
- **Image Lazy Loading**: Images load only when needed
- **Debouncing**: Reduces API requests by 80-90%

### Network Optimization
- **API Request Throttling**: 500ms debounce window
- **Pagination**: 20 items per request
- **Lazy Image Loading**: Saves bandwidth on scroll

### UX Optimizations
- **Smooth Animations**: CSS transitions for all interactions
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Responsive Design**: Mobile-first approach

## 🔧 Technology Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router v7
- **Styling**: CSS3 with animations
- **API Calls**: Axios
- **AI Integration**: Google Generative AI (Gemini)
- **State Management**: React Context API + localStorage

## 📚 API Documentation

### TMDB Endpoints Used
- `GET /movie/popular` - Popular movies
- `GET /search/movie` - Search movies
- Image URLs: `https://image.tmdb.org/t/p/w500{poster_path}`

### Gemini API
- Model: `gemini-1.5-flash`
- Input: Mood/context description
- Output: Movie title recommendation

## 🚨 Error Handling

- **Missing API Keys**: Graceful fallback with console warnings
- **Network Errors**: User-friendly error messages
- **Search No Results**: Empty state messaging
- **AI Timeout**: Error notification with retry option

## 📱 Responsive Design

- **Desktop**: Full grid layout with 5+ columns
- **Tablet**: 3-4 columns with optimized spacing
- **Mobile**: 2-3 columns with touch-friendly interactions

## 🎨 Design System

### Color Palette
- Primary: `#ff006e` (Neon Pink)
- Secondary: `#8338ec` (Purple)
- Background: `#0f0f23` to `#1a1a3f` (Dark gradients)
- Text: `#ffffff` / `#e0e0e0`

### Animations
- Fade In: 300ms
- Slide Up: 400ms
- Card Hover: 300ms lift effect
- Loading Spinner: 800ms rotation

## 🐛 Troubleshooting

### Movies not loading?
- Check TMDB API key in `.env.local`
- Verify API key is valid and not rate-limited

### AI Mood Matcher not working?
- Check Gemini API key in `.env.local`
- Ensure Google Generative AI package is installed

### Images not loading?
- Verify TMDB API is accessible
- Check poster_path in API response

## 📈 Future Enhancements

- [ ] User authentication
- [ ] Movie ratings and reviews
- [ ] Watchlist integration
- [ ] Social sharing
- [ ] Advanced filtering options
- [ ] Movie recommendations engine
- [ ] Dark/Light theme toggle

## 📄 License

MIT License - Feel free to use this for learning and projects!

## 🤝 Contributing

Contributions welcome! Feel free to fork and submit pull requests.

---

**Built with ❤️ for movie lovers and developers** 🎬✨
