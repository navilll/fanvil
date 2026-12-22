'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon, { categoryIcon } from './Icon';

export default function CategoryMenu({ categories, onPick, total }) {
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const close = () => { menu.current.open = false; };

  useEffect(() => {
    if (!open) return;
    const element = menu.current;
    const fitPanel = () => {
      const space = window.innerHeight - element.getBoundingClientRect().bottom - 20;
      element.style.setProperty('--menu-height', `${Math.max(60, space)}px`);
    };
    fitPanel();
    window.addEventListener('resize', fitPanel);
    window.addEventListener('scroll', fitPanel);
    return () => {
      window.removeEventListener('resize', fitPanel);
      window.removeEventListener('scroll', fitPanel);
    };
  }, [open]);

  return (
    <details
      ref={menu}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className={onPick ? 'catalog-menu' : 'catmenu'}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') menu.current.open = true;
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') close();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          menu.current.querySelector('summary').focus();
          close();
        }
      }}
    >
      <summary className={onPick ? 'all-categories' : undefined}>
        <span className="all-categories-label"><Icon name="grid" size={onPick ? 16 : 18} />All categories</span>
        <Icon name="down" size={onPick ? 14 : 16} />
      </summary>
      <div className="catmenu-drop">
        <div className="catmenu-panel" data-lenis-prevent onClick={close}>
          {onPick && <button type="button" onClick={() => onPick('')}>All products <small>{total}</small></button>}
          {categories.map(({ slug, title, count }) => (
            onPick ? (
              <button type="button" key={slug} onClick={() => onPick(slug)}>{title} <small>{count}</small></button>
            ) : (
              <Link key={slug} href={`/products?category=${slug}`}>
                <Icon name={categoryIcon[slug]} size={18} /> {title} <small>{count}</small>
              </Link>
            )
          ))}
        </div>
      </div>
    </details>
  );
}
