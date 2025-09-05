import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Stay Updated</h3>
              <p>Get the latest travel deals and destination updates delivered to your inbox.</p>
            </div>
            <form className="newsletter-form">
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-btn">
                  <Send size={20} />
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Content */}
        <div className="footer-content">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-column">
              <div className="footer-logo">
                <h2>TravelBook</h2>
                <p>Discover Amazing Journeys</p>
              </div>
              <p className="company-description">
                Your trusted partner in creating unforgettable travel experiences. 
                We offer carefully curated travel packages to destinations around the world.
              </p>
              <div className="social-links">
                <a href="/facebook" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="/twitter" aria-label="Twitter">
                  <Twitter size={20} />
                </a>
                <a href="/instagram" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="/youtube" aria-label="YouTube">
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><a href="/">Home</a></li>
                <li><a href="/packages">Travel Packages</a></li>
                <li><a href="/destinations">Destinations</a></li>
                <li><a href="/deals">Special Deals</a></li>
                <li><a href="/about">About Us</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/blog">Travel Blog</a></li>
              </ul>
            </div>

            {/* Services */}
            <div className="footer-column">
              <h4>Services</h4>
              <ul className="footer-links">
                <li><a href="/adventure-tours">Adventure Tours</a></li>
                <li><a href="/luxury-travel">Luxury Travel</a></li>
                <li><a href="/family-packages">Family Packages</a></li>
                <li><a href="/honeymoon">Honeymoon Specials</a></li>
                <li><a href="/group-travel">Group Travel</a></li>
                <li><a href="/business-travel">Business Travel</a></li>
                <li><a href="/custom-packages">Custom Packages</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="footer-column">
              <h4>Customer Support</h4>
              <ul className="footer-links">
                <li><a href="/help">Help Center</a></li>
                <li><a href="/booking-guide">Booking Guide</a></li>
                <li><a href="/cancellation">Cancellation Policy</a></li>
                <li><a href="/travel-insurance">Travel Insurance</a></li>
                <li><a href="/travel-tips">Travel Tips</a></li>
                <li><a href="/faq">FAQ</a></li>
                <li><a href="/support">24/7 Support</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-column">
              <h4>Contact Information</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <MapPin size={18} />
                  <div className="contact-details">
                    <span>123 Travel Street</span>
                    <span>New York, NY 10001</span>
                  </div>
                </div>
                <div className="contact-item">
                  <Phone size={18} />
                  <div className="contact-details">
                    <a href="tel:+1-555-0123">+1 (555) 012-3456</a>
                    <span>24/7 Customer Service</span>
                  </div>
                </div>
                <div className="contact-item">
                  <Mail size={18} />
                  <div className="contact-details">
                    <a href="mailto:info@travelbook.com">info@travelbook.com</a>
                    <a href="mailto:support@travelbook.com">support@travelbook.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} TravelBook. All rights reserved.</p>
            </div>
            <div className="footer-bottom-links">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms-of-service">Terms of Service</a>
              <a href="/cookie-policy">Cookie Policy</a>
              <a href="/accessibility">Accessibility</a>
            </div>
            <div className="payment-methods">
              <span>Secure Payment:</span>
              <div className="payment-icons">
                <span className="payment-icon">💳</span>
                <span className="payment-icon">🏦</span>
                <span className="payment-icon">💰</span>
                <span className="payment-icon">🔒</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
