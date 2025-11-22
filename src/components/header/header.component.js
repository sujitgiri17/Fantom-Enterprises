import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ProductCategories from "../product/ProductCategories";

import logo from "../../assets/logo.png";

import "./header.style.scss";

const HeaderComponent = () => {
  const location = useLocation();

  const handleScroll = (id) => {
    if (location.pathname !== "/") {
      // Navigate to home first
      window.location.href = `/#${id}`;
    } else {
      // Already on home, just smooth scroll
      const target = document.querySelector(`#${id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <div className="Header_container">
        <div className="Header_wrapper">
          <Link to={`/`} className="Left_wrapper">
            <img className="Image" src={logo} alt="logo.png" loading="lazy" />
          </Link>
          <div className="Right_side">
            {/* Home Link */}
            <Link
              to="/#hero-banner"
              className="Construction_wrapper"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("hero-banner");
              }}
            >
              <span>Home</span>
            </Link>

            {/* About Us Link */}
            <Link
              to="/#about-us"
              className="Construction_wrapper"
              onClick={(e) => {
                e.preventDefault();
                handleScroll("about-us");
              }}
            >
              <span>About Us</span>
            </Link>

            {/* Construction Resources Link */}
            <Link
              to={`/${"construction resources"}`}
              className="Construction_wrapper"
            >
              <span>Construction Resources</span>
            </Link>

            {/* Industrial Supply - Now just a simple link */}
            <Link
              to={`/${"industrial supplies"}`}
              className="Construction_wrapper"
            >
              <span>Industrial Supplies</span>
            </Link>

            {/* Contact Us */}
            <Link to={`/${"contactUs"}`} className="ContactUs_wrapper">
              <button>Contact Us</button>
            </Link>
          </div>
        </div>
      </div>

      {/* ✅ Add ProductCategories here */}
      <ProductCategories />
    </>
  );
};

export default HeaderComponent;