import React, { useState } from 'react';
import SubHeaderBanner from '../components/SubHeaderBanner';
import FeatureGuarantees from '../components/FeatureGuarantees';

const ContactPage = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <div className="contact-page-container">
      {/* 1. SubHeaderBanner */}
      <SubHeaderBanner pageTitle="Contact" currentPageName="Contact" />

      {/* 2. Intro Section */}
      <div className="contact-header-intro">
        <h2 className="section-primary-heading">Get In Touch With Us</h2>
        <p className="section-secondary-text" style={{ maxWidth: '640px', margin: '0 auto' }}>
          For More Information About Our Product & Services. Please Feel Free To Drop Us An Email. Our Staff Always There To Help You Out. Do Not Hesitate!
        </p>
      </div>

      {/* 3. Main Contact Info & Form Grid */}
      <div className="contact-main-grid">
        {/* Left Column: Info List */}
        <div className="contact-info-list">
          {/* Address */}
          <div className="contact-info-item">
            <svg className="contact-icon-gold" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <div>
              <h3 className="contact-item-title">Address</h3>
              <p className="contact-item-text">
                236 5th SE Avenue, New York NY10000, United States
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="contact-info-item">
            <svg className="contact-icon-gold" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            <div>
              <h3 className="contact-item-title">Phone</h3>
              <p className="contact-item-text">
                Mobile: +(84) 546-6789<br />
                Hotline: +(84) 456-6789
              </p>
            </div>
          </div>

          {/* Working Time */}
          <div className="contact-info-item">
            <svg className="contact-icon-gold" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
            </svg>
            <div>
              <h3 className="contact-item-title">Working Time</h3>
              <p className="contact-item-text">
                Monday-Friday: 9:00 - 22:00<br />
                Saturday-Sunday: 9:00 - 21:00
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <form onSubmit={handleSubmit} className="contact-form-box">
          {formSubmitted && (
            <div style={{ backgroundColor: '#FAF4EF', border: '1px solid #B88E2F', color: '#B88E2F', padding: '1rem', borderRadius: '5px' }}>
              Thank you! Your message has been sent successfully.
            </div>
          )}

          <div className="form-field-group">
            <label className="form-field-label">Your name</label>
            <input type="text" className="form-input-text" placeholder="Abc" required />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Email address</label>
            <input type="email" className="form-input-text" placeholder="Abc@def.com" required />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Subject</label>
            <input type="text" className="form-input-text" placeholder="This is an optional" />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Message</label>
            <textarea className="form-input-text" rows="5" placeholder="Hi! I’d like to ask about..." required></textarea>
          </div>

          <button type="submit" className="contact-submit-btn">
            Submit
          </button>
        </form>
      </div>

      {/* 4. Feature Guarantees */}
      <FeatureGuarantees />
    </div>
  );
};

export default ContactPage;
