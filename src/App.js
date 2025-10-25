import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import History from './pages/History';
import BookDetail from './components/BookDetail';
import './App.css';

function App() {
  const [favoritesCount, setFavoritesCount] = useState(0);

  useEffect(() => {
    // Load favorites count from localStorage
    const favorites = JSON.parse(localStorage.getItem('favoriteBooks') || '[]');
    setFavoritesCount(favorites.length);

    // Listen for changes in favorites
    const handleStorageChange = () => {
      const favorites = JSON.parse(localStorage.getItem('favoriteBooks') || '[]');
      setFavoritesCount(favorites.length);
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom events (for same-tab updates)
    window.addEventListener('favoritesUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
    };
  }, []);

  return (
    <Router>
      <div className="app">
        <Header favoritesCount={favoritesCount} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/history" element={<History />} />
            <Route path="/book/:id" element={<BookDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
