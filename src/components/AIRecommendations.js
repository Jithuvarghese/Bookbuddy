import React, { useState } from 'react';
import { Bot, Loader, AlertCircle, BookOpen } from 'lucide-react';
import { getAIRecommendations } from '../services/aiService';
import './AIRecommendations.css';

const AIRecommendations = ({ searchQuery, currentBooks = [] }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleGetRecommendations = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const aiRecommendations = await getAIRecommendations(searchQuery, currentBooks);
      setRecommendations(aiRecommendations);
      setIsVisible(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return (
      <button 
        className="ai-recommendation-button"
        onClick={handleGetRecommendations}
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader className="spinning" size={20} />
            Getting AI Recommendations...
          </>
        ) : (
          <>
            <Bot size={20} />
            Get AI Recommendations
          </>
        )}
      </button>
    );
  }

  return (
    <div className="ai-recommendations-modal">
      <div className="ai-recommendations-content">
        <div className="ai-recommendations-header">
          <div className="header-left">
            <Bot size={24} />
            <h3>AI Book Recommendations</h3>
          </div>
          <button className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            <p>{error}</p>
            <small>Make sure you have added your OpenAI API key to the .env file</small>
          </div>
        )}

        {recommendations.length > 0 && (
          <div className="recommendations-list">
            {recommendations.map((rec, index) => (
              <div key={index} className="recommendation-item">
                <div className="recommendation-header">
                  <BookOpen size={20} />
                  <div>
                    <h4>{rec.title}</h4>
                    <p className="author">by {rec.author}</p>
                  </div>
                </div>
                <p className="reason">{rec.reason}</p>
                <span className="genre">{rec.genre}</span>
              </div>
            ))}
          </div>
        )}

        {loading && (
          <div className="loading-state">
            <Loader className="spinning" size={32} />
            <p>AI is analyzing your preferences...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIRecommendations;
