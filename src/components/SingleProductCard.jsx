import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

const SingleProductCard = ({ product }) => {
  return (
    <div className="product-card-single">
      <div className="product-image-box-wrapper">
        <img src={product.image} alt={product.name} className="product-item-img" />
        
        {product.badge && (
          <div className={`product-badge-tag ${product.badgeType}`}>
            {product.badge}
          </div>
        )}

        {/* Hover Overlay Box */}
        <div className="product-hover-overlay">
          <Link to="/cart" className="add-to-cart-overlay-button">
            Add to cart
          </Link>
          <div className="overlay-action-links-row">
            <Link to="/compare" className="action-link-item">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              Compare
            </Link>
            <Link to="/product" className="action-link-item">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Like
            </Link>
          </div>
        </div>
      </div>

      <div className="product-info-details-box">
        <h3 className="product-name-heading">{product.name}</h3>
        <p className="product-subtitle-text">{product.subtitle}</p>
        <div className="product-price-row">
          <span className="current-price-label">{product.price}</span>
          {product.oldPrice && (
            <span className="old-price-strike">{product.oldPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleProductCard;
