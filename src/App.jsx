import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, User, Lock, Film, X, Loader2, AlertTriangle, LogIn } from 'lucide-react';

// --- Configuration ---
// !! PASTE YOUR API KEY HERE !!
const API_KEY = 'AIzaSyCddYcygaYOePnIpo6yb4ll2DZPFxtbuy4';
const YOUTUBE_API_URL = 'https://www.googleapis.com/youtube/v3/search';

// --- Main App Component ---
export default function App() {
  // 'page' controls what the user sees: 'login', 'signup', or 'search'
  const [page, setPage] = useState('login');
  // 'user' stores the username after "login"
  const [user, setUser] = useState(null);

  // This function simulates a successful login
  const handleLogin = (username) => {
    setUser(username);
    setPage('search');
  };

  const handleLogout = () => {
    setUser(null);
    setPage('login');
  }

  // This simple "router" shows the correct page based on the current state.
  return (
    <div className="flex flex-col h-screen w-screen bg-gray-900 text-white font-sans">
      <AppHeader user={user} onLogout={handleLogout} />
      <main className="flex-grow overflow-hidden">
        {page === 'login' && <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setPage('signup')} />}
        {page === 'signup' && <SignupPage onSignup={handleLogin} onSwitchToLogin={() => setPage('login')} />}
        {page === 'search' && <SearchPage />}
      </main>
    </div>
  );
}

// --- App Header ---
function AppHeader({ user, onLogout }) {
  return (
    <header className="flex-shrink-0 bg-gray-950 shadow-lg z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Film className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold tracking-tight text-white">
              LEARNOGRAM
            </span>
          </div>

          {/* User Info / Logout */}
          {user && (
            <div className="flex items-center space-x-3">
              <span className="text-gray-300 hidden sm:inline">Welcome, {user}</span>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium bg-gray-800 text-gray-300 hover:bg-red-700 hover:text-white transition-colors"
              >
                <span>Logout</span>
                <LogIn className="h-4 w-4 transform rotate-180" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// --- Login Page ---
function LoginPage({ onLogin, onSwitchToSignup }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      // In a real app, you'd send this to a server.
      // Here, we just simulate a successful login.
      onLogin(username);
    }
  };

  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          Welcome Back
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <InputGroup
            icon={<User className="h-5 w-5 text-gray-400" />}
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id="login-username"
          />
          <InputGroup
            icon={<Lock className="h-5 w-5 text-gray-400" />}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="login-password"
          />
          <button
            type="submit"
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Login
          </button>
        </form>
        <p className="text-center text-gray-400 mt-8">
          Don't have an account?{' '}
          <button
            onClick={onSwitchToSignup}
            className="font-medium text-blue-400 hover:text-blue-300"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}

// --- Signup Page ---
function SignupPage({ onSignup, onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupError, setSignupError] = useState(null); // <-- For password match error

  const handleSubmit = (e) => {
    e.preventDefault();
    setSignupError(null); // <-- Reset error on new submit

    if (username && password && password === confirmPassword) {
      // In a real app, you'd create the user.
      // Here, we just simulate a successful signup.
      onSignup(username);
    } else if (password !== confirmPassword) {
      setSignupError("Passwords do not match."); // <-- Set the error message
    }
  };

  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          Create Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <InputGroup
            icon={<User className="h-5 w-5 text-gray-400" />}
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id="signup-username"
          />
          <InputGroup
            icon={<Lock className="h-5 w-5 text-gray-400" />}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="signup-password"
          />
          <InputGroup
            icon={<Lock className="h-5 w-5 text-gray-400" />}
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            id="signup-confirm-password"
          />

          {/* --- This is the CORRECT location for the error message --- */}
          {signupError && (
            <div className="text-center text-red-400 bg-red-900/20 p-3 rounded-lg text-sm">
              <p>{signupError}</p>
            </div>
          )}
          {/* --- End of error message block --- */}

          <button
            type="submit"
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Sign Up
          </button>
        </form>
        <p className="text-center text-gray-400 mt-8">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="font-medium text-blue-400 hover:text-blue-300"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

// --- Reusable Form Input ---
function InputGroup({ icon, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">{props.placeholder}</label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        <input
          {...props}
          id={id}
          className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>
    </div>
  );
}


// --- Search Page ---
function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // This handles the search form submission
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setResults([]);
    setError(null);
    setSelectedIndex(0); // Reset to the first reel

    try {
      // This is our filter! We add "short video" and "tutorial" to focus
      // the search results on learning content.
      const searchQuery = `${query} short video tutorial educational`;

      const response = await axios.get(YOUTUBE_API_URL, {
        params: {
          part: 'snippet',
          q: searchQuery,
          key: API_KEY,
          type: 'video',
          maxResults: 20,
          safeSearch: 'strict', // This is the content filter!
          videoDuration: 'short', // Prefers videos under 4 minutes
        },
      });

      // Filter out results without thumbnails (often not real videos)
      const validResults = response.data.items.filter(
        (item) => item.snippet.thumbnails?.high?.url
      );
      setResults(validResults);

    } catch (err) {
      console.error(err);
      if (err.response?.data?.error?.message) {
        setError(err.response.data.error.message);
      } else if (API_KEY === 'PASTE_YOUR_YOUTUBE_API_KEY_HERE') {
        setError('API Key Error: Please paste your YouTube API key into App.jsx (line 7).');
      }
      else {
        setError('An unknown error occurred. Check the console.');
      }
    }
    setLoading(false);
  };

  // Navigate between reels
  const showNextReel = () => {
    setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
  };
  const showPrevReel = () => {
    setSelectedIndex((prev) => Math.max(prev - 1, 0));
  };

  // Handle key presses for navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        showNextReel();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        showPrevReel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [results, selectedIndex]);


  return (
    <div className="h-full flex flex-col items-center p-4 sm:p-6 lg:p-8">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="w-full max-w-2xl mb-6">
        <div className="relative">
          <InputGroup
            icon={<Search className="h-5 w-5 text-gray-400" />}
            type="search"
            placeholder="Search for any topic... (e.g., 'Python bubble sort', 'How mitochondria work')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            id="search-query"
          />

          {/* This is the search button, in the correct location */}
          <button
            type="submit"
            disabled={loading}
            className="absolute inset-y-0 right-0 flex items-center justify-center px-4 m-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Search'}
          </button>
        </div>
      </form>

      {/* Results / Loading / Error Area */}
      <div className="flex-grow w-full max-w-sm flex items-center justify-center overflow-hidden">
        {loading && <Loader2 className="h-12 w-12 animate-spin text-blue-400" />}
        
        {error && <ErrorMessage message={error} />}

        {!loading && !error && results.length === 0 && (
          <div className="text-center text-gray-400">
            <Film className="h-16 w-16 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Start Your Learning Journey</h3>
            <p className="mt-1">Search for a topic to see educational shorts.</p>
          </div>
        )}

        {/* The Reels Container */}
        {results.length > 0 && (
          <div className="relative w-full h-full max-h-[720px] bg-gray-950 rounded-2xl shadow-2xl overflow-hidden aspect-[9/16]">
            {/* This transform moves the "stack" of reels up or down */}
            <div
              className="w-full h-full transition-transform duration-500 ease-in-out"
              style={{ transform: `translateY(-${selectedIndex * 100}%)` }}
            >
              {results.map((video) => (
                <VideoReel key={video.id.videoId} video={video} />
              ))}
            </div>

            {/* Navigation Buttons */}
            {selectedIndex > 0 && (
              <ReelNavButton direction="up" onClick={showPrevReel} />
            )}
            {selectedIndex < results.length - 1 && (
              <ReelNavButton direction="down" onClick={showNextReel} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// --- Error Message Component ---
function ErrorMessage({ message }) {
  return (
    <div className="text-center text-red-400 bg-red-900/20 p-6 rounded-lg max-w-md">
      <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-red-500" />
      <h3 className="text-xl font-semibold mb-2">Search Failed</h3>
      <p className="text-sm">{message}</p>
      {message.includes('API Key') && (
        <p className="mt-4 text-xs text-gray-300 bg-gray-700 p-2 rounded">
          Please make sure you have enabled the "YouTube Data API v3" in your Google Cloud Console and that the key is pasted correctly in `App.jsx`.
        </p>
      )}
    </div>
  );
}

// --- Single Video Reel ---
function VideoReel({ video }) {
  const videoId = video.id.videoId;
  const title = video.snippet.title;
  const channel = video.snippet.channelTitle;
  
  // We use the /embed/ URL for in-app playback.
  // autoplay=1&mute=1 is often needed for autoplay to work in browsers.
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${videoId}`;

  return (
    <div className="w-full h-full flex-shrink-0 relative snap-start">
      {/* The YouTube Player */}
      <iframe
        className="w-full h-full"
        src={embedUrl}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      
      {/* Overlay with Video Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
        <h3 className="font-semibold text-white shadow-black [text-shadow:_1px_1px_2px_var(--tw-shadow-color)]">
          {title}
        </h3>
        <p className="text-sm text-gray-300 shadow-black [text-shadow:_1px_1px_2px_var(--tw-shadow-color)]">
          {channel}
        </p>
      </div>
    </div>
  );
}

// --- Reel Navigation Buttons ---
function ReelNavButton({ direction, onClick }) {
  const isUp = direction === 'up';
  return (
    <button
      onClick={onClick}
      className={`absolute left-1/2 -translate-x-1/2 z-10 p-3 bg-black/40 hover:bg-black/70 rounded-full transition-all text-white
        ${isUp ? 'top-4' : 'bottom-4'}
      `}
      aria-label={isUp ? 'Previous reel' : 'Next reel'}
    >
      {isUp ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      )}
    </button>
  );
}