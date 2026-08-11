import React from 'react';
import SubHeaderBanner from '../components/SubHeaderBanner';
import FeatureGuarantees from '../components/FeatureGuarantees';
import SingleProductCard from '../components/SingleProductCard';
import { productItemsList } from '../data/productData';

const ShopPage = () => {
  // Multiply products to show a full shop grid
  const fullShopProducts = [...productItemsList, ...productItemsList];

  return (
    <div className="shop-page-container">
      {/* 1. Page Header Banner */}
      <SubHeaderBanner pageTitle="Shop" currentPageName="Shop" />

      {/* 2. Filter Bar Toolbar */}
      <div className="shop-filter-bar-wrapper">
        <div className="filter-left-controls">
          <button className="filter-button-item">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filter
          </button>

          <span className="filter-results-count">
            Showing 1–16 of 32 results
          </span>
        </div>

        <div className="filter-right-controls">
          <label className="filter-select-label">
            Show
            <select className="filter-select-dropdown" defaultValue="16">
              <option value="8">8</option>
              <option value="16">16</option>
              <option value="32">32</option>
            </select>
          </label>

          <label className="filter-select-label">
            Short by
            <select className="filter-select-dropdown" defaultValue="Default">
              <option value="Default">Default</option>
              <option value="PriceLowHigh">Price: Low to High</option>
              <option value="PriceHighLow">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {/* 3. Product Catalog Grid */}
      <div className="shop-products-main-container">
        <div className="products-cards-grid">
          {fullShopProducts.map((product, index) => (
            <SingleProductCard key={`${product.id}-${index}`} product={product} />
          ))}
        </div>

        {/* 4. Pagination */}
        <div className="pagination-buttons-row">
          <button className="page-num-button active-page">1</button>
          <button className="page-num-button">2</button>
          <button className="page-num-button">3</button>
          <button className="page-num-button next-btn">Next</button>
        </div>
      </div>

      {/* 5. Guarantees Banner */}
      <FeatureGuarantees />
    </div>
  );
};

export default ShopPage;
