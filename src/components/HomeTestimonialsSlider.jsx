'use client';

import { useState } from 'react';

export default function HomeTestimonialsSlider({ testimonials }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % testimonials.length);
  };

  return (
    <div
      className="fv-home-testimonial-carousel"
      role="region"
      aria-label="Sample Fanvil testimonials"
      aria-roledescription="carousel"
    >
      <article
        className="fv-home-testimonial-slide"
        key={activeIndex}
        aria-live="polite"
        aria-label={`Sample ${activeIndex + 1} of ${testimonials.length}`}
      >
        <div className="fv-home-testimonial-copy">
          <span className="fv-home-testimonial-kicker">
            <i className="ph ph-quotes" aria-hidden="true" />
            Illustrative sample
          </span>
          <blockquote>{activeTestimonial.quote}</blockquote>
          <footer className="fv-home-testimonial-attribution">
            <span className="fv-home-testimonial-icon">
              <i className={`ph ${activeTestimonial.icon}`} aria-hidden="true" />
            </span>
            <span>
              <strong>{activeTestimonial.audience}</strong>
              <small>Sample feedback</small>
            </span>
            <span className="fv-home-testimonial-label">SAMPLE</span>
          </footer>
        </div>
        <aside className="fv-home-testimonial-aside" aria-hidden="true">
          <span className="fv-home-testimonial-aside-label">FANVIL FOR BUSINESS</span>
          <span className="fv-home-testimonial-orbit">
            <i className={`ph ${activeTestimonial.icon}`} />
          </span>
          <p>Communication designed around the way teams work.</p>
          <strong className="fv-home-testimonial-count">
            {String(activeIndex + 1).padStart(2, '0')}
            <span> / {String(testimonials.length).padStart(2, '0')}</span>
          </strong>
        </aside>
      </article>
      <div className="fv-home-testimonial-controls">
        <div className="fv-home-testimonial-dots" role="group" aria-label="Choose a sample testimonial">
          {testimonials.map((testimonial, index) => (
            <button
              type="button"
              key={testimonial.audience}
              className={index === activeIndex ? 'is-active' : ''}
              aria-label={`Show sample ${index + 1}: ${testimonial.audience}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <span className="fv-home-testimonial-current">
          Slide <strong>{String(activeIndex + 1).padStart(2, '0')}</strong>
          <span> / {String(testimonials.length).padStart(2, '0')}</span>
        </span>
        <div className="fv-home-testimonial-arrows">
          <button type="button" aria-label="Previous testimonial" onClick={showPrevious}>
            <i className="ph ph-arrow-left" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next testimonial" onClick={showNext}>
            <i className="ph ph-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
