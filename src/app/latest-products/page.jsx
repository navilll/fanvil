import Link from 'next/link';
import { PageHead, ProductCard } from '@/components/Shell';
import Icon from '@/components/Icon';
import { latest, latestRanges } from '@/lib/site';
import { findModel, products } from '@/lib/data';

export const metadata = { title: 'Latest Products | Fanvil India' };

export default function Latest() {
  const items = latest.map(([name, m]) => ({ name, product: m ? findModel(m) : null }));
  return (
    <>
      <PageHead title="Latest Products" subtitle="A new range of IP business phones and Audio/Video IoT devices for modern businesses, plus H Series hotel phones that improve guest communication." />
      <section className="wrap section">
        <div className="shead" data-reveal><div><span className="kicker">Best sellers</span><h2>New &amp; popular</h2></div></div>
        <div className="grid g4">
          {items.map(({ name, product }, k) => product ? (
            <div key={name} data-reveal="bounce" style={{ '--i': k % 4 }}><ProductCard product={product} /></div>
          ) : (
            <article key={name} className="pcard noimg" data-reveal="bounce" style={{ '--i': k % 4 }}>
              <div className="pcard-img"><span className="newbadge">New</span><Icon name="cube" size={54} strokeWidth={1.2} /></div>
              <div className="pcard-body">
                <span className="tag">Latest</span><h3>{name}</h3>
                <div className="pcard-foot"><span className="quote">Request a quote</span>
                  <Link href={`/contact?product=${encodeURIComponent(name)}`} className="round" aria-label={`Enquire about ${name}`}><Icon name="arrow" size={16} /></Link></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <div className="shead" data-reveal><div><span className="kicker">Ranges</span><h2>Explore the full range</h2></div><Link href="/products" className="more-link">All {products.length} products <Icon name="arrow" size={16} /></Link></div>
          <div className="chips">{latestRanges.map((r, k) => <Link key={r} href={`/products?q=${encodeURIComponent(r.split(' ')[0])}`} className="chipx glass" data-reveal="zoom" style={{ '--i': k % 8 }}>{r}</Link>)}</div>
        </div>
      </section>
    </>
  );
}
