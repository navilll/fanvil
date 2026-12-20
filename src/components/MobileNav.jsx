'use client';
import { useRef, useState } from 'react';
import Icon from './Icon';
import NavLinks from './NavLinks';

export default function MobileNav({ links }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function closeOnEscape(event) {
    if (!open || event.key !== 'Escape') return;
    setOpen(false);
    toggle.current?.focus();
  }

  return (
    <>
      <button
        ref={toggle}
        type="button"
        className="burger"
        onClick={() => setOpen(!open)}
        onKeyDown={closeOnEscape}
        aria-expanded={open}
        aria-controls={open ? 'mobile-menu' : undefined}
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        <Icon name={open ? 'close' : 'menu'} size={22} />
      </button>
      {open && (
        <nav id="mobile-menu" className="mnav" aria-label="Mobile" data-lenis-prevent onClick={() => setOpen(false)} onKeyDown={closeOnEscape}>
          <NavLinks links={links} />
        </nav>
      )}
    </>
  );
}
