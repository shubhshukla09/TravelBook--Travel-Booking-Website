import React, { useState } from 'react';
import PackageCard from './PackageCard';
import { Grid, List, Package } from 'lucide-react';

const PackageGrid = ({ packages, onBookNow, onViewDetails, searchTerm }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [currentPage, setCurrentPage] = useState(1);
  const packagesPerPage = 12;

  // Calculate pagination
  const totalPages = Math.ceil(packages.length / packagesPerPage);
  const startIndex = (currentPage - 1) * packagesPerPage;
  const endIndex = startIndex + packagesPerPage;
  const currentPackages = packages.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to top of results
    document.querySelector('.package-results')?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    // Adjust start page if end page is at the limit
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    if (currentPage > 1) {
      pages.push(
        <button
          key="prev"
          onClick={() => handlePageChange(currentPage - 1)}
          className="pagination-btn"
        >
          ← Previous
        </button>
      );
    }

    // First page and ellipsis
    if (startPage > 1) {
      pages.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className="pagination-btn"
        >
          1
        </button>
      );
      if (startPage > 2) {
        pages.push(<span key="ellipsis1" className="pagination-ellipsis">...</span>);
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
        >
          {i}
        </button>
      );
    }

    // Last page and ellipsis
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(<span key="ellipsis2" className="pagination-ellipsis">...</span>);
      }
      pages.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className="pagination-btn"
        >
          {totalPages}
        </button>
      );
    }

    // Next button
    if (currentPage < totalPages) {
      pages.push(
        <button
          key="next"
          onClick={() => handlePageChange(currentPage + 1)}
          className="pagination-btn"
        >
          Next →
        </button>
      );
    }

    return (
      <div className="pagination">
        {pages}
      </div>
    );
  };

  if (packages.length === 0) {
    return (
      <div className="no-results">
        <Package size={64} />
        <h3>No packages found</h3>
        {searchTerm ? (
          <p>No packages match your search for "{searchTerm}". Try adjusting your filters or search terms.</p>
        ) : (
          <p>No packages match your current filters. Try adjusting your search criteria.</p>
        )}
      </div>
    );
  }

  return (
    <div className="package-results">
      <div className="results-header">
        <div className="results-info">
          <h2>
            {packages.length} {packages.length === 1 ? 'package' : 'packages'} found
            {searchTerm && <span className="search-term"> for "{searchTerm}"</span>}
          </h2>
          <p>
            Showing {startIndex + 1}-{Math.min(endIndex, packages.length)} of {packages.length} packages
          </p>
        </div>
        
        <div className="view-controls">
          <button
            onClick={() => setViewMode('grid')}
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            aria-label="Grid view"
          >
            <Grid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            aria-label="List view"
          >
            <List size={20} />
          </button>
        </div>
      </div>

      <div className={`packages-container ${viewMode}`}>
        {currentPackages.map(pkg => (
          <PackageCard
            key={pkg.id}
            package={pkg}
            onBookNow={onBookNow}
            onViewDetails={onViewDetails}
            compact={viewMode === 'list'}
          />
        ))}
      </div>

      {renderPagination()}
    </div>
  );
};

export default PackageGrid;
