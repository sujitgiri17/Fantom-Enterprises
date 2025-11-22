import Slider from "react-slick";
import TrustCountComponent from "../trustCount/trustCount.component";
import { bannerArrowSVG } from "../../utils/svg";

import "./banner.style.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { bannerData } from "./__Mock__data";

const BannerComponent = () => {
  const handleDiscoverClick = () => {
    const aboutSection = document.getElementById("about-us");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="BannerSlider_container" id="hero-banner">
        <div className="BannerSlider_wrapper">
          <div id="react-slick">
            <Slider
              autoplay
              autoplaySpeed={1500}
              dots
              arrows={false}
              infinite
              speed={2000}
              cssEase="ease-in-out"
            >
              {bannerData.map((res) => (
                <div key={res.id} className="Image_wrapper">
                  <img
                    src={res.imgSrc}
                    alt={`banner_${res.id}.png`}
                    loading="lazy"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>

        <div className="Banner_text_wrapper">
          <p className="Main_text">
            Your Trusted Partner for Industrial Supplies & MRO Solutions
          </p>
          <p className="Sub_text">
            Providing a wide range of quality products, exceptional service,
            and timely delivery to keep your business running smoothly.
          </p>
          <button onClick={handleDiscoverClick}>Discover Now</button>
        </div>
      </div>

      <TrustCountComponent />
    </>
  );
};

export default BannerComponent;
