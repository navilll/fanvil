'use client';
import { useRef } from 'react';
import Icon from './Icon';

// Scroll-snap carousel with prev/next buttons.
export default function Rail({ children }) {
  const ref = useRef(null);
  const by = (d) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: 'smooth' });
  return (
    <div className="rail-wrap">
      <div className="rail-btns">
        <button onClick={() => by(-1)} aria-label="Scroll left"><Icon name="left" /></button>
        <button onClick={() => by(1)} aria-label="Scroll right"><Icon name="right" /></button>
      </div>
      <div className="rail" ref={ref}>{children}</div>
    </div>
  );
}
