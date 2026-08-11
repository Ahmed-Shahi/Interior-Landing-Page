import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import MainNavbar from './components/MainNavbar';
import MainFooter from './components/MainFooter';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import SingleProductPage from './pages/SingleProductPage';
import ComparisonPage from './pages/ComparisonPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ContactPage from './pages/ContactPage';

import './styles/pages.css';

// Scroll to top helper on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="main-app-container">
        <MainNavbar />
        <main className="page-main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product" element={<SingleProductPage />} />
            <Route path="/compare" element={<ComparisonPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <MainFooter />
      </div>
    </Router>
  );
}

export default App;
