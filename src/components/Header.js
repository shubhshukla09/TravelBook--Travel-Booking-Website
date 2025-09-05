import React, { useState } from 'react';
import { Menu, X, Search, User, Heart, ShoppingBag, Phone, Mail } from 'lucide-react';

const Header = ({ onSearchFocus, activeNav, onNavChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
  };

  return (
    <header className="header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <a href="tel:+1-555-0123" className="contact-link">
                <Phone size={14} />
                <span>+1 (555) 012-3456</span>
              </a>
              <a href="mailto:info@travelbook.com" className="contact-link">
                <Mail size={14} />
                <span>info@travelbook.com</span>
              </a>
            </div>
            <div className="top-bar-links">
              <a href="/customer-service">Customer Service</a>
              <a href="/help">Help</a>
              <a href="/contact">Contact</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <div className="logo">
              <h1>TravelBook</h1>
              <span className="tagline">Discover Amazing Journeys</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              <ul className="nav-links">
                <li>
                  <a 
                    href="/" 
                    className={activeNav === 'home' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('home');
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a 
                    href="/packages" 
                    className={activeNav === 'packages' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('packages');
                    }}
                  >
                    Packages
                  </a>
                </li>
                <li>
                  <a 
                    href="/destinations" 
                    className={activeNav === 'destinations' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('destinations');
                    }}
                  >
                    Destinations
                  </a>
                </li>
                <li>
                  <a 
                    href="/deals" 
                    className={activeNav === 'deals' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('deals');
                    }}
                  >
                    Deals
                  </a>
                </li>
                <li>
                  <a 
                    href="/about" 
                    className={activeNav === 'about' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('about');
                    }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a 
                    href="/contact" 
                    className={activeNav === 'contact' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('contact');
                    }}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>

            {/* Header Actions */}
            <div className="header-actions">
              <button 
                className="search-btn"
                onClick={onSearchFocus}
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              
              <button className="wishlist-btn" aria-label="Wishlist">
                <Heart size={20} />
                <span className="badge">3</span>
              </button>
              
              <button className="cart-btn" aria-label="Shopping cart">
                <ShoppingBag size={20} />
                <span className="badge">1</span>
              </button>
              
              <div className="user-menu">
                <button 
                  className="user-btn"
                  onClick={toggleUserMenu}
                  aria-label="User account"
                >
                  <User size={20} />
                </button>
                
                {showUserMenu && (
                  <div className="user-dropdown">
                    <div className="user-info">
                      <div className="user-avatar">
                        <User size={24} />
                      </div>
                      <div className="user-details">
                        <span className="user-name">John Doe</span>
                        <span className="user-email">john@example.com</span>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <ul className="dropdown-links">
                      <li><a href="/profile">My Profile</a></li>
                      <li><a href="/bookings">My Bookings</a></li>
                      <li><a href="/wishlist">Wishlist</a></li>
                      <li><a href="/settings">Settings</a></li>
                    </ul>
                    <div className="dropdown-divider"></div>
                    <ul className="dropdown-links">
                      <li><a href="/logout">Sign Out</a></li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button 
                className="mobile-menu-toggle"
                onClick={toggleMenu}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-content">
            <nav className="mobile-nav">
              <ul className="mobile-nav-links">
                <li>
                  <a 
                    href="/" 
                    className={activeNav === 'home' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('home');
                      toggleMenu();
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a 
                    href="/packages" 
                    className={activeNav === 'packages' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('packages');
                      toggleMenu();
                    }}
                  >
                    Packages
                  </a>
                </li>
                <li>
                  <a 
                    href="/destinations" 
                    className={activeNav === 'destinations' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('destinations');
                      toggleMenu();
                    }}
                  >
                    Destinations
                  </a>
                </li>
                <li>
                  <a 
                    href="/deals" 
                    className={activeNav === 'deals' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('deals');
                      toggleMenu();
                    }}
                  >
                    Deals
                  </a>
                </li>
                <li>
                  <a 
                    href="/about" 
                    className={activeNav === 'about' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('about');
                      toggleMenu();
                    }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a 
                    href="/contact" 
                    className={activeNav === 'contact' ? 'active' : ''}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavChange('contact');
                      toggleMenu();
                    }}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
            
            <div className="mobile-menu-actions">
              <a href="/profile" className="mobile-action-link">
                <User size={18} />
                <span>My Account</span>
              </a>
              <a href="/wishlist" className="mobile-action-link">
                <Heart size={18} />
                <span>Wishlist</span>
                <span className="badge">3</span>
              </a>
              <a href="/cart" className="mobile-action-link">
                <ShoppingBag size={18} />
                <span>Cart</span>
                <span className="badge">1</span>
              </a>
            </div>
            
            <div className="mobile-menu-footer">
              <div className="mobile-contact">
                <p>Need help?</p>
                <a href="tel:+1-555-0123" className="mobile-contact-link">
                  <Phone size={16} />
                  +1 (555) 012-3456
                </a>
                <a href="mailto:info@travelbook.com" className="mobile-contact-link">
                  <Mail size={16} />
                  info@travelbook.com
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
