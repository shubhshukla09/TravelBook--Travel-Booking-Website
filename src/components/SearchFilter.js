import React, { useState, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, X, Calendar, MapPin, DollarSign } from 'lucide-react';
import { destinations, categories } from '../data/travelPackages';

const SearchFilter = ({ packages, onFilteredPackages, onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [filters, setFilters] = useState({
    destination: '',
    category: '',
    priceRange: [0, 5000],
    duration: [0, 20],
    rating: 0,
    startDate: '',
    endDate: ''
  });

  // Real-time search and filter
  useEffect(() => {
    let filtered = packages;

    // Search by title, destination, or description
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(pkg =>
        pkg.title.toLowerCase().includes(search) ||
        pkg.destination.toLowerCase().includes(search) ||
        pkg.description.toLowerCase().includes(search) ||
        pkg.activities.some(activity => activity.toLowerCase().includes(search)) ||
        pkg.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }

    // Apply filters
    if (filters.destination) {
      filtered = filtered.filter(pkg => pkg.destination === filters.destination);
    }

    if (filters.category) {
      filtered = filtered.filter(pkg => pkg.category === filters.category);
    }

    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 5000) {
      filtered = filtered.filter(pkg => 
        pkg.price >= filters.priceRange[0] && pkg.price <= filters.priceRange[1]
      );
    }

    if (filters.duration[0] > 0 || filters.duration[1] < 20) {
      filtered = filtered.filter(pkg => 
        pkg.duration >= filters.duration[0] && pkg.duration <= filters.duration[1]
      );
    }

    if (filters.rating > 0) {
      filtered = filtered.filter(pkg => pkg.rating >= filters.rating);
    }

    if (filters.startDate) {
      filtered = filtered.filter(pkg => pkg.startDate >= filters.startDate);
    }

    if (filters.endDate) {
      filtered = filtered.filter(pkg => pkg.endDate <= filters.endDate);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price_low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration':
        filtered.sort((a, b) => a.duration - b.duration);
        break;
      case 'date':
        filtered.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
        break;
      default: // popularity
        filtered.sort((a, b) => (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount));
    }

    onFilteredPackages(filtered);
    onSearch(searchTerm);
  }, [searchTerm, filters, sortBy, packages, onFilteredPackages, onSearch]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      destination: '',
      category: '',
      priceRange: [0, 5000],
      duration: [0, 20],
      rating: 0,
      startDate: '',
      endDate: ''
    });
    setSearchTerm('');
  };

  const activeFiltersCount = Object.values(filters).filter(value => {
    if (Array.isArray(value)) {
      return value[0] !== 0 || value[1] !== (value === filters.priceRange ? 5000 : 20);
    }
    return value !== '' && value !== 0;
  }).length;

  return (
    <div className="search-filter-container">
      {/* Search Bar */}
      <div className="search-bar">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search destinations, activities, or packages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="clear-search"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Filter Controls */}
      <div className="filter-controls">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`filter-toggle ${showFilters ? 'active' : ''}`}
        >
          <SlidersHorizontal size={18} />
          Filters
          {activeFiltersCount > 0 && (
            <span className="filter-badge">{activeFiltersCount}</span>
          )}
        </button>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="popularity">Most Popular</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="duration">Duration</option>
          <option value="date">Earliest Date</option>
        </select>

        {activeFiltersCount > 0 && (
          <button onClick={clearFilters} className="clear-filters">
            <X size={16} />
            Clear All
          </button>
        )}
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="filters-panel">
          <div className="filters-grid">
            {/* Destination Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <MapPin size={16} />
                Destination
              </label>
              <select
                value={filters.destination}
                onChange={(e) => handleFilterChange('destination', e.target.value)}
                className="filter-select"
              >
                <option value="">All Destinations</option>
                {destinations.sort().map(destination => (
                  <option key={destination} value={destination}>
                    {destination}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <label className="filter-label">
                <Filter size={16} />
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="filter-select"
              >
                <option value="">All Categories</option>
                {categories.sort().map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <label className="filter-label">
                <DollarSign size={16} />
                Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
              </label>
              <div className="range-inputs">
                <input
                  type="range"
                  min="0"
                  max="5000"
                  value={filters.priceRange[0]}
                  onChange={(e) => handleFilterChange('priceRange', [parseInt(e.target.value), filters.priceRange[1]])}
                  className="range-slider"
                />
                <input
                  type="range"
                  min="0"
                  max="5000"
                  value={filters.priceRange[1]}
                  onChange={(e) => handleFilterChange('priceRange', [filters.priceRange[0], parseInt(e.target.value)])}
                  className="range-slider"
                />
              </div>
              <div className="range-labels">
                <span>$0</span>
                <span>$5000+</span>
              </div>
            </div>

            {/* Duration Range */}
            <div className="filter-group">
              <label className="filter-label">
                Duration: {filters.duration[0]} - {filters.duration[1]} days
              </label>
              <div className="range-inputs">
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={filters.duration[0]}
                  onChange={(e) => handleFilterChange('duration', [parseInt(e.target.value), filters.duration[1]])}
                  className="range-slider"
                />
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={filters.duration[1]}
                  onChange={(e) => handleFilterChange('duration', [filters.duration[0], parseInt(e.target.value)])}
                  className="range-slider"
                />
              </div>
              <div className="range-labels">
                <span>Any</span>
                <span>20+ days</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="filter-group">
              <label className="filter-label">Minimum Rating</label>
              <select
                value={filters.rating}
                onChange={(e) => handleFilterChange('rating', parseFloat(e.target.value))}
                className="filter-select"
              >
                <option value="0">Any Rating</option>
                <option value="3">3+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
              </select>
            </div>

            {/* Date Filters */}
            <div className="filter-group">
              <label className="filter-label">
                <Calendar size={16} />
                Start Date
              </label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                className="date-input"
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">
                <Calendar size={16} />
                End Date
              </label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                className="date-input"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
