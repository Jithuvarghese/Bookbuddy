import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import './SearchFilters.css';

const SearchFilters = ({ onFilterChange, isVisible, onToggle }) => {
  const [filters, setFilters] = useState({
    printType: 'all',
    orderBy: 'relevance',
    maxResults: 20,
    language: 'en'
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const defaultFilters = {
      printType: 'all',
      orderBy: 'relevance',
      maxResults: 20,
      language: 'en'
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  if (!isVisible) {
    return (
      <button className="filter-toggle" onClick={onToggle}>
        <Filter size={20} />
        Filters
      </button>
    );
  }

  return (
    <div className="search-filters">
      <div className="filters-header">
        <h3>Search Filters</h3>
        <button className="close-filters" onClick={onToggle}>
          <X size={20} />
        </button>
      </div>
      
      <div className="filter-group">
        <label>Print Type:</label>
        <select 
          value={filters.printType} 
          onChange={(e) => handleFilterChange('printType', e.target.value)}
        >
          <option value="all">All</option>
          <option value="books">Books</option>
          <option value="magazines">Magazines</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By:</label>
        <select 
          value={filters.orderBy} 
          onChange={(e) => handleFilterChange('orderBy', e.target.value)}
        >
          <option value="relevance">Relevance</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Results per page:</label>
        <select 
          value={filters.maxResults} 
          onChange={(e) => handleFilterChange('maxResults', parseInt(e.target.value))}
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={40}>40</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Language:</label>
        <select 
          value={filters.language} 
          onChange={(e) => handleFilterChange('language', e.target.value)}
        >
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
        </select>
      </div>

      <button className="clear-filters" onClick={clearFilters}>
        Clear Filters
      </button>
    </div>
  );
};

export default SearchFilters;
