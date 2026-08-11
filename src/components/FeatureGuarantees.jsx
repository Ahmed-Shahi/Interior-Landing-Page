import React from 'react';
import '../styles/components.css';

const FeatureGuarantees = () => {
  return (
    <div className="guarantee-banner-container">
      {/* 1. High Quality */}
      <div className="feature-guarantee-box">
        <svg className="guarantee-gold-icon" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
        <div>
          <h4 className="guarantee-title-main">High Quality</h4>
          <p className="guarantee-subtitle-text">crafted from top materials</p>
        </div>
      </div>

      {/* 2. Warranty Protection */}
      <div className="feature-guarantee-box">
        <svg className="guarantee-gold-icon" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <div>
          <h4 className="guarantee-title-main">Warranty Protection</h4>
          <p className="guarantee-subtitle-text">Over 2 years</p>
        </div>
      </div>

      {/* 3. Free Shipping */}
      <div className="feature-guarantee-box">
        <svg className="guarantee-gold-icon" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
        <div>
          <h4 className="guarantee-title-main">Free Shipping</h4>
          <p className="guarantee-subtitle-text">Order over 150 $</p>
        </div>
      </div>

      {/* 4. 24 / 7 Support */}
      <div className="feature-guarantee-box">
        <svg className="guarantee-gold-icon" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        <div>
          <h4 className="guarantee-title-main">24 / 7 Support</h4>
          <p className="guarantee-subtitle-text">Dedicated support</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureGuarantees;
