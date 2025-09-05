import React, { useState } from 'react';
import { X, User, Mail, Phone, CreditCard, Calendar, Users, AlertCircle, CheckCircle } from 'lucide-react';

const BookingForm = ({ package: pkg, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    confirmEmail: '',
    phone: '',
    numberOfTravelers: 1,
    travelDate: pkg?.startDate || '',
    specialRequests: '',
    emergencyContact: {
      name: '',
      phone: '',
      relationship: ''
    },
    paymentMethod: 'credit',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
    billingAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    agreeTerms: false,
    subscribeNewsletter: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Validation rules
  const validateForm = () => {
    const newErrors = {};

    // Required field validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    // Email confirmation
    if (formData.email !== formData.confirmEmail) {
      newErrors.confirmEmail = 'Emails do not match';
    }
    
    // Phone validation
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    // Travelers validation
    if (formData.numberOfTravelers < 1 || formData.numberOfTravelers > (pkg?.maxGroupSize || 20)) {
      newErrors.numberOfTravelers = `Number of travelers must be between 1 and ${pkg?.maxGroupSize || 20}`;
    }
    
    // Travel date validation
    if (!formData.travelDate) {
      newErrors.travelDate = 'Travel date is required';
    } else if (new Date(formData.travelDate) < new Date()) {
      newErrors.travelDate = 'Travel date cannot be in the past';
    }
    
    // Emergency contact validation
    if (!formData.emergencyContact.name.trim()) {
      newErrors['emergencyContact.name'] = 'Emergency contact name is required';
    }
    if (!formData.emergencyContact.phone.trim()) {
      newErrors['emergencyContact.phone'] = 'Emergency contact phone is required';
    }
    if (!formData.emergencyContact.relationship.trim()) {
      newErrors['emergencyContact.relationship'] = 'Relationship is required';
    }
    
    // Payment validation
    if (formData.paymentMethod === 'credit') {
      if (!formData.cardNumber.replace(/\s/g, '')) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Please enter a valid 16-digit card number';
      }
      
      if (!formData.cardExpiry) {
        newErrors.cardExpiry = 'Card expiry is required';
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.cardExpiry)) {
        newErrors.cardExpiry = 'Please enter expiry in MM/YY format';
      }
      
      if (!formData.cardCvv) {
        newErrors.cardCvv = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(formData.cardCvv)) {
        newErrors.cardCvv = 'Please enter a valid 3-4 digit CVV';
      }
      
      if (!formData.cardName.trim()) {
        newErrors.cardName = 'Cardholder name is required';
      }
      
      // Billing address validation
      if (!formData.billingAddress.street.trim()) {
        newErrors['billingAddress.street'] = 'Street address is required';
      }
      if (!formData.billingAddress.city.trim()) {
        newErrors['billingAddress.city'] = 'City is required';
      }
      if (!formData.billingAddress.zipCode.trim()) {
        newErrors['billingAddress.zipCode'] = 'ZIP code is required';
      }
      if (!formData.billingAddress.country.trim()) {
        newErrors['billingAddress.country'] = 'Country is required';
      }
    }
    
    // Terms agreement
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatCardExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
  };

  const handleCardExpiryChange = (e) => {
    const formatted = formatCardExpiry(e.target.value);
    setFormData(prev => ({ ...prev, cardExpiry: formatted }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const bookingData = {
        ...formData,
        package: pkg,
        totalAmount: pkg.price * formData.numberOfTravelers,
        bookingId: 'BK' + Date.now(),
        bookingDate: new Date().toISOString(),
        status: 'confirmed'
      };
      
      onSubmit(bookingData);
      setSubmitStatus('success');
      
      // Close form after success
      setTimeout(() => {
        onClose();
      }, 2000);
      
    } catch (error) {
      setSubmitStatus('error');
      console.error('Booking error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalAmount = pkg ? pkg.price * formData.numberOfTravelers : 0;

  return (
    <div className="booking-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="booking-modal">
        <div className="booking-header">
          <h2>Book Your Trip</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        {pkg && (
          <div className="booking-package-info">
            <img 
              src={pkg.image} 
              alt={pkg.title} 
              className="package-thumbnail"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/100x75/667eea/ffffff?text=Travel';
              }}
            />
            <div className="package-details">
              <h3>{pkg.title}</h3>
              <p>{pkg.destination} • {pkg.duration} days</p>
              <p className="package-price">${pkg.price} per person</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="booking-form">
          {/* Personal Information */}
          <section className="form-section">
            <h3><User size={20} /> Personal Information</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={errors.firstName ? 'error' : ''}
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={errors.lastName ? 'error' : ''}
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="confirmEmail">Confirm Email *</label>
                <input
                  type="email"
                  id="confirmEmail"
                  name="confirmEmail"
                  value={formData.confirmEmail}
                  onChange={handleInputChange}
                  className={errors.confirmEmail ? 'error' : ''}
                />
                {errors.confirmEmail && <span className="error-message">{errors.confirmEmail}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          </section>

          {/* Travel Details */}
          <section className="form-section">
            <h3><Calendar size={20} /> Travel Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="numberOfTravelers">Number of Travelers *</label>
                <select
                  id="numberOfTravelers"
                  name="numberOfTravelers"
                  value={formData.numberOfTravelers}
                  onChange={handleInputChange}
                  className={errors.numberOfTravelers ? 'error' : ''}
                >
                  {Array.from({ length: pkg?.maxGroupSize || 20 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i + 1 === 1 ? 'person' : 'people'}
                    </option>
                  ))}
                </select>
                {errors.numberOfTravelers && <span className="error-message">{errors.numberOfTravelers}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="travelDate">Preferred Travel Date *</label>
                <input
                  type="date"
                  id="travelDate"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleInputChange}
                  className={errors.travelDate ? 'error' : ''}
                />
                {errors.travelDate && <span className="error-message">{errors.travelDate}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="specialRequests">Special Requests (Optional)</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleInputChange}
                rows="3"
                placeholder="Dietary restrictions, accessibility needs, etc."
              />
            </div>
          </section>

          {/* Emergency Contact */}
          <section className="form-section">
            <h3><Phone size={20} /> Emergency Contact</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="emergencyContact.name">Contact Name *</label>
                <input
                  type="text"
                  id="emergencyContact.name"
                  name="emergencyContact.name"
                  value={formData.emergencyContact.name}
                  onChange={handleInputChange}
                  className={errors['emergencyContact.name'] ? 'error' : ''}
                />
                {errors['emergencyContact.name'] && <span className="error-message">{errors['emergencyContact.name']}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="emergencyContact.phone">Contact Phone *</label>
                <input
                  type="tel"
                  id="emergencyContact.phone"
                  name="emergencyContact.phone"
                  value={formData.emergencyContact.phone}
                  onChange={handleInputChange}
                  className={errors['emergencyContact.phone'] ? 'error' : ''}
                />
                {errors['emergencyContact.phone'] && <span className="error-message">{errors['emergencyContact.phone']}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="emergencyContact.relationship">Relationship *</label>
              <select
                id="emergencyContact.relationship"
                name="emergencyContact.relationship"
                value={formData.emergencyContact.relationship}
                onChange={handleInputChange}
                className={errors['emergencyContact.relationship'] ? 'error' : ''}
              >
                <option value="">Select relationship</option>
                <option value="spouse">Spouse</option>
                <option value="parent">Parent</option>
                <option value="sibling">Sibling</option>
                <option value="child">Child</option>
                <option value="friend">Friend</option>
                <option value="other">Other</option>
              </select>
              {errors['emergencyContact.relationship'] && <span className="error-message">{errors['emergencyContact.relationship']}</span>}
            </div>
          </section>

          {/* Payment Information */}
          <section className="form-section">
            <h3><CreditCard size={20} /> Payment Information</h3>
            
            <div className="payment-method">
              <label>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="credit"
                  checked={formData.paymentMethod === 'credit'}
                  onChange={handleInputChange}
                />
                Credit Card
              </label>
            </div>

            {formData.paymentMethod === 'credit' && (
              <>
                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number *</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleCardNumberChange}
                    maxLength="19"
                    placeholder="1234 5678 9012 3456"
                    className={errors.cardNumber ? 'error' : ''}
                  />
                  {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cardExpiry">Expiry Date *</label>
                    <input
                      type="text"
                      id="cardExpiry"
                      name="cardExpiry"
                      value={formData.cardExpiry}
                      onChange={handleCardExpiryChange}
                      maxLength="5"
                      placeholder="MM/YY"
                      className={errors.cardExpiry ? 'error' : ''}
                    />
                    {errors.cardExpiry && <span className="error-message">{errors.cardExpiry}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="cardCvv">CVV *</label>
                    <input
                      type="text"
                      id="cardCvv"
                      name="cardCvv"
                      value={formData.cardCvv}
                      onChange={handleInputChange}
                      maxLength="4"
                      placeholder="123"
                      className={errors.cardCvv ? 'error' : ''}
                    />
                    {errors.cardCvv && <span className="error-message">{errors.cardCvv}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="cardName">Cardholder Name *</label>
                  <input
                    type="text"
                    id="cardName"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleInputChange}
                    className={errors.cardName ? 'error' : ''}
                  />
                  {errors.cardName && <span className="error-message">{errors.cardName}</span>}
                </div>

                <h4>Billing Address</h4>
                <div className="form-group">
                  <label htmlFor="billingAddress.street">Street Address *</label>
                  <input
                    type="text"
                    id="billingAddress.street"
                    name="billingAddress.street"
                    value={formData.billingAddress.street}
                    onChange={handleInputChange}
                    className={errors['billingAddress.street'] ? 'error' : ''}
                  />
                  {errors['billingAddress.street'] && <span className="error-message">{errors['billingAddress.street']}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="billingAddress.city">City *</label>
                    <input
                      type="text"
                      id="billingAddress.city"
                      name="billingAddress.city"
                      value={formData.billingAddress.city}
                      onChange={handleInputChange}
                      className={errors['billingAddress.city'] ? 'error' : ''}
                    />
                    {errors['billingAddress.city'] && <span className="error-message">{errors['billingAddress.city']}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="billingAddress.state">State/Province</label>
                    <input
                      type="text"
                      id="billingAddress.state"
                      name="billingAddress.state"
                      value={formData.billingAddress.state}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="billingAddress.zipCode">ZIP/Postal Code *</label>
                    <input
                      type="text"
                      id="billingAddress.zipCode"
                      name="billingAddress.zipCode"
                      value={formData.billingAddress.zipCode}
                      onChange={handleInputChange}
                      className={errors['billingAddress.zipCode'] ? 'error' : ''}
                    />
                    {errors['billingAddress.zipCode'] && <span className="error-message">{errors['billingAddress.zipCode']}</span>}
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="billingAddress.country">Country *</label>
                    <select
                      id="billingAddress.country"
                      name="billingAddress.country"
                      value={formData.billingAddress.country}
                      onChange={handleInputChange}
                      className={errors['billingAddress.country'] ? 'error' : ''}
                    >
                      <option value="">Select country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="IT">Italy</option>
                      <option value="ES">Spain</option>
                      <option value="NL">Netherlands</option>
                      <option value="other">Other</option>
                    </select>
                    {errors['billingAddress.country'] && <span className="error-message">{errors['billingAddress.country']}</span>}
                  </div>
                </div>
              </>
            )}
          </section>

          {/* Order Summary */}
          <section className="form-section">
            <h3>Order Summary</h3>
            <div className="order-summary">
              <div className="summary-line">
                <span>Package Price:</span>
                <span>${pkg?.price} × {formData.numberOfTravelers}</span>
              </div>
              <div className="summary-line total">
                <span>Total Amount:</span>
                <span>${totalAmount}</span>
              </div>
            </div>
          </section>

          {/* Terms and Conditions */}
          <section className="form-section">
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  className={errors.agreeTerms ? 'error' : ''}
                />
                <span className="checkmark"></span>
                I agree to the <a href="/terms" target="_blank">Terms and Conditions</a> and <a href="/privacy" target="_blank">Privacy Policy</a> *
              </label>
              {errors.agreeTerms && <span className="error-message">{errors.agreeTerms}</span>}
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="subscribeNewsletter"
                  checked={formData.subscribeNewsletter}
                  onChange={handleInputChange}
                />
                <span className="checkmark"></span>
                Subscribe to our newsletter for travel deals and updates
              </label>
            </div>
          </section>

          {/* Submit Status */}
          {submitStatus && (
            <div className={`submit-status ${submitStatus}`}>
              {submitStatus === 'success' ? (
                <>
                  <CheckCircle size={20} />
                  <span>Booking confirmed! You will receive a confirmation email shortly.</span>
                </>
              ) : (
                <>
                  <AlertCircle size={20} />
                  <span>There was an error processing your booking. Please try again.</span>
                </>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : `Complete Booking - $${totalAmount}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
