'use client';
import { useState } from 'react';

export default function Gallery({ product }) {
  const images = [...new Set([...(product.gallery || [])].filter(Boolean))];
  const [active, setActive] = useState(images[0]);
  return (
    <div className="gallery">
      <div className="gallery-main"><img src={active} alt={product.name} /></div>
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((src, k) => (
            <button key={src} onClick={() => setActive(src)} className={active === src ? 'on' : ''} aria-label={`View image ${k + 1}`}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
