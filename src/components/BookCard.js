import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Eye, Calendar } from 'lucide-react';
import BookRating from './BookRating';
import FavoriteButton from './FavoriteButton';
import './BookCard.css';

const BookCard = ({ book, id, showRating = true, showFavorite = true }) => {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleRatingChange = (rating) => {
    // Store rating in localStorage
    const ratings = JSON.parse(localStorage.getItem('bookRatings') || '{}');
    ratings[id] = rating;
    localStorage.setItem('bookRatings', JSON.stringify(ratings));
  };

  const getStoredRating = () => {
    const ratings = JSON.parse(localStorage.getItem('bookRatings') || '{}');
    return ratings[id] || 0;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.getFullYear();
  };

  return (
    <div 
      className="book-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/book/${id}`} className="book-link">
        <div className="book-image-container">
          <img
            src={imageError ? 'https://via.placeholder.com/200x300?text=No+Image' : book.imageLinks?.thumbnail || 'https://via.placeholder.com/200x300?text=No+Image'}
            alt={book.title}
            onError={handleImageError}
            className="book-image"
          />
          {isHovered && (
            <div className="book-overlay">
              <Eye size={24} />
              <span>View Details</span>
            </div>
          )}
        </div>
      </Link>

      <div className="book-info">
        <h3 className="book-title" title={book.title}>
          {book.title}
        </h3>
        
        <p className="book-authors">
          {book.authors?.join(', ') || 'Unknown Author'}
        </p>

        {book.publishedDate && (
          <div className="book-meta">
            <Calendar size={14} />
            <span>{formatDate(book.publishedDate)}</span>
          </div>
        )}

        {book.averageRating && (
          <div className="book-rating-display">
            <Star size={16} fill="#ffc107" color="#ffc107" />
            <span>{book.averageRating.toFixed(1)}</span>
            <span className="rating-count">({book.ratingsCount || 0})</span>
          </div>
        )}

        {showRating && (
          <div className="book-rating-section">
            <BookRating
              initialRating={getStoredRating()}
              onRatingChange={handleRatingChange}
              size="small"
            />
          </div>
        )}
      </div>

      <div className="book-actions">
        {showFavorite && (
          <FavoriteButton
            bookId={id}
            bookTitle={book.title}
          />
        )}
      </div>
    </div>
  );
};

export default BookCard;
