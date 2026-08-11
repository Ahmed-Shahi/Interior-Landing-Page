import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SubHeaderBanner from '../components/SubHeaderBanner';
import FeatureGuarantees from '../components/FeatureGuarantees';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Asgaard sofa",
      price: 250000,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80"
    }
  ]);

  const handleQuantityChange = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(
      cartItems.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="cart-page-container">
      {/* 1. SubHeaderBanner */}
      <SubHeaderBanner pageTitle="Cart" currentPageName="Cart" />

      {/* 2. Cart Content Section */}
      <div className="cart-page-content-wrapper">
        {/* Left Cart Table */}
        <div className="cart-table-wrapper">
          <table className="cart-table-container">
            <thead className="cart-table-head">
              <tr>
                <th className="cart-th"></th>
                <th className="cart-th">Product</th>
                <th className="cart-th">Price</th>
                <th className="cart-th">Quantity</th>
                <th className="cart-th">Subtotal</th>
                <th className="cart-th"></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '3rem 0', color: '#9F9F9F' }}>
                    Your cart is currently empty.
                  </td>
                </tr>
              ) : (
                cartItems.map((item) => (
                  <tr key={item.id} className="cart-tr-item">
                    <td className="cart-td">
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                    </td>
                    <td className="cart-td cart-product-title">{item.name}</td>
                    <td className="cart-td">Rs. {item.price.toLocaleString()}.00</td>
                    <td className="cart-td">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                        className="cart-quantity-input"
                      />
                    </td>
                    <td className="cart-td" style={{ fontWeight: 600 }}>
                      Rs. {(item.price * item.quantity).toLocaleString()}.00
                    </td>
                    <td className="cart-td">
                      <button
                        className="cart-delete-icon-btn"
                        onClick={() => handleRemoveItem(item.id)}
                        title="Remove item"
                      >
                        <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Right Cart Totals Box */}
        <div className="cart-totals-summary-box">
          <h2 className="totals-box-title">Cart Totals</h2>

          <div className="totals-row-item">
            <span>Subtotal</span>
            <span style={{ color: '#9F9F9F' }}>Rs. {subtotal.toLocaleString()}.00</span>
          </div>

          <div className="totals-row-item total-bold">
            <span>Total</span>
            <span>Rs. {subtotal.toLocaleString()}.00</span>
          </div>

          <Link to="/checkout" className="checkout-link-button">
            Check Out
          </Link>
        </div>
      </div>

      {/* 3. Feature Guarantees */}
      <FeatureGuarantees />
    </div>
  );
};

export default CartPage;
