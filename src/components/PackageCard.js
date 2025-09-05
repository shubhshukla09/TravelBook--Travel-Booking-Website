import React from 'react';
import { Star, Clock, MapPin, Users, Calendar, Heart, Share2 } from 'lucide-react';
import { format } from 'date-fns';

const PackageCard = ({ package: pkg, onBookNow, onViewDetails, compact = false }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={14} className="star filled" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} size={14} className="star half-filled" />);
      } else {
        stars.push(<Star key={i} size={14} className="star empty" />);
      }
    }
    return stars;
  };

  if (compact) {
    return (
      <div className="package-card compact">
        <div className="package-image-container">
          <img 
            src={pkg.image} 
            alt={pkg.title} 
            className="package-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x250/667eea/ffffff?text=Travel+Package';
            }}
          />
          <div className="package-overlay">
            <button className="favorite-btn" aria-label="Add to favorites">
              <Heart size={18} />
            </button>
          </div>
        </div>
        
        <div className="package-content">
          <div className="package-header">
            <h3 className="package-title">{pkg.title}</h3>
            <div className="package-location">
              <MapPin size={14} />
              <span>{pkg.destination}</span>
            </div>
          </div>
          
          <div className="package-meta">
            <div className="rating">
              <div className="stars">{renderStars(pkg.rating)}</div>
              <span className="rating-text">{pkg.rating} ({pkg.reviewsCount})</span>
            </div>
            <div className="duration">
              <Clock size={14} />
              <span>{pkg.duration} days</span>
            </div>
          </div>
          
          <div className="package-price">
            {pkg.originalPrice && (
              <span className="original-price">{formatPrice(pkg.originalPrice)}</span>
            )}
            <span className="current-price">{formatPrice(pkg.price)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="package-card">
      <div className="package-image-container">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="package-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x250/667eea/ffffff?text=Travel+Package';
          }}
        />
        <div className="package-overlay">
          <button className="favorite-btn" aria-label="Add to favorites">
            <Heart size={20} />
          </button>
          <button className="share-btn" aria-label="Share package">
            <Share2 size={20} />
          </button>
        </div>
        
        {pkg.originalPrice && (
          <div className="discount-badge">
            {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% OFF
          </div>
        )}
        
        {!pkg.availability && (
          <div className="sold-out-badge">Sold Out</div>
        )}
        
        {pkg.spotsLeft <= 3 && pkg.availability && (
          <div className="urgency-badge">Only {pkg.spotsLeft} spots left!</div>
        )}
      </div>

      <div className="package-content">
        <div className="package-header">
          <div className="package-category">{pkg.category}</div>
          <h3 className="package-title">{pkg.title}</h3>
          <div className="package-location">
            <MapPin size={16} />
            <span>{pkg.destination}</span>
          </div>
        </div>

        <div className="package-details">
          <p className="package-description">{pkg.description}</p>
          
          <div className="package-highlights">
            <h4>Highlights:</h4>
            <ul>
              {pkg.highlights.slice(0, 3).map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
              {pkg.highlights.length > 3 && (
                <li className="more-highlights">+{pkg.highlights.length - 3} more</li>
              )}
            </ul>
          </div>
        </div>

        <div className="package-meta">
          <div className="meta-row">
            <div className="rating">
              <div className="stars">{renderStars(pkg.rating)}</div>
              <span className="rating-text">{pkg.rating} ({pkg.reviewsCount} reviews)</span>
            </div>
            <div className="duration">
              <Clock size={16} />
              <span>{pkg.duration} days</span>
            </div>
          </div>
          
          <div className="meta-row">
            <div className="dates">
              <Calendar size={16} />
              <span>{formatDate(pkg.startDate)} - {formatDate(pkg.endDate)}</span>
            </div>
            <div className="group-size">
              <Users size={16} />
              <span>Max {pkg.maxGroupSize} people</span>
            </div>
          </div>
        </div>

        <div className="package-tags">
          {pkg.tags.slice(0, 4).map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>

        <div className="package-footer">
          <div className="package-price">
            {pkg.originalPrice && (
              <span className="original-price">{formatPrice(pkg.originalPrice)}</span>
            )}
            <span className="current-price">{formatPrice(pkg.price)}</span>
            <span className="price-note">per person</span>
          </div>
          
          <div className="package-actions">
            <button 
              onClick={() => onViewDetails(pkg)}
              className="btn-secondary"
            >
              View Details
            </button>
            <button 
              onClick={() => onBookNow(pkg)}
              className={`btn-primary ${!pkg.availability ? 'disabled' : ''}`}
              disabled={!pkg.availability}
            >
              {pkg.availability ? 'Book Now' : 'Sold Out'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
