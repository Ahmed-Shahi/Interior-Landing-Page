import React from 'react';
import { Link } from 'react-router-dom';
import SingleProductCard from '../components/SingleProductCard';
import { productItemsList } from '../data/productData';

const HomePage = () => {
  return (
    <div className="home-page-container">
      {/* 1. Hero Section */}
      <section className="home-hero-banner">
        <div className="hero-gold-card-overlay">
          <p className="hero-subtitle-tag">New Arrival</p>
          <h1 className="hero-main-title">
            Discover Our<br />New Collection
          </h1>
          <p className="hero-description-paragraph">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
          </p>
          <Link to="/shop" className="hero-buy-action-button">
            BUY NOW
          </Link>
        </div>
      </section>

      {/* 2. Browse The Range Section */}
      <section className="browse-range-section">
        <h2 className="section-primary-heading">Browse The Range</h2>
        <p className="section-secondary-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <div className="range-cards-row">
          {/* Dining */}
          <div className="range-category-card">
            <div className="range-card-img-box">
              <img
                src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80"
                alt="Dining"
                className="range-card-img"
              />
            </div>
            <h3 className="range-card-title">Dining</h3>
          </div>

          {/* Living */}
          <div className="range-category-card">
            <div className="range-card-img-box">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
                alt="Living"
                className="range-card-img"
              />
            </div>
            <h3 className="range-card-title">Living</h3>
          </div>

          {/* Bedroom */}
          <div className="range-category-card">
            <div className="range-card-img-box">
              <img
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80"
                alt="Bedroom"
                className="range-card-img"
              />
            </div>
            <h3 className="range-card-title">Bedroom</h3>
          </div>
        </div>
      </section>

      {/* 3. Our Products Section */}
      <section className="our-products-section">
        <h2 className="section-primary-heading">Our Products</h2>

        <div className="products-cards-grid">
          {productItemsList.slice(0, 8).map((product) => (
            <SingleProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link to="/shop" className="show-more-button-outline">
          Show More
        </Link>
      </section>

      {/* 4. 50+ Beautiful Rooms Inspiration Section */}
      <section className="rooms-inspiration-section">
        <div className="inspiration-text-box">
          <h2 className="inspiration-heading">
            50+ Beautiful rooms inspiration
          </h2>
          <p className="inspiration-paragraph">
            Our designer already made a lot of beautiful prototype of rooms that inspire you
          </p>
          <Link to="/shop" className="explore-more-btn">
            Explore More
          </Link>
        </div>

        <div className="inspiration-images-carousel">
          <div className="inspiration-slide-item">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
              alt="Inner Peace Bed Room"
              className="inspiration-slide-img"
            />
            <div className="slide-caption-box">
              <p className="slide-subtitle">01 — Bed Room</p>
              <h3 className="slide-title">Inner Peace</h3>
            </div>
          </div>

          <div className="inspiration-slide-item">
            <img
              src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80"
              alt="Minimalist Living"
              className="inspiration-slide-img"
            />
          </div>

          <div className="inspiration-slide-item">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
              alt="Cozy Lounge"
              className="inspiration-slide-img"
            />
          </div>
        </div>
      </section>

      {/* 5. #FuniroFurniture Section */}
      <section className="furniture-collage-section">
        <p className="section-secondary-text">Share your setup with</p>
        <h2 className="section-primary-heading">#FuniroFurniture</h2>

        <div className="collage-grid-container">
          <img src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80" alt="Collage 1" className="collage-img-item" />
          <img src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80" alt="Collage 2" className="collage-img-item" />
          <img src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" alt="Collage 3" className="collage-img-item" />
          <img src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80" alt="Collage 4" className="collage-img-item" />
        </div>
      </section>
    </div>
  );
};

export default HomePage;
