import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SingleProductCard from '../components/SingleProductCard';
import { singleProductDetailsData, productItemsList } from '../data/productData';

const SingleProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(singleProductDetailsData.images[0]);
  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState(singleProductDetailsData.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="single-product-page-container">
      {/* 1. Breadcrumb Navigation Bar */}
      <div className="product-breadcrumb-bar">
        <Link to="/" className="breadcrumb-home-link">Home</Link>
        <span className="breadcrumb-arrow-separator">&gt;</span>
        <Link to="/shop" className="breadcrumb-home-link">Shop</Link>
        <span className="breadcrumb-divider">|</span>
        <span className="breadcrumb-current-page">{singleProductDetailsData.name}</span>
      </div>

      {/* 2. Main Product Details Section */}
      <div className="single-product-top-grid">
        {/* Left Image Gallery */}
        <div className="product-gallery-wrapper">
          <div className="thumbnail-list-col">
            {singleProductDetailsData.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx}`}
                className={`thumb-image-box ${selectedImage === img ? 'selected-thumb' : ''}`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>

          <div className="main-featured-image-box">
            <img src={selectedImage} alt={singleProductDetailsData.name} className="main-featured-img" />
          </div>
        </div>

        {/* Right Info Column */}
        <div className="single-product-info-col">
          <h1 className="single-product-title">{singleProductDetailsData.name}</h1>
          <p className="single-product-price">{singleProductDetailsData.price}</p>

          <div className="rating-stars-row">
            <span className="stars-gold">★★★★★</span>
            <span className="review-count-text">{singleProductDetailsData.reviewCount} Customer Reviews</span>
          </div>

          <p className="single-product-desc-para">
            {singleProductDetailsData.description}
          </p>

          {/* Size Picker */}
          <p className="selector-heading">Size</p>
          <div className="sizes-options-row">
            {singleProductDetailsData.sizes.map((size) => (
              <button
                key={size}
                className={`size-pill-btn ${selectedSize === size ? 'active-size' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Color Picker */}
          <p className="selector-heading">Color</p>
          <div className="colors-options-row">
            {singleProductDetailsData.colors.map((color) => (
              <button
                key={color}
                className="color-dot-btn"
                style={{
                  backgroundColor: color,
                  outline: selectedColor === color ? '2px solid #000' : 'none',
                  outlineOffset: '2px'
                }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>

          {/* Action Row */}
          <div className="single-product-actions-row">
            <div className="quantity-counter-box">
              <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>

            <Link to="/cart" className="add-to-cart-large-btn">
              Add To Cart
            </Link>

            <Link to="/compare" className="add-to-cart-large-btn">
              + Compare
            </Link>
          </div>

          <hr className="meta-divider" />

          {/* Meta Info */}
          <div className="product-meta-list">
            <p><span className="meta-label">SKU</span>: {singleProductDetailsData.sku}</p>
            <p><span className="meta-label">Category</span>: {singleProductDetailsData.category}</p>
            <p><span className="meta-label">Tags</span>: {singleProductDetailsData.tags.join(', ')}</p>
            <p><span className="meta-label">Share</span>: Facebook, LinkedIn, Twitter</p>
          </div>
        </div>
      </div>

      {/* 3. Product Tabs Section */}
      <div className="product-tabs-section">
        <div className="tabs-headers-row">
          <h3
            className={`tab-header-title ${activeTab === 'description' ? 'active-tab' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </h3>
          <h3
            className={`tab-header-title ${activeTab === 'additional' ? 'active-tab' : ''}`}
            onClick={() => setActiveTab('additional')}
          >
            Additional Information
          </h3>
          <h3
            className={`tab-header-title ${activeTab === 'reviews' ? 'active-tab' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews [{singleProductDetailsData.reviewCount}]
          </h3>
        </div>

        <div className="tab-content-body">
          {activeTab === 'description' && (
            <>
              <p>
                Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.
              </p>
              <p>
                Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced.
              </p>
              <div className="tab-showcase-images-grid">
                <div className="showcase-img-box">
                  <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80" alt="Showcase 1" className="showcase-img" />
                </div>
                <div className="showcase-img-box">
                  <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80" alt="Showcase 2" className="showcase-img" />
                </div>
              </div>
            </>
          )}

          {activeTab === 'additional' && (
            <p>
              Weight: 45 KG. Dimensions: 265.32 x 76 x 167.76 cm. Materials: Solid Wood, Premium Fabric, High-density Foam Cushioning.
            </p>
          )}

          {activeTab === 'reviews' && (
            <p>
              Customer Ratings: 5.0 out of 5 stars based on 5 verified buyer reviews. "Extremely comfortable and stylish sofa for modern living rooms!"
            </p>
          )}
        </div>
      </div>

      {/* 4. Related Products Grid */}
      <div className="our-products-section" style={{ borderTop: '1px solid #D9D9D9' }}>
        <h2 className="section-primary-heading">Related Products</h2>
        <div className="products-cards-grid">
          {productItemsList.slice(0, 4).map((product) => (
            <SingleProductCard key={product.id} product={product} />
          ))}
        </div>
        <Link to="/shop" className="show-more-button-outline">
          Show More
        </Link>
      </div>
    </div>
  );
};

export default SingleProductPage;
