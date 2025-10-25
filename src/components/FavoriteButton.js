import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import './FavoriteButton.css';

const FavoriteButton = ({ bookId, bookTitle, onToggle }) => {
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    // Check if book is in favorites from localStorage
    const favorites = JSON.parse(localStorage.getItem('favoriteBooks') || '[]');
    setIsFavorited(favorites.some(fav => fav.id === bookId));
  }, [bookId]);

  const handleToggle = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteBooks') || '[]');
    
    if (isFavorited) {
      // Remove from favorites
      const updatedFavorites = favorites.filter(fav => fav.id !== bookId);
      localStorage.setItem('favoriteBooks', JSON.stringify(updatedFavorites));
      setIsFavorited(false);
    } else {
      // Add to favorites
      const newFavorite = { id: bookId, title: bookTitle, addedAt: new Date().toISOString() };
      const updatedFavorites = [...favorites, newFavorite];
      localStorage.setItem('favoriteBooks', JSON.stringify(updatedFavorites));
      setIsFavorited(true);
    }
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('favoritesUpdated'));
    
    onToggle && onToggle(!isFavorited);
  };

  return (
    <button 
      className={`favorite-button ${isFavorited ? 'favorited' : ''}`}
      onClick={handleToggle}
      title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart 
        size={20} 
        fill={isFavorited ? 'currentColor' : 'none'}
      />
    </button>
  );
};

export default FavoriteButton;
