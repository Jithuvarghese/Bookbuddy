import React, { useState } from 'react';
import { Star } from 'lucide-react';
import './BookRating.css';

const BookRating = ({ initialRating = 0, onRatingChange, interactive = true, size = 'medium' }) => {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (newRating) => {
    if (interactive) {
      setRating(newRating);
      onRatingChange && onRatingChange(newRating);
    }
  };

  const handleMouseEnter = (newRating) => {
    if (interactive) {
      setHoverRating(newRating);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };

  const displayRating = hoverRating || rating;

  return (
    <div className={`book-rating ${size}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`star ${star <= displayRating ? 'filled' : 'empty'} ${interactive ? 'interactive' : ''}`}
          onClick={() => handleClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          size={size === 'small' ? 16 : size === 'large' ? 24 : 20}
        />
      ))}
      {interactive && rating > 0 && (
        <span className="rating-text">{rating}/5</span>
      )}
    </div>
  );
};

export default BookRating;
