import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const MainFooter = () => {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to Furniro newsletter!');
  };

  return (
    <footer className="site-main-footer">
      <div className="footer-top-columns-wrapper">
        {/* Column 1: Brand details */}
        <div>
          <h2 className="footer-brand-title">Funiro.</h2>
          <p className="footer-address-text">
            400 University Drive Suite 200 Coral Gables,<br />
            FL 33134 USA
          </p>
        </div>

        {/* Column 2: Navigation Links */}
        <div>
          <h4 className="footer-column-heading">Links</h4>
          <ul className="footer-nav-list">
            <li><Link to="/" className="footer-list-link">Home</Link></li>
            <li><Link to="/shop" className="footer-list-link">Shop</Link></li>
            <li><Link to="/product" className="footer-list-link">About</Link></li>
            <li><Link to="/contact" className="footer-list-link">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Help / Policies */}
        <div>
          <h4 className="footer-column-heading">Help</h4>
          <ul className="footer-nav-list">
            <li><Link to="/checkout" className="footer-list-link">Payment Options</Link></li>
            <li><Link to="/shop" className="footer-list-link">Returns</Link></li>
            <li><Link to="/contact" className="footer-list-link">Privacy Policies</Link></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="footer-column-heading">Newsletter</h4>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-input-box-wrapper">
            <input
              type="email"
              placeholder="Enter Your Email Address"
              className="email-subscription-input"
              required
            />
            <button type="submit" className="subscribe-submit-button">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      <hr className="footer-divider-line" />

      <p className="footer-copyright-note">
        2023 furino. All rights reserved
      </p>
    </footer>
  );
};

export default MainFooter;
