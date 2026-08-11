import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

const SubHeaderBanner = ({ pageTitle, currentPageName }) => {
  return (
    <div className="page-top-banner-wrapper">
      <h1 className="banner-title-text">{pageTitle}</h1>
      <nav className="breadcrumbs-trail-navigation">
        <Link to="/" className="breadcrumb-home-link">Home</Link>
        <span className="breadcrumb-arrow-separator">&gt;</span>
        <span className="breadcrumb-current-page">{currentPageName || pageTitle}</span>
      </nav>
    </div>
  );
};

export default SubHeaderBanner;
