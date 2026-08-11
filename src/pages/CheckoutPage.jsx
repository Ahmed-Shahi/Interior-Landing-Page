import React, { useState } from 'react';
import SubHeaderBanner from '../components/SubHeaderBanner';
import FeatureGuarantees from '../components/FeatureGuarantees';

const CheckoutPage = () => {
  const [paymentMethod, setPaymentMethod] = useState('bank');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setIsOrderPlaced(true);
  };

  return (
    <div className="checkout-page-container">
      {/* 1. SubHeaderBanner */}
      <SubHeaderBanner pageTitle="Checkout" currentPageName="Checkout" />

      {/* 2. Main Checkout Form & Summary Grid */}
      <form onSubmit={handleSubmitOrder} className="checkout-page-grid">
        {/* Left Form: Billing Details */}
        <div className="billing-form-wrapper">
          <h2 className="billing-title-heading">Billing details</h2>

          <div className="form-double-fields-row">
            <div className="form-field-group">
              <label className="form-field-label">First Name</label>
              <input type="text" className="form-input-text" required defaultValue="John" />
            </div>
            <div className="form-field-group">
              <label className="form-field-label">Last Name</label>
              <input type="text" className="form-input-text" required defaultValue="Doe" />
            </div>
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Company Name (Optional)</label>
            <input type="text" className="form-input-text" />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Country / Region</label>
            <select className="form-input-text" defaultValue="Sri Lanka">
              <option value="Sri Lanka">Sri Lanka</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Street address</label>
            <input type="text" className="form-input-text" required placeholder="House number and street name" defaultValue="400 University Drive Suite 200" />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Town / City</label>
            <input type="text" className="form-input-text" required defaultValue="Colombo" />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Province</label>
            <select className="form-input-text" defaultValue="Western Province">
              <option value="Western Province">Western Province</option>
              <option value="Central Province">Central Province</option>
            </select>
          </div>

          <div className="form-field-group">
            <label className="form-field-label">ZIP code</label>
            <input type="text" className="form-input-text" required defaultValue="10000" />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Phone</label>
            <input type="tel" className="form-input-text" required defaultValue="+94 77 123 4567" />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Email address</label>
            <input type="email" className="form-input-text" required defaultValue="john.doe@example.com" />
          </div>

          <div className="form-field-group">
            <label className="form-field-label">Additional Information</label>
            <textarea className="form-input-text" rows="4" placeholder="Notes about your order, e.g. special notes for delivery."></textarea>
          </div>
        </div>

        {/* Right Column: Order Breakdown */}
        <div className="order-summary-box">
          <table className="order-items-table">
            <thead>
              <tr>
                <th style={{ fontSize: '1.5rem', fontWeight: 600 }}>Product</th>
                <th style={{ fontSize: '1.5rem', fontWeight: 600 }}>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ color: '#9F9F9F' }}>Asgaard sofa <span style={{ color: '#000', fontWeight: 600 }}>X 1</span></td>
                <td>Rs. 250,000.00</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>Subtotal</td>
                <td>Rs. 250,000.00</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500 }}>Total</td>
                <td style={{ fontSize: '1.5rem', fontWeight: 700, color: '#B88E2F' }}>Rs. 250,000.00</td>
              </tr>
            </tbody>
          </table>

          {/* Payment Method Selector */}
          <div className="payment-options-group">
            <label className="payment-radio-option">
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === 'bank'}
                onChange={() => setPaymentMethod('bank')}
              />
              Direct Bank Transfer
            </label>

            {paymentMethod === 'bank' && (
              <p className="payment-explanation-text">
                Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.
              </p>
            )}

            <label className="payment-radio-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              Cash On Delivery
            </label>

            <p className="payment-explanation-text" style={{ marginTop: '1rem' }}>
              Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our privacy policy.
            </p>
          </div>

          <button type="submit" className="place-order-submit-button">
            Place order
          </button>
        </div>
      </form>

      {/* Order Confirmation Modal */}
      {isOrderPlaced && (
        <div className="order-modal-backdrop">
          <div className="order-modal-box">
            <svg width="64" height="64" fill="none" stroke="#B88E2F" strokeWidth="2" viewBox="0 0 24 24" style={{ margin: '0 auto 1rem auto' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 style={{ margin: '0 0 0.5rem 0', color: '#333' }}>Order Placed Successfully!</h2>
            <p style={{ color: '#666', lineHeight: 1.5 }}>
              Thank you for shopping with Furniro. Your order ID is <strong>#FUR-984321</strong>.
            </p>
            <button
              className="place-order-submit-button"
              style={{ marginTop: '1.5rem', padding: '0.75rem 2.5rem' }}
              onClick={() => setIsOrderPlaced(false)}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* 3. Feature Guarantees */}
      <FeatureGuarantees />
    </div>
  );
};

export default CheckoutPage;
