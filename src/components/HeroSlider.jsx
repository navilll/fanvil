'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';

const DURATION = 6500;

export default function HeroSlider({ slides }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dir, setDir] = useState(1);
  const reduced = useRef(false);
  const n = slides.length;

  const go = useCallback((next, d) => {
    setDir(d ?? (next >= i ? 1 : -1));
    setI((next + n) % n);
  }, [i, n]);

  useEffect(() => { reduced.current = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches; }, []);
  useEffect(() => {
    if (paused || reduced.current) return undefined;
    const t = setTimeout(() => go(i + 1, 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(i + 1, 1); if (e.key === 'ArrowLeft') go(i - 1, -1); }}
    >
      <div className="hero-glow" />
      {slides.map((s, idx) => (
        <article
          key={s.product.slug}
          className={`slide theme-${s.theme} ${idx === i ? 'is-active' : ''}`}
          data-dir={dir}
          aria-hidden={idx !== i}
          aria-roledescription="slide"
          aria-label={`${idx + 1} of ${n}`}
        >
          <div className="wrap slide-in">
            <div className="slide-copy">
              <span className="eyebrow"><i />{s.eyebrow}</span>
              <h1>{s.title.map((l, k) => <span key={k} style={{ '--d': `${0.15 + k * 0.12}s` }}>{l}</span>)}</h1>
              <p>{s.text}</p>
              <div className="slide-actions">
                <Link href={`/products/${s.product.slug}`} className="btn btn-red" tabIndex={idx === i ? 0 : -1}>
                  {s.cta} <Icon name="arrowUR" size={16} />
                </Link>
                <Link href="/products" className="btn btn-ghost" tabIndex={idx === i ? 0 : -1}>Browse catalogue</Link>
              </div>
            </div>
            <div className="slide-art">
              <span className="ring r1" /><span className="ring r2" />
              <span className="bigtext" aria-hidden="true">{s.product.name.split(' ')[0]}</span>
              <img src={s.img} alt={s.product.name} />
              <div className="chip"><small>{s.product.category}</small><strong>{s.product.name}</strong></div>
            </div>
          </div>
        </article>
      ))}
      <div className="wrap hero-ctrl">
        <div className="dots" role="group" aria-label="Choose slide">
          {slides.map((s, idx) => (
            <button key={s.product.slug} onClick={() => go(idx)} className={idx === i ? 'on' : ''} aria-label={`Slide ${idx + 1}`} aria-pressed={idx === i}>
              <span className="num">0{idx + 1}</span>
              <span className="bar"><b style={idx === i && !paused ? { animationDuration: `${DURATION}ms` } : undefined} /></span>
            </button>
          ))}
        </div>
        <div className="arrows">
          <button onClick={() => go(i - 1, -1)} aria-label="Previous slide"><Icon name="left" /></button>
          <button onClick={() => go(i + 1, 1)} aria-label="Next slide"><Icon name="right" /></button>
        </div>
      </div>
    </section>
  );
}
