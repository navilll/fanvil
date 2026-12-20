import Link from 'next/link';
import Icon, { categoryIcon } from './Icon';
import MobileNav from './MobileNav';
import NavLinks from './NavLinks';
import Reveal from './Reveal';
import { topCategories } from '@/lib/data';
import { SITE } from '@/lib/site';

const links = [
  ['/', 'Home'],
  ['/products', 'Products'],
  ['/latest-products', 'Latest Products'],
  ['/solutions', 'Solutions'],
  ['/eol-products', 'EOL Products'],
  ['/best-sellers', 'Best Sellers'],
  ['/blog', 'Blog'],
  ['/about', 'About Us'],
  ['/contact', 'Contact Us'],
];

export function Shell({ children }) {
  return (
    <>
      <Reveal />
      <div className="topbar">
        <div className="wrap topbar-in">
          <span>Authorized supplier of genuine Fanvil IP phones across India · operated by DCNET Solutions</span>
          <span className="topbar-links">
            <a href={SITE.tel}><Icon name="phone" size={14} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}><Icon name="mail" size={14} /> {SITE.email}</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap header-in">
          <Link href="/" className="brand" aria-label="Fanvil India home">
            <img src="/assets/images/logo/logoo.webp" alt="Fanvil India" height="44" />
          </Link>
          <MobileNav links={links} />
          <form action="/products" className="search" role="search">
            <Icon name="search" size={18} />
            <input name="q" placeholder="Search phones, intercoms, headsets…" aria-label="Search products" />
            <button type="submit" aria-label="Search"><span>Search</span><Icon name="search" size={19} /></button>
          </form>
          <a className="hcall" href={SITE.tel}><span><Icon name="phone" size={18} /></span><div><small>Call sales</small><strong>{SITE.phone}</strong></div></a>
        </div>
        <div className="navbar">
          <div className="wrap navbar-in">
            <details className="catmenu">
              <summary><Icon name="grid" size={18} /> All categories <Icon name="down" size={16} /></summary>
              <div className="catmenu-panel">
                {topCategories.map((c) => (
                  <Link key={c.slug} href={`/products?category=${c.slug}`}>
                    <Icon name={categoryIcon[c.slug]} size={18} /> {c.title} <small>{c.count}</small>
                  </Link>
                ))}
              </div>
            </details>
            <nav className="nav" aria-label="Main">
              <NavLinks links={links} />
            </nav>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="wrap footer-cta glass-dark">
          <div><h3>Ready to upgrade your communication?</h3><p>Get a quote or a free online demo from our team.</p></div>
          <Link className="btn btn-red" href="/contact">Contact us <Icon name="arrowUR" size={16} /></Link>
        </div>
        <div className="wrap footer-grid">
          <div>
            <img src="/assets/images/logo/logoo.webp" alt="Fanvil India" height="44" className="footer-logo" />
            <p>Fanvil India — authorized supplier of Fanvil IP phones, intercoms and Audio &amp; Video IoT devices, operated by {SITE.operator}.</p>
          </div>
          <div>
            <h6>Explore</h6>
            <Link href="/products">Products</Link>
            <Link href="/latest-products">Latest Products</Link>
            <Link href="/eol-products">EOL Products</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/best-sellers">Best Sellers</Link>
          </div>
          <div>
            <h6>Company</h6>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact Us</Link>
            {topCategories.slice(0, 2).map((c) => <Link key={c.slug} href={`/products?category=${c.slug}`}>{c.title}</Link>)}
          </div>
          <div>
            <h6>Get in touch</h6>
            <a href={SITE.tel}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <p className="muted-sm">{SITE.address}</p>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} {SITE.operator}. All rights reserved.</span>
          <span>Fanvil product names and trademarks belong to their respective owners.</span>
        </div>
      </footer>
    </>
  );
}

export function PageHead({ title, subtitle, crumbs = [] }) {
  return (
    <section className="pagehead">
      <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
      <div className="wrap pagehead-in">
        <nav className="crumbs glass" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map(([href, label]) => (<span key={href}><Icon name="right" size={14} /><Link href={href}>{label}</Link></span>))}
          <Icon name="right" size={14} /><span aria-current="page">{title}</span>
        </nav>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

export function ProductCard({ product, view = 'grid' }) {
  return (
    <article className={`pcard ${view === 'list' ? 'pcard-list' : ''}`}>
      <Link href={`/products/${product.slug}`} className="pcard-img" aria-label={product.name}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="pcard-quick">View details <Icon name="arrowUR" size={14} /></span>
      </Link>
      <div className="pcard-body">
        <span className="tag">{product.category}</span>
        <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
        {view === 'list' && <p className="clamp">{product.description}</p>}
        <div className="pcard-foot">
          <span className="quote">Request a quote</span>
          <Link href={`/contact?product=${encodeURIComponent(product.name)}`} className="round" aria-label={`Enquire about ${product.name}`}>
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
