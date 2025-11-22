import React, { useEffect, useRef, useState } from 'react';
import AboutUsComponent from "../aboutUs/aboutUs.component";

// Mock images - replace with your actual imports
const servicesImage_one = "https://images.unsplash.com/photo-1560472355-536de3962603?w=400&h=300&fit=crop";
const servicesImage_two = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop";
const servicesImage_three = "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop";

const ServicesComponent = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.dataset.index);
            setTimeout(() => {
              setVisibleCards(prev => [...prev, cardIndex]);
            }, cardIndex * 200); // Stagger animation
          }
        });
      },
      { threshold: 0.3 }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      image: servicesImage_one,
      title: "Product Consultation",
      description: "Offering expert advice on selecting the right products for specific projects or applications",
      className: "One"
    },
    {
      image: servicesImage_two,
      title: "Supply Chain Solutions", 
      description: "Providing supply chain solutions to ensure timely delivery of products to clients.",
      className: "Two"
    },
    {
      image: servicesImage_three,
      title: "Recraft Building Material Sourcing",
      description: "Assisting clients in sourcing high-quality recraft building materials for their projects.",
      className: "Three"
    }
  ];

  return (
    <div className="services-container" ref={containerRef}>
      <style jsx>{`
        .services-container {
          display: grid;
          grid-template-rows: auto auto;
          justify-content: center;
          margin-top: 5rem;
          padding: 0 2rem;
          perspective: 1200px;
          overflow: hidden;
        }

        .text-wrapper {
          text-align: left;
          margin-bottom: 4rem;
          opacity: 0;
          transform: translateY(-30px);
          animation: fadeInDown 1s ease forwards;
          animation-delay: 0.2s;
          padding-left: 2rem;
        }

        .heading {
          display: flex;
          gap: 15px;
          align-items: center;
          justify-content: flex-start;
          color: #DE0000;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .icon {
          font-size: 24px;
          background: linear-gradient(135deg, #DE0000, #FF4444);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: pulse 2s ease-in-out infinite;
        }

        .heading span:last-child {
          background: linear-gradient(135deg, #DE0000 0%, #8B0000 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .sub-text {
          font-size: 48px;
          font-weight: 700;
          line-height: 1.3;
          margin-top: 12px;
          background: linear-gradient(135deg, #1a1a1a 0%, #4a4a4a 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          max-width: 600px;
          margin: 12px auto 0;
        }

        .services-wrapper {
          display: flex;
          gap: 2.5rem;
          margin-top: 2rem;
          justify-content: center;
          align-items: flex-start;
        }

        .image-container {
          width: 384px;
          position: relative;
          cursor: pointer;
          transform-style: preserve-3d;
          transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          opacity: 0;
          transform: translateY(100px) rotateX(20deg);
        }

        .image-container.visible {
          opacity: 1;
          transform: translateY(0) rotateX(0deg);
        }

        .image-container.two {
          margin-top: -7.2rem;
        }

        .image-container:hover {
          transform: translateY(-30px) rotateX(5deg) rotateY(8deg) scale(1.08);
          z-index: 10;
        }

        .image-container:hover .image-wrapper::after {
          opacity: 0.4;
        }

        .image-container:hover .image-wrapper img {
          transform: scale(1.15) rotateZ(2deg);
          filter: brightness(1.1) contrast(1.2) saturate(1.1);
        }

        .image-container:hover .text-content {
          opacity: 1;
          transform: translateY(0) translateZ(60px) scale(1);
        }

        .image-container:hover .floating-text {
          opacity: 1;
          transform: translate(-50%, -50%) translateZ(80px) scale(1) rotateX(0deg);
        }

        .image-wrapper {
          position: relative;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.2),
            0 10px 20px rgba(0, 0, 0, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
          transition: all 0.8s ease;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .image-wrapper::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(222, 0, 0, 0.05) 0%,
            rgba(255, 255, 255, 0.1) 50%,
            rgba(0, 0, 0, 0.05) 100%
          );
          z-index: 1;
          transition: opacity 0.4s ease;
        }

        .image-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(
            circle at 50% 50%,
            rgba(222, 0, 0, 0.3) 0%,
            rgba(222, 0, 0, 0.1) 40%,
            transparent 70%
          );
          z-index: 2;
          opacity: 0;
          transition: all 0.8s ease;
        }

        .image-wrapper img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          display: block;
          transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transform-origin: center center;
        }

        .floating-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) translateZ(20px) scale(0.8) rotateX(-10deg);
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.95) 0%,
            rgba(248, 249, 250, 0.9) 100%
          );
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 20px;
          padding: 25px;
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          z-index: 5;
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.15),
            0 10px 20px rgba(0, 0, 0, 0.1);
          min-width: 300px;
          text-align: center;
        }

        .floating-text h3 {
          font-size: 20px;
          font-weight: 700;
          color: #DE0000;
          margin-bottom: 12px;
          background: linear-gradient(135deg, #DE0000 0%, #FF4444 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .floating-text p {
          font-size: 14px;
          color: #4a5568;
          line-height: 1.5;
          margin: 0;
        }

        .text-content {
          transform: translateZ(0px);
          transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          opacity: 0.9;
          transform: translateY(20px);
        }

        .heading-one {
          font-size: 28px;
          font-weight: 600;
          padding-top: 32px;
          color: #1a202c;
          text-align: center;
          position: relative;
          transition: all 0.6s ease;
        }

        .heading-one::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 3px;
          background: linear-gradient(90deg, #DE0000, #FF4444);
          border-radius: 2px;
          transition: width 0.6s ease;
        }

        .image-container:hover .heading-one::after {
          width: 80px;
        }

        .long-text {
          font-family: "Clash Grotesk", sans-serif;
          padding-top: 24px;
          font-size: 16px;
          line-height: 1.6;
          color: #4a5568;
          text-align: center;
          transition: all 0.6s ease;
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotateX(0deg);
          }
          33% {
            transform: translateY(-8px) rotateX(1deg);
          }
          66% {
            transform: translateY(4px) rotateX(-1deg);
          }
        }

        .image-container.visible:nth-child(odd) {
          animation: float 8s ease-in-out infinite;
          animation-delay: 3s;
        }

        .image-container.visible:nth-child(even) {
          animation: float 8s ease-in-out infinite;
          animation-delay: 4s;
          animation-direction: reverse;
        }

        @media (max-width: 1024px) {
          .services-wrapper {
            flex-direction: column;
            align-items: center;
          }
          
          .image-container.two {
            margin-top: 0;
          }
          
          .sub-text {
            font-size: 32px;
          }
        }

        @media (max-width: 768px) {
          .services-container {
            margin: 2rem 1rem 0;
            padding: 0;
          }
          
          .text-wrapper {
            padding-left: 1rem;
          }
          
          .image-container {
            width: 100%;
            max-width: 384px;
          }
          
          .heading-one {
            padding-top: 16px;
            font-size: 22px;
          }
          
          .long-text {
            padding-top: 16px;
            font-size: 14px;
          }
        }
      `}</style>

      <div className="text-wrapper">
        <div className="heading">
          <span className="material-symbols-outlined icon">remove</span>
          <span>Our Services</span>
        </div>
      </div>

      <div className="services-wrapper">
        {services.map((service, index) => (
          <div
            key={index}
            ref={el => cardRefs.current[index] = el}
            data-index={index}
            className={`image-container ${service.className.toLowerCase()} ${
              visibleCards.includes(index) ? 'visible' : ''
            }`}
          >
            <div className="image-wrapper">
              <img 
                src={service.image} 
                alt={`Service ${index + 1}`} 
                loading="lazy" 
              />
              
              <div className="floating-text">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>

            <div className="text-content">
              <p className="heading-one">{service.title}</p>
              <p className="long-text">{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* You can now use the AboutUsComponent here if needed */}
      <AboutUsComponent />
    </div>
  );
};

export default ServicesComponent;