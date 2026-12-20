'use client';
import { useMemo, useState } from 'react';
import { ProductCard } from './Shell';
import Icon from './Icon';

const PAGE = 24;

export default function Catalog({ products, categories, initialQuery = '', initialCategory = '' }) {
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState(initialCategory);
  const [sort, setSort] = useState(initialCategory ? 'za' : 'default');
  const [view, setView] = useState('grid');
  const [limit, setLimit] = useState(PAGE);

  const inCat = (p, slug) => p.categorySlug === slug || p.categorySlugs?.includes(slug);
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let r = products.filter((p) => (!cat || inCat(p, cat)) && (!term || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(term)));
    if (sort === 'az') r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') r = [...r].sort((a, b) => b.name.localeCompare(a.name));
    return r;
  }, [products, q, cat, sort]);

  const pick = (slug) => {
    setCat(slug);
    setSort(slug ? 'za' : 'default');
    setLimit(PAGE);
  };
  const catTitle = categories.find((c) => c.slug === cat)?.title;

  return (
    <div className="wrap section catalog">
      <aside className="filters">
        <button className="all-categories" type="button" onClick={() => pick('')}>
          <span className="all-categories-label"><Icon name="grid" size={16} />All categories</span>
          <Icon name="down" size={14} />
        </button>
        <div className="fbox search-box">
          <div className="finput"><Icon name="search" size={16} /><input value={q} onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }} placeholder="Model or keyword" aria-label="Filter products" /></div>
        </div>
        <div className="fbox categories-box">
          <h4>Categories</h4>
          <div className="category-scroll" role="region" aria-label="Product categories" tabIndex={0}>
            <button className={!cat ? 'on' : ''} onClick={() => pick('')}>
              All products <span>{products.length}</span>
            </button>
            {categories.map((c) => (
              <button key={c.slug} className={cat === c.slug ? 'on' : ''} onClick={() => pick(c.slug)}>
                {c.title} <span>{products.filter((p) => inCat(p, c.slug)).length}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
      <div>
        <div className="toolbar">
          <p aria-live="polite">Showing <strong>{Math.min(limit, list.length)}</strong> of <strong>{list.length}</strong> products{catTitle ? ` in ${catTitle}` : ''}</p>
          <div className="toolbar-r">
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
              <option value="default">Catalogue order</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
            <button className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')} aria-label="Grid view"><Icon name="grid" size={18} /></button>
            <button className={view === 'list' ? 'on' : ''} onClick={() => setView('list')} aria-label="List view"><Icon name="list" size={18} /></button>
          </div>
        </div>
        <div className={view === 'grid' ? 'grid g3' : 'stack'}>
          {list.slice(0, limit).map((p) => <ProductCard key={p.slug} product={p} view={view} />)}
        </div>
        {!list.length && (
          <div className="empty"><h3>No products found</h3><p>Try a different model or pick another category.</p>
            <button className="btn btn-red" onClick={() => { setQ(''); setCat(''); }}>Reset filters</button></div>
        )}
        {list.length > limit && (
          <button className="btn btn-dark more" onClick={() => setLimit(limit + PAGE)}>Show more ({list.length - limit} remaining)</button>
        )}
      </div>
    </div>
  );
}
