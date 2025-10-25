import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, RotateCcw } from 'lucide-react';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchFilters from '../components/SearchFilters';
import AIRecommendations from '../components/AIRecommendations';
import './Home.css';

const Home = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    printType: 'all',
    orderBy: 'relevance',
    maxResults: 20,
    language: 'en'
  });
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    // Load search history from localStorage
    const history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    setSearchHistory(history);
    
    // Load default books on first visit
    loadDefaultBooks();
  }, []);

  const loadDefaultBooks = async () => {
    try {
      // Load popular books as defaults
      const popularQueries = ['bestseller', 'classic literature', 'science fiction', 'mystery', 'self help'];
      const randomQuery = popularQueries[Math.floor(Math.random() * popularQueries.length)];
      
      const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${randomQuery}&maxResults=8`);
      if (res.data.items) {
        setBooks(res.data.items);
      }
    } catch (error) {
      console.error('Error loading default books:', error);
    }
  };

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      // Build query parameters
      const params = new URLSearchParams({
        q: query,
        maxResults: filters.maxResults,
        orderBy: filters.orderBy,
        langRestrict: filters.language
      });

      if (filters.printType !== 'all') {
        params.append('printType', filters.printType);
      }

      const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?${params}`);
      setBooks(res.data.items || []);

      // Add to search history
      const newHistory = [query, ...searchHistory.filter(item => item !== query)].slice(0, 10);
      setSearchHistory(newHistory);
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));

    } catch (err) {
      setError('Failed to search books. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const clearSearch = () => {
    setQuery('');
    setBooks([]);
    setError(null);
  };

  const handleHistoryClick = (historyQuery) => {
    setQuery(historyQuery);
  };

  return (
    <div className="home-container">
      <div className="search-section">
        <h1 className="page-title">
          <span className="title-icon">📚</span>
          Book Buddy
        </h1>
        
        <form onSubmit={searchBooks} className="search-form">
          <div className="search-input-group">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search for books, authors, or topics..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
              />
              {query && (
                <button 
                  type="button" 
                  className="clear-button"
                  onClick={clearSearch}
                  title="Clear search"
                >
                  <RotateCcw size={16} />
                </button>
              )}
            </div>
            <button type="submit" className="search-button" disabled={loading}>
              {loading ? (
                <div className="search-loading">
                  <div className="spinner-small"></div>
                </div>
              ) : 'Search'}
            </button>
          </div>
        </form>

        <div className="search-controls">
          <SearchFilters
            onFilterChange={handleFilterChange}
            isVisible={showFilters}
            onToggle={() => setShowFilters(!showFilters)}
          />
        </div>

        {searchHistory.length > 0 && (
          <div className="search-history">
            <h4>Recent Searches:</h4>
            <div className="history-tags">
              {searchHistory.slice(0, 5).map((item, index) => (
                <button
                  key={index}
                  className="history-tag"
                  onClick={() => handleHistoryClick(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {books.length > 0 && (
        <div className="results-section">
          <div className="results-header">
            <h2>
              {query ? `Search Results (${books.length} books found)` : 'Popular Books'}
            </h2>
            {query && (
              <AIRecommendations 
                searchQuery={query} 
                currentBooks={books.map(book => book.volumeInfo)}
              />
            )}
          </div>
          
          <div className="books-grid">
            {books.map((book) => (
              <BookCard 
                key={book.id} 
                book={book.volumeInfo} 
                id={book.id}
                showRating={true}
                showFavorite={true}
              />
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="loading-container">
          <LoadingSpinner size="large" message="Searching for books..." />
        </div>
      )}

      {!loading && books.length === 0 && query && !error && (
        <div className="no-results">
          <h3>No books found</h3>
          <p>Try adjusting your search terms or filters</p>
        </div>
      )}
    </div>
  );
};

export default Home;
