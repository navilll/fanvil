'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ProductCard } from './Shell';
import Icon from './Icon';

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(0);
  const t = tabs[active];
  return (
    <div>
      <div className="tabs" role="tablist">
        {tabs.map((x, k) => (
          <button key={x.label} role="tab" aria-selected={k === active} className={k === active ? 'on' : ''} onClick={() => setActive(k)}>{x.label}</button>
        ))}
        <Link href={`/products?category=${t.slug}`} className="tabs-all">View all <Icon name="arrow" size={16} /></Link>
      </div>
      <div className="grid g4 fade-swap" key={t.label}>
        {t.products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}
