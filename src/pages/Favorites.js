import React, { useState, useEffect } from 'react';
import { Heart, Trash2, Star } from 'lucide-react';
import BookCard from '../components/BookCard';
import './Favorites.css';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
    
    // Listen for favorites updates
    const handleFavoritesUpdate = () => {
      loadFavorites();
    };

    window.addEventListener('favoritesUpdated', handleFavoritesUpdate);
    return () => window.removeEventListener('favoritesUpdated', handleFavoritesUpdate);
  }, []);

  const loadFavorites = () => {
    try {
      const favoriteBooks = JSON.parse(localStorage.getItem('favoriteBooks') || '[]');
      setFavorites(favoriteBooks);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = (bookId) => {
    const updatedFavorites = favorites.filter(fav => fav.id !== bookId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favoriteBooks', JSON.stringify(updatedFavorites));
    
    // Dispatch event to update header counter
    window.dispatchEvent(new CustomEvent('favoritesUpdated'));
  };

  const clearAllFavorites = () => {
    setFavorites([]);
    localStorage.setItem('favoriteBooks', '[]');
    window.dispatchEvent(new CustomEvent('favoritesUpdated'));
  };

  if (loading) {
    return (
      <div className="favorites-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading your favorites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <div className="header-content">
          <h1 className="page-title">
            <Heart size={32} />
            My Favorite Books
          </h1>
          <p className="page-subtitle">
            {favorites.length} {favorites.length === 1 ? 'book' : 'books'} saved
          </p>
        </div>
        
        {favorites.length > 0 && (
          <button 
            className="clear-all-button"
            onClick={clearAllFavorites}
            title="Remove all favorites"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <Heart size={64} className="empty-icon" />
          <h3>No favorite books yet</h3>
          <p>Start exploring books and add them to your favorites!</p>
          <a href="/" className="explore-button">
            Explore Books
          </a>
        </div>
      ) : (
        <div className="favorites-content">
          <div className="books-grid">
            {favorites.map((favorite) => (
              <div key={favorite.id} className="favorite-item">
                <BookCard 
                  book={{ title: favorite.title }} 
                  id={favorite.id}
                  showRating={false}
                  showFavorite={false}
                />
                <div className="favorite-actions">
                  <button 
                    className="remove-favorite-button"
                    onClick={() => removeFavorite(favorite.id)}
                    title="Remove from favorites"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Favorites;
