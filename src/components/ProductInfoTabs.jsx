'use client';

import { useId, useRef, useState } from 'react';

export default function ProductInfoTabs({ children, specifications, downloads }) {
  const id = useId();
  const tabRefs = useRef([]);
  const [active, setActive] = useState(0);
  const tabs = [
    ['Overview', children],
    ['Specifications', specifications],
    ['Downloads', downloads],
  ].filter(([, content]) => content);

  if (!tabs.length) return null;

  function handleKeyDown(event, index) {
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
      case 'ArrowRight': next = (index + 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="product-info" aria-label="Product information">
      <div className="product-tabs" role="tablist" aria-label="Product information">
        {tabs.map(([label], index) => (
          <button
            key={label}
            type="button"
            ref={(element) => { tabRefs.current[index] = element; }}
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >{label}</button>
        ))}
      </div>
      {tabs.map(([label, content], index) => (
        <div
          key={label}
          className="product-panel"
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={active !== index}
          tabIndex={0}
        >{active === index && content}</div>
      ))}
    </section>
  );
}
