import React from "react";
import Slider from "react-slick";
import slider_img_1 from "../../assets/productSliderImages/slider_img_1.png";
import slider_img_2 from "../../assets/productSliderImages/slider_img_2.png";
import slider_img_3 from "../../assets/productSliderImages/slider_img_3.png";
import slider_img_4 from "../../assets/productSliderImages/slider_img_4.png";

import "./productSlider.style.scss";

const ProductSliderComponent = () => {
  const settings = {
    dots: false,
    infinite: false,
    speed: 800,
    slidesToShow: window.innerWidth <= 768 ? 1 : 4,
    slidesToScroll: 1,
    arrows: false,
    // Smooth scrolling improvements
    cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    swipeToSlide: true,
    touchThreshold: 10,
    swipeEvent: true,
    // Performance optimizations
    lazyLoad: "ondemand",
    adaptiveHeight: true,
    // Smooth edge behavior
    edgeFriction: 0.15,
    // Better touch support
    touchMove: true,
    // Smooth slide transitions
    slide: "div",
    rtl: false,
    // Enhanced accessibility
    accessibility: true,
    focusOnSelect: false,
    // Smooth infinite scroll feel
    centerMode: false,
    centerPadding: "0px",
  };

  return (
    <>
      <div className="Product_slider_container">
        <h1 className="Heading">
          <span className="heading-featured">Featured</span>{" "}
          <span className="heading-products">Products</span>
        </h1>
        <div className="slider-container">
          <Slider {...settings}>
            <div className="Slider_img_wrapper">
              <div className="product-badge new-badge">New</div>
              <div className="Img_wrapper">
                <img src={slider_img_1} alt="slider_img_1.png" loading="lazy" />
                <div className="hover-overlay">
                  <button className="quick-view-btn">Quick View</button>
                </div>
              </div>
              <div className="Details_wrapper">
                <div className="Brand_name">3M</div>
                <div className="Product_title">Bump Cap</div>
              </div>
            </div>
            <div className="Slider_img_wrapper">
              <div className="product-badge bestseller-badge">Bestseller</div>
              <div className="Img_wrapper">
                <img src={slider_img_2} alt="slider_img_2.png" loading="lazy" />
                <div className="hover-overlay">
                  <button className="quick-view-btn">Quick View</button>
                </div>
              </div>
              <div className="Details_wrapper">
                <div className="Brand_name">KARAM</div>
                <div className="Product_title">Hear Muff - High dB</div>
              </div>
            </div>
            <div className="Slider_img_wrapper">
              <div className="product-badge new-badge">New</div>
              <div className="Img_wrapper">
                <img src={slider_img_3} alt="slider_img_3.png" loading="lazy" />
                <div className="hover-overlay">
                  <button className="quick-view-btn">Quick View</button>
                </div>
              </div>
              <div className="Details_wrapper">
                <div className="Brand_name">JCB</div>
                <div className="Product_title">
                  Holton Honey Nubuck Safety Boot
                </div>
              </div>
            </div>
            <div className="Slider_img_wrapper">
              <div className="product-badge bestseller-badge">Bestseller</div>
              <div className="Img_wrapper">
                <img src={slider_img_4} alt="slider_img_4.png" loading="lazy" />
                <div className="hover-overlay">
                  <button className="quick-view-btn">Quick View</button>
                </div>
              </div>
              <div className="Details_wrapper">
                <div className="Brand_name">ZAIN SAFETY</div>
                <div className="Product_title">
                  ZM Dexter 82333 Sporty Safety Shoe
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </div>
    </>
  );
};

export default ProductSliderComponent;