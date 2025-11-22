import React, { useState, useEffect } from "react";
import "./brandCarousel.style.scss";
import { brandBannerData } from "./__Mock__data";

const BrandCarouselComponent = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile
  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // For mobile, show fewer brands for better performance
  const mobileSlicedBrands = brandBannerData.slice(0, Math.min(8, brandBannerData.length));
  
  // Triple the array for smooth infinite scroll
  const extendedBrands = isMobile 
    ? [...mobileSlicedBrands, ...mobileSlicedBrands, ...mobileSlicedBrands]
    : [...brandBannerData, ...brandBannerData, ...brandBannerData];

  const handleMouseEnter = () => {
    if (!isMobile) setIsPaused(true);
  };
  
  const handleMouseLeave = () => {
    if (!isMobile) setIsPaused(false);
  };

  return (
    <div className="Brand_carousel_wrapper">
      {/* Header Section */}
      <div className="carousel-header">
        <h2 className="carousel-title">TOP BRANDS</h2>
      </div>

      {/* Marquee */}
      <div 
        className={`marquee ${isPaused ? 'paused' : ''} ${isMobile ? 'speed-fast' : 'speed-normal'}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="marquee-content">
          <ul className="list-inline">
            {extendedBrands.map((res, index) => (
              <li key={`${res.id}-${index}`} className="brand-item">
                <div className="brand-image-container">
                  <img 
                    src={res.imgSrc}
                    alt={`${res.name || `Brand ${res.id}`} logo`}
                    loading="lazy"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BrandCarouselComponent;