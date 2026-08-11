import React from 'react';
import { Link } from 'react-router-dom';
import SubHeaderBanner from '../components/SubHeaderBanner';
import FeatureGuarantees from '../components/FeatureGuarantees';
import { comparisonSpecsData } from '../data/productData';

const ComparisonPage = () => {
  return (
    <div className="comparison-page-container">
      {/* 1. SubHeaderBanner */}
      <SubHeaderBanner pageTitle="Product Comparison" currentPageName="Comparison" />

      {/* 2. Comparison Matrix Section */}
      <div className="comparison-table-wrapper">
        {/* Top Header Row */}
        <div className="comparison-grid-header">
          <div className="comparison-intro-box">
            <h3>Go to Shop to add more products</h3>
            <Link to="/shop" className="add-more-shop-link">View More</Link>
          </div>

          {/* Product 1 */}
          <div className="compare-product-top-card">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80"
              alt="Asgaard Sofa"
              className="compare-card-img"
            />
            <h4 className="compare-prod-name">Asgaard Sofa</h4>
            <p className="compare-prod-price">Rs. 250,000.00</p>
            <div className="rating-stars-row" style={{ marginBottom: '1rem' }}>
              <span className="stars-gold">★★★★☆</span>
              <span style={{ fontSize: '0.85rem', color: '#9F9F9F' }}>4.7</span>
            </div>
            <Link to="/cart" className="add-to-cart-overlay-button" style={{ display: 'inline-block', textAlign: 'center' }}>
              Add To Cart
            </Link>
          </div>

          {/* Product 2 */}
          <div className="compare-product-top-card">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80"
              alt="Outdoor Sofa Set"
              className="compare-card-img"
            />
            <h4 className="compare-prod-name">Outdoor Sofa Set</h4>
            <p className="compare-prod-price">Rs. 224,000.00</p>
            <div className="rating-stars-row" style={{ marginBottom: '1rem' }}>
              <span className="stars-gold">★★★★☆</span>
              <span style={{ fontSize: '0.85rem', color: '#9F9F9F' }}>4.2</span>
            </div>
            <Link to="/cart" className="add-to-cart-overlay-button" style={{ display: 'inline-block', textAlign: 'center' }}>
              Add To Cart
            </Link>
          </div>

          {/* Product Selector Box */}
          <div className="comparison-intro-box">
            <h3>Add A Product</h3>
            <select className="filter-select-dropdown" style={{ width: '100%', padding: '0.85rem' }} defaultValue="">
              <option value="" disabled>Choose a product</option>
              <option value="syltherine">Syltherine</option>
              <option value="leviosa">Leviosa</option>
              <option value="lolito">Lolito</option>
            </select>
          </div>
        </div>

        {/* Spec Sections */}
        {comparisonSpecsData.map((section, sIdx) => (
          <div key={sIdx}>
            <h3 className="spec-category-section-title">{section.sectionTitle}</h3>
            {section.specs.map((spec, rIdx) => (
              <div key={rIdx} className="spec-row-grid">
                <div className="spec-label-col">{spec.label}</div>
                <div className="spec-val-col">{spec.prod1}</div>
                <div className="spec-val-col">{spec.prod2}</div>
                <div className="spec-val-col">-</div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 3. Guarantees Banner */}
      <FeatureGuarantees />
    </div>
  );
};

export default ComparisonPage;
