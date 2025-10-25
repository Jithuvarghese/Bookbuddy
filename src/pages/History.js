import React, { useState, useEffect } from 'react';
import { History as HistoryIcon, Search, Clock } from 'lucide-react';
import './History.css';

const History = () => {
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    loadSearchHistory();
  }, []);

  const loadSearchHistory = () => {
    try {
      const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
      setSearchHistory(history);
    } catch (error) {
      console.error('Error loading search history:', error);
    }
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.setItem('searchHistory', '[]');
  };

  const removeHistoryItem = (index) => {
    const newHistory = searchHistory.filter((_, i) => i !== index);
    setSearchHistory(newHistory);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <div className="header-content">
          <h1 className="page-title">
            <HistoryIcon size={32} />
            Search History
          </h1>
          <p className="page-subtitle">
            {searchHistory.length} {searchHistory.length === 1 ? 'search' : 'searches'} recorded
          </p>
        </div>
        
        {searchHistory.length > 0 && (
          <button 
            className="clear-history-button"
            onClick={clearHistory}
            title="Clear all search history"
          >
            <Clock size={16} />
            Clear All
          </button>
        )}
      </div>

      {searchHistory.length === 0 ? (
        <div className="empty-state">
          <Search size={64} className="empty-icon" />
          <h3>No search history yet</h3>
          <p>Start searching for books to see your history here!</p>
          <a href="/" className="start-searching-button">
            Start Searching
          </a>
        </div>
      ) : (
        <div className="history-content">
          <div className="history-list">
            {searchHistory.map((query, index) => (
              <div key={index} className="history-item">
                <div className="history-info">
                  <Search size={20} className="search-icon" />
                  <span className="search-query">{query}</span>
                </div>
                <button 
                  className="remove-history-button"
                  onClick={() => removeHistoryItem(index)}
                  title="Remove this search"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
