import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/navbar.css';

const MainNavbar = () => {
  const location = useLocation();

  const isCurrentPage = (path) => location.pathname === path;

  return (
    <header className="top-header-navigation">
      <Link to="/" className="brand-logo-area">
        <svg className="logo-gold-icon" viewBox="0 0 50 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="25,2 45,30 5,30" fill="#B88E2F" />
          <circle cx="25" cy="18" r="7" fill="#FFF3E3" />
        </svg>
        <span className="brand-logo-text">Furniro</span>
      </Link>

      <ul className="header-menu-container">
        <li>
          <Link to="/" className={`menu-nav-link ${isCurrentPage('/') ? 'active-link' : ''}`}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/shop" className={`menu-nav-link ${isCurrentPage('/shop') ? 'active-link' : ''}`}>
            Shop
          </Link>
        </li>
        <li>
          <Link to="/product" className={`menu-nav-link ${isCurrentPage('/product') ? 'active-link' : ''}`}>
            Single Product
          </Link>
        </li>
        <li>
          <Link to="/compare" className={`menu-nav-link ${isCurrentPage('/compare') ? 'active-link' : ''}`}>
            Comparison
          </Link>
        </li>
        <li>
          <Link to="/contact" className={`menu-nav-link ${isCurrentPage('/contact') ? 'active-link' : ''}`}>
            Contact
          </Link>
        </li>
      </ul>

      <div className="header-icons-area">
        {/* Profile User Icon */}
        <Link to="/contact" className="icon-button-item" title="Account">
          <svg className="header-svg-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </Link>

        {/* Search Icon */}
        <Link to="/shop" className="icon-button-item" title="Search">
          <svg className="header-svg-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </Link>

        {/* Wishlist / Favorite Icon */}
        <Link to="/shop" className="icon-button-item" title="Wishlist">
          <svg className="header-svg-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </Link>

        {/* Cart Icon */}
        <Link to="/cart" className="icon-button-item" title="Cart">
          <svg className="header-svg-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="cart-count-badge">1</span>
        </Link>
      </div>
    </header>
  );
};

export default MainNavbar;
