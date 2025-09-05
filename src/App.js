import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import SearchFilter from './components/SearchFilter';
import PackageGrid from './components/PackageGrid';
import BookingForm from './components/BookingForm';
import travelPackages from './data/travelPackages';

function App() {
  const [filteredPackages, setFilteredPackages] = useState(travelPackages);
  const [currentSearch, setCurrentSearch] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [activeNavSection, setActiveNavSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const searchRef = useRef(null);

  // Show/hide back to top button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFilteredPackages = (packages) => {
    setFilteredPackages(packages);
  };

  const handleSearch = (searchTerm) => {
    setCurrentSearch(searchTerm);
  };

  const handleBookNow = (pkg) => {
    setSelectedPackage(pkg);
    setShowBookingForm(true);
  };

  const handleViewDetails = (pkg) => {
    // For demo purposes, we'll just show the booking form
    // In a real app, this would navigate to a details page
    setSelectedPackage(pkg);
    alert(`Viewing details for: ${pkg.title}\n\nFeatures would include:\n- Full package gallery\n- Detailed itinerary\n- Reviews and ratings\n- Similar packages\n- Booking calendar`);
  };

  const handleBookingSubmit = (bookingData) => {
    console.log('Booking submitted:', bookingData);
    // Here you would typically send the booking data to your backend API
    // For demo purposes, we'll just log it
    alert(`Booking confirmed! Booking ID: ${bookingData.bookingId}`);
  };

  const handleCloseBookingForm = () => {
    setShowBookingForm(false);
    setSelectedPackage(null);
  };

  const handleSearchFocus = () => {
    // Scroll to search section
    searchRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavChange = (navItem) => {
    setActiveNavSection(navItem);
    // Scroll to top of page smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Header 
        onSearchFocus={handleSearchFocus} 
        activeNav={activeNavSection}
        onNavChange={handleNavChange}
      />
      
      <main className="main-content">
        {/* Render different content based on active navigation */}
        {activeNavSection === 'home' && (
          <>
            {/* Hero Section */}
            <section className="hero">
              <div className="hero-content">
                <div className="hero-text">
                  <h1>Discover Your Next Adventure</h1>
                  <p>Explore amazing destinations with our carefully curated travel packages. From luxury getaways to budget-friendly adventures, find your perfect trip today.</p>
                  <div className="hero-stats">
                    <div className="stat">
                      <span className="stat-number">{travelPackages.length}+</span>
                      <span className="stat-label">Packages</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">50+</span>
                      <span className="stat-label">Destinations</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">10K+</span>
                      <span className="stat-label">Happy Travelers</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">4.8★</span>
                      <span className="stat-label">Average Rating</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-image">
                <img 
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop" 
                  alt="Beautiful travel destination" 
                />
              </div>
            </section>

            {/* Search and Filter Section */}
            <section className="search-section" ref={searchRef}>
              <div className="container">
                <div className="search-header">
                  <h2>Find Your Perfect Trip</h2>
                  <p>Search through our collection of amazing travel packages</p>
                </div>
                <SearchFilter 
                  packages={travelPackages}
                  onFilteredPackages={handleFilteredPackages}
                  onSearch={handleSearch}
                />
              </div>
            </section>

            {/* Packages Section */}
            <section className="packages-section">
              <div className="container">
                <PackageGrid 
                  packages={filteredPackages}
                  onBookNow={handleBookNow}
                  onViewDetails={handleViewDetails}
                  searchTerm={currentSearch}
                />
              </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
              <div className="container">
                <h2>Why Choose TravelBook?</h2>
                <div className="features-grid">
                  <div className="feature">
                    <div className="feature-icon">🏆</div>
                    <h3>Expert Curation</h3>
                    <p>Every package is carefully selected and reviewed by our travel experts to ensure quality experiences.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">💰</div>
                    <h3>Best Prices</h3>
                    <p>We guarantee competitive prices and work with trusted partners to offer you the best value.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">🌍</div>
                    <h3>Global Destinations</h3>
                    <p>From exotic beaches to mountain adventures, explore destinations around the world.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">🛡️</div>
                    <h3>Secure Booking</h3>
                    <p>Your bookings and payments are protected with industry-standard security measures.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">📞</div>
                    <h3>24/7 Support</h3>
                    <p>Our customer service team is available round the clock to assist with your travel needs.</p>
                  </div>
                  <div className="feature">
                    <div className="feature-icon">⭐</div>
                    <h3>5-Star Reviews</h3>
                    <p>Join thousands of satisfied travelers who have rated our service 5 stars.</p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Packages Page */}
        {activeNavSection === 'packages' && (
          <section className="page-section">
            <div className="container">
              <div className="page-header">
                <h1>Travel Packages</h1>
                <p>Browse our complete collection of travel packages from around the world</p>
              </div>
              <SearchFilter 
                packages={travelPackages}
                onFilteredPackages={handleFilteredPackages}
                onSearch={handleSearch}
              />
              <PackageGrid 
                packages={filteredPackages}
                onBookNow={handleBookNow}
                onViewDetails={handleViewDetails}
                searchTerm={currentSearch}
              />
            </div>
          </section>
        )}

        {/* Destinations Page */}
        {activeNavSection === 'destinations' && (
          <section className="page-section">
            <div className="container">
              <div className="page-header">
                <h1>Popular Destinations</h1>
                <p>Explore the world's most amazing travel destinations</p>
              </div>
              <div className="destinations-grid">
                {travelPackages.length > 0 &&
                Array.from(new Set(travelPackages.map(pkg => pkg.destination))).slice(0, 12).map((destination, index) => {
                  const packagesCount = travelPackages.filter(pkg => pkg.destination === destination).length;
                  if (!destination || packagesCount === 0) return null;
                  return (
                    <div key={`destination-${destination}-${index}`} className="destination-card">
                      <img 
                        src={`https://picsum.photos/400/300?random=${destination.replace(' ', '')}`} 
                        alt={destination}
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(destination)}`;
                        }}
                      />
                      <div className="destination-info">
                        <h3>{destination}</h3>
                        <p>{packagesCount} packages available</p>
                        <button 
                          className="btn-primary"
                          onClick={() => {
                            const filtered = travelPackages.filter(pkg => pkg.destination === destination);
                            setFilteredPackages(filtered);
                            setActiveNavSection('packages');
                            // Scroll to top when switching to packages
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                        >
                          Explore {destination}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Deals Page */}
        {activeNavSection === 'deals' && (
          <section className="page-section">
            <div className="container">
              <div className="page-header">
                <h1>Special Deals & Offers</h1>
                <p>Don't miss out on these amazing travel deals with limited-time discounts</p>
              </div>
              <div className="deals-grid">
                {travelPackages.length > 0 &&
                travelPackages.filter(pkg => pkg.originalPrice && pkg.originalPrice > pkg.price).slice(0, 8).map(pkg => {
                  const discountPercent = Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100);
                  return (
                  <div key={pkg.id} className="deal-card">
                    <div className="deal-badge">
                      {discountPercent}% OFF
                    </div>
                    <img 
                      src={pkg.image} 
                      alt={pkg.title}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x200/667eea/ffffff?text=Deal';
                      }}
                    />
                    <div className="deal-info">
                      <h3>{pkg.title}</h3>
                      <div className="deal-prices">
                        <span className="original-price">${pkg.originalPrice}</span>
                        <span className="deal-price">${pkg.price}</span>
                      </div>
                      <p className="savings">You save ${pkg.originalPrice - pkg.price}!</p>
                      <button 
                        className="btn-primary"
                        onClick={() => handleBookNow(pkg)}
                      >
                        Book This Deal
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* About Page */}
        {activeNavSection === 'about' && (
          <section className="page-section">
            <div className="container">
              <div className="page-header">
                <h1>About TravelBook</h1>
                <p>Your trusted partner in creating unforgettable travel experiences</p>
              </div>
              <div className="about-content">
                <div className="about-grid">
                  <div className="about-text">
                    <h2>Our Story</h2>
                    <p>Founded in 2020, TravelBook has been dedicated to making travel accessible and enjoyable for everyone. We believe that travel is not just about visiting places, but about creating memories that last a lifetime.</p>
                    
                    <h2>Our Mission</h2>
                    <p>To provide carefully curated travel experiences that combine adventure, comfort, and cultural immersion while ensuring the highest standards of service and value for our customers.</p>
                    
                    <h2>Why Choose Us?</h2>
                    <ul>
                      <li>✅ Over 120 handpicked travel packages</li>
                      <li>✅ Expert local guides and support</li>
                      <li>✅ 24/7 customer service</li>
                      <li>✅ Best price guarantee</li>
                      <li>✅ Secure and easy booking process</li>
                      <li>✅ 10,000+ satisfied customers</li>
                    </ul>
                  </div>
                  <div className="about-image">
                    <img 
                      src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=600&fit=crop" 
                      alt="About TravelBook"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/500x600/667eea/ffffff?text=About+Us';
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Contact Page */}
        {activeNavSection === 'contact' && (
          <section className="page-section">
            <div className="container">
              <div className="page-header">
                <h1>Contact Us</h1>
                <p>Get in touch with our travel experts - we're here to help plan your perfect trip</p>
              </div>
              <div className="contact-content">
                <div className="contact-grid">
                  <div className="contact-info">
                    <h2>Get In Touch</h2>
                    <div className="contact-methods">
                      <div className="contact-method">
                        <div className="contact-icon">📞</div>
                        <div>
                          <h3>Phone</h3>
                          <p>+1 (555) 012-3456</p>
                          <p>Available 24/7</p>
                        </div>
                      </div>
                      <div className="contact-method">
                        <div className="contact-icon">📧</div>
                        <div>
                          <h3>Email</h3>
                          <p>info@travelbook.com</p>
                          <p>support@travelbook.com</p>
                        </div>
                      </div>
                      <div className="contact-method">
                        <div className="contact-icon">📍</div>
                        <div>
                          <h3>Address</h3>
                          <p>123 Travel Street</p>
                          <p>New York, NY 10001</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contact-form-container">
                    <h2>Send us a Message</h2>
                    <form className="contact-form">
                      <div className="form-row">
                        <input type="text" placeholder="Your Name" required />
                        <input type="email" placeholder="Your Email" required />
                      </div>
                      <input type="text" placeholder="Subject" required />
                      <textarea placeholder="Your Message" rows="5" required></textarea>
                      <button type="submit" className="btn-primary">Send Message</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Booking Form Modal */}
      {showBookingForm && selectedPackage && (
        <BookingForm 
          package={selectedPackage}
          onClose={handleCloseBookingForm}
          onSubmit={handleBookingSubmit}
        />
      )}

      {/* Back to Top Button */}
      {showBackToTop && (
        <button 
          className="back-to-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
