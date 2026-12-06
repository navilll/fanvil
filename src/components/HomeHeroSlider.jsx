'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const slideContent = [
  {
    eyebrow: 'A NEW STANDARD FOR BUSINESS CALLING',
    headline: 'Make every\\nconversation count.',
    description: 'Meet the V67: an intelligent video phone designed to make work feel more connected.',
    action: 'Explore the V67',
  },
  {
    eyebrow: 'SMARTER ACCESS. STRONGER FIRST IMPRESSIONS.',
    headline: 'Welcome to\\nconnected spaces.',
    description: 'Bring secure video communication and effortless entry together with Fanvil intercoms.',
    action: 'Explore smart access',
  },
  {
    eyebrow: 'BUILT FOR THE BIG PICTURE',
    headline: 'Your next move\\nstarts here.',
    description: 'Power high-volume enterprise communication with flexible, feature-rich desk phones.',
    action: 'Explore enterprise phones',
  },
];

export default function HomeHeroSlider({ products }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState('forward');

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSlideDirection('forward');
      setActiveSlide((current) => (current + 1) % slideContent.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index, direction) => {
    setSlideDirection(direction);
    setActiveSlide((index + slideContent.length) % slideContent.length);
  };

  return (
    <section className="fv-home-slider" aria-label="Featured Fanvil products">
      {products.map((product, index) => {
        const content = slideContent[index];
        const isActive = index === activeSlide;

        return (
          <article
            className={`fv-home-slide fv-home-slide--${index + 1}${isActive ? ' is-active' : ''}`}
            data-direction={slideDirection}
            key={product.slug}
            aria-hidden={!isActive}
          >
            <div className="fv-home-slide-copy">
              <span className="fv-home-kicker"><span />{content.eyebrow}</span>
              <h1>{content.headline.split('\\n').map((line, lineIndex) => (
                <span key={lineIndex}>{line}</span>
              ))}</h1>
              <p>{content.description}</p>
              <div className="fv-home-slide-actions">
                <Link href={`/products/${product.slug}`} className="fv-home-primary" tabIndex={isActive ? undefined : -1}>
                  {content.action}<i className="ph ph-arrow-up-right" />
                </Link>
                <Link href="/shop" className="fv-home-secondary" tabIndex={isActive ? undefined : -1}>
                  Shop all products <i className="ph ph-arrow-right" />
                </Link>
              </div>
              <div className="fv-home-slide-index">
                <strong>0{index + 1}</strong><span />03
              </div>
            </div>
            <div className="fv-home-slide-art">
              <div className="fv-home-orbit fv-home-orbit--one" />
              <div className="fv-home-orbit fv-home-orbit--two" />
              <span className="fv-home-art-label">FANVIL / {product.name.split(' ')[0]}</span>
              <img src={product.image} alt={product.name} />
              <Link href={`/products/${product.slug}`} className="fv-home-product-chip" tabIndex={isActive ? undefined : -1}>
                <span>FEATURED DEVICE</span>
                <strong>{product.name}</strong>
                <i className="ph ph-arrow-up-right" />
              </Link>
            </div>
          </article>
        );
      })}

      <div className="fv-home-slider-controls">
        <div className="fv-home-dots" role="group" aria-label="Choose featured product">
          {products.map((product, index) => (
            <button
              type="button"
              key={product.slug}
              className={index === activeSlide ? 'is-active' : ''}
              aria-label={`Show slide ${index + 1}: ${product.name}`}
              aria-pressed={index === activeSlide}
              onClick={() => showSlide(index, index >= activeSlide ? 'forward' : 'backward')}
            />
          ))}
        </div>
        <div className="fv-home-arrows">
          <button type="button" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1, 'backward')}>
            <i className="ph ph-arrow-left" />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1, 'forward')}>
            <i className="ph ph-arrow-right" />
          </button>
        </div>
      </div>
    </section>
  );
}
