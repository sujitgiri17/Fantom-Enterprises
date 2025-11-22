import React, { useEffect, useRef } from 'react';
import './review.style.scss';

const ReviewComponent = () => {
  const observerRef = useRef(null);
  const sectionRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      text: "Using FANTOM for our construction projects has been a game-changer. Their products have helped us improve efficiency and safety on site. The quality is unmatched!",
      rating: 5,
    },
    {
      id: 2,
      text: "We've been in the industry for years, and I can confidently say that FANTOM is the most reliable partner for industrial goods. Their range of products and services is exceptional.",
      rating: 5,
    },
    {
      id: 3,
      text: "Outstanding customer service and top-quality products. FANTOM has consistently delivered beyond our expectations. Highly recommended for any industrial needs.",
      rating: 5,
    }
  ];

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const cards = document.querySelectorAll('.review-card, .section-header');
    cards.forEach((card) => {
      if (observerRef.current) {
        observerRef.current.observe(card);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? 'filled' : ''}`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        ★
      </span>
    ));
  };

  return (
    <section className="review-section" ref={sectionRef} aria-labelledby="testimonials-heading">
      <div className="review-container">
        {/* Header Section */}
        <div className="section-header">
          <div className="heading-wrapper">
            <div className="badge">
              <span className="material-symbols-outlined" aria-hidden="true">remove</span>
              <span className="badge-text">Testimonials</span>
            </div>
            <h2 id="testimonials-heading" className="main-title">
              What Our <span className="highlight">Satisfied Clients</span> Say
            </h2>
          </div>
          <div className="description-wrapper">
            <p className="description">
              Don't just take our word for it. Here's what industry leaders and 
              satisfied customers have to say about their experience with FANTOM's 
              exceptional products and services.
            </p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="reviews-grid" role="list" aria-label="Customer testimonials">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className="review-card"
              style={{ animationDelay: `${index * 0.15}s` }}
              role="listitem"
            >
              <div className="card-header">
                <div className="quote-icon" aria-hidden="true">
                  <span className="material-symbols-outlined">format_quote</span>
                </div>
                <div className="rating-wrapper" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              <blockquote className="testimonial-content">
                <p className="testimonial-text">{testimonial.text}</p>
              </blockquote>

              <footer className="author-section">
                <div className="author-info">
                  <div className="author-avatar" aria-hidden="true">
                    <span>{testimonial.avatar}</span>
                  </div>
                  <div className="author-details">
                    <cite className="author-name">{testimonial.author}</cite>
                    <span className="company-name">{testimonial.company}</span>
                  </div>
                </div>
                <div className="verified-badge" aria-label="Verified customer">
                  <span className="material-symbols-outlined">verified</span>
                </div>
              </footer>
            </article>
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="floating-shapes" aria-hidden="true">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
    </section>
  );
};

export default ReviewComponent;
