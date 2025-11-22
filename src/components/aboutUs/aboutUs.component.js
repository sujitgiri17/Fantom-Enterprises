import { useEffect, useRef, useState } from "react";
import aboutUs from "../../assets/aboutUs.png";
import LinkedInIcon from "../../assets/social/linkedIn.png";
import InstagramIcon from "../../assets/social/Instagram.png";
import BrandCarouselComponent from "../brandCarousel/brandCarousel.component";
import SafetyAdComponent from "../safetyAd/safetyAd.component";

import "./aboutUs.style.scss";

const AboutUsComponent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const sectionRef = useRef(null);

  // ✅ Detect device type
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      setIsTablet(width <= 1024 && width > 768);
    };

    handleResize(); // Run once on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Intersection observer for desktop and tablet
  useEffect(() => {
    if (!isMobile) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Shorter delay for tablet
            const delay = isTablet ? 150 : 300;
            setTimeout(() => setAnimateText(true), delay);
          }
        },
        { 
          threshold: isMobile ? 0.1 : 0.3,
          rootMargin: isMobile ? "0px 0px -50px 0px" : "0px"
        }
      );

      if (sectionRef.current) {
        observer.observe(sectionRef.current);
      }

      return () => {
        if (sectionRef.current) {
          observer.unobserve(sectionRef.current);
        }
      };
    }
  }, [isMobile, isTablet]);

  // ✅ Force immediate visibility on mobile
  useEffect(() => {
    if (isMobile) {
      // Immediate visibility for mobile
      setIsVisible(true);
      setAnimateText(true);
    }
  }, [isMobile]);

  // ✅ Handle scroll for mobile - ensure content is always visible
  useEffect(() => {
    if (isMobile) {
      const handleScroll = () => {
        // Force visibility on mobile regardless of scroll position
        if (!isVisible) {
          setIsVisible(true);
        }
        if (!animateText) {
          setAnimateText(true);
        }
      };

      window.addEventListener('scroll', handleScroll);
      // Also ensure visibility on mount
      handleScroll();

      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isMobile, isVisible, animateText]);

  return (
    <>
      <section
        className={`AboutUs_container ${isVisible ? "visible" : ""} ${isMobile ? "mobile" : ""} ${isTablet ? "tablet" : ""}`}
        id="about-us"
        ref={sectionRef}
        aria-label="About Fantom Enterprises"
        role="region"
        style={isMobile ? {
          // Force styles for mobile with better text spacing
          opacity: 1,
          transform: 'translateY(0)',
          display: 'flex',
          visibility: 'visible',
          padding: '30px 10px', // Reduced padding for more text space
          boxSizing: 'border-box'
        } : {}}
      >
        {/* Left Side */}
        <div 
          className="Left_side_container"
          style={isMobile ? {
            opacity: 1,
            transform: 'translateY(0)',
            padding: '0',
            marginBottom: '25px'
          } : {}}
        >
          <div className="image_3d_card">
            <div className="card_inner">
              <img 
                src={aboutUs} 
                alt="Fantom Enterprises - Industrial Supply Solutions" 
                loading={isMobile ? "eager" : "lazy"}
              />
              {!isMobile && <div className="card_overlay"></div>}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div 
          className="Right_side_container"
          style={isMobile ? {
            opacity: 1,
            transform: 'translateY(0)',
            padding: '0',
            width: '100%',
            maxWidth: '100%'
          } : {}}
        >
          <header 
            className={`Heading ${animateText || isMobile ? "animate" : ""}`}
            style={isMobile ? {
              opacity: 1,
              transform: 'translateX(0)',
              animationDelay: '0s',
              padding: '0 5px',
              marginBottom: '20px'
            } : {}}
          >
            <h1 style={isMobile ? { 
              fontSize: '24px', 
              lineHeight: '1.2',
              wordWrap: 'break-word',
              textAlign: 'center'
            } : {}}>
              About Fantom
            </h1>
          </header>

          <div 
  className="Text_sections"
  style={isMobile ? {
    padding: '16px 12px',
    marginBottom: '24px',
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  } : {}}
>
  <article
    className={`Main_text ${animateText || isMobile ? "animate" : ""}`}
    style={isMobile ? {
      animationDelay: "0s",
      opacity: 1,
      transform: 'translateX(0)',
      textAlign: 'center',
      width: '100%'
    } : {
      animationDelay: "0.2s"
    }}
  >
    <h2 style={isMobile ? {
      fontSize: '20px',
      fontWeight: '600',
      marginBottom: '12px',
      textAlign: 'center',
      wordWrap: 'break-word',
      lineHeight: '1.3',
      margin: '0 0 12px 0'
    } : {}}>
      Your Trusted Industrial Partner
    </h2>
    <p style={isMobile ? {
      fontSize: '15px',
      lineHeight: '1.6',
      textAlign: 'center',
      wordWrap: 'break-word',
      margin: '0',
      padding: '0',
      color: 'inherit'
    } : {}}>
      Fantom Enterprises delivers innovative industrial supply solutions with{' '}
      <strong>quality products</strong>, <strong>exceptional service</strong>, and{' '}
      <strong>sustainable solutions</strong> that help businesses succeed.
    </p>
  </article>

  <article
    className={`Expertise_text ${animateText || isMobile ? "animate" : ""}`}
    style={isMobile ? {
      animationDelay: "0s",
      opacity: 1,
      transform: 'translateX(0)',
      textAlign: 'center',
      width: '100%'
    } : {
      animationDelay: "0.4s"
    }}
  >
    <p style={isMobile ? {
      fontSize: '14px',
      lineHeight: '1.6',
      textAlign: 'center',
      wordWrap: 'break-word',
      margin: '0',
      padding: '0',
      color: 'inherit',
      opacity: '0.9'
    } : {}}>
      With decades of experience, we combine expertise and reliability to be your{' '}
      <strong>trusted partner</strong> in every project. We don't just sell supplies —{' '}
      we build lasting partnerships.
    </p>
  </article>
</div>

          <footer
            className={`Social_wrapper ${animateText || isMobile ? "animate" : ""}`}
            style={isMobile ? {
              animationDelay: "0s",
              opacity: 1,
              transform: 'translateY(0)',
              padding: '0 5px'
            } : {
              animationDelay: "0.6s"
            }}
          >
            <p 
              className="Title"
              style={isMobile ? {
                fontSize: '15px',
                marginBottom: '12px',
                textAlign: 'center'
              } : {}}
            >
              Connect with us:
            </p>
            <nav className="Image_wrapper" aria-label="Social media links">
              <div className="social_icon">
                <a 
                  href="https://www.instagram.com/enterprisesfantom/?igsh=MWN1eDJua3Fkdmticw" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                >
                  <img src={InstagramIcon} alt="Instagram" />
                </a>
              </div>
              <div className="social_icon">
                <a 
                  href="https://www.linkedin.com/in/fantom-enterprises-257b1a2b6?original_referer=" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Connect with us on LinkedIn"
                >
                  <img src={LinkedInIcon} alt="LinkedIn" />
                </a>
              </div>
            </nav>
          </footer>
        </div>
      </section>

      {/* Below Components */}
      <BrandCarouselComponent />
      <SafetyAdComponent />
    </>
  );
};

export default AboutUsComponent;