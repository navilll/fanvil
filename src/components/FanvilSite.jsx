import Link from 'next/link';
import data from '@/data/fanvil.json';

const categoryIcons = {
  'sip-phones': 'ph-phone-call',
  'sip-security-industry-products': 'ph-shield-check',
  'media-gateway': 'ph-share-network',
  '2-wire-products': 'ph-plugs-connected',
  headset: 'ph-headphones',
  'service-platform': 'ph-cloud',
  accessories: 'ph-wrench',
};

const headerContactActions = [
  { label: '+91 00000 00000', href: 'tel:+910000000000', icon: 'ph-phone-call', name: 'call', ariaLabel: 'Call Fanvil sales' },
  { label: 'Info@fanvil.com', href: 'mailto:Info@fanvil.com', icon: 'ph-envelope-simple', name: 'email', ariaLabel: 'Email Fanvil sales' },
];

export function FanvilShell({ children, showBenefits = true }) {
  return (
    <div className="fanvil-site">
      <header className="fv-header">
        <div className="container container-lg fv-head-row">
          <Link href="/" aria-label="Fanvil home" className="fv-brand">
            <img src="/assets/images/logo/logoo.webp" alt="Fanvil" width="180" />
          </Link>
          <form action="/shop" className="fv-search">
            <i className="ph ph-magnifying-glass" />
            <input name="q" aria-label="Search products" placeholder="Search products..." />
            <button className="btn btn-main" aria-label="Search"><i className="ph ph-magnifying-glass" /></button>
          </form>
          <div className="fv-header-contact-actions" role="group" aria-label="Contact Fanvil">
            {headerContactActions.map((action) => (
              <a
                className={`fv-contact-action fv-contact-action--${action.name}`}
                href={action.href}
                aria-label={action.ariaLabel}
                title={action.label}
                key={action.name}
                target={action.external ? '_blank' : undefined}
                rel={action.external ? 'noreferrer' : undefined}
              >
                <i className={`ph ${action.icon}`} aria-hidden="true" />
                <span>{action.label}</span>
              </a>
            ))}
          </div>
        </div>
      </header>
      <nav className="fv-nav" aria-label="Main navigation">
        <div className="container container-lg">
          <details className="fv-category-menu">
            <summary><i className="ph ph-squares-four" /> All Categories <i className="ph ph-caret-down" /></summary>
            <div className="fv-category-dropdown">
              {data.categories
                .filter((category) => category.url.split('/').filter(Boolean).length === 3)
                .map((category) => (
                  <Link key={category.slug} href={`/shop?category=${category.slug}`}>
                    <i className={`ph ${categoryIcons[category.slug] || 'ph-cube'}`} aria-hidden="true" />
                    {category.title}
                  </Link>
                ))}
            </div>
          </details>
          <div className="fv-nav-links">
            <Link href="/">Home</Link>
            <Link href="/shop">Products</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/support">Support</Link>
            <Link href="/about">About Fanvil</Link>
            <Link href="/support">Resources</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </nav>
      <main>{children}</main>
      {showBenefits && (
        <section className="fv-benefits container container-lg" aria-label="Why shop with MarketPro">
          <div><i className="ph ph-phone-call" /><strong>Business communication</strong><span>IP phones for every workspace</span></div>
          <div><i className="ph ph-shield-check" /><strong>Connected security</strong><span>Video access and SIP intercom</span></div>
          <div><i className="ph ph-buildings" /><strong>Industry solutions</strong><span>Office, hospitality and healthcare</span></div>
          <div><i className="ph ph-files" /><strong>Product resources</strong><span>Official manuals and downloads</span></div>
        </section>
      )}
      <footer className="fv-footer">
        <div className="container container-lg fv-footer-grid">
          <div className="fv-footer-brand">
            <Link href="/" aria-label="Fanvil home"><img src="/assets/images/logo/logoo.webp" alt="Fanvil" width="180" /></Link>
            <p>Discover Fanvil audio and video communication products for smarter, more connected spaces.</p>
            <Link className="fv-footer-cta" href="/contact">Start a conversation <i className="ph ph-arrow-up-right" /></Link>
          </div>
          <div>
            <h6>Shop categories</h6>
            {data.categories.slice(0, 5).map((category) => (
              <Link key={category.slug} href={`/shop?category=${category.slug}`}>{category.title}</Link>
            ))}
          </div>
          <div>
            <h6>Useful links</h6>
            <Link href="/about">About Fanvil</Link>
            <Link href="/solutions">Industry solutions</Link>
            <Link href="/support">Downloads & support</Link>
            <Link href="/contact">Contact our team</Link>
            <Link href="/shop">Product catalogue</Link>
          </div>
          <div className="fv-footer-updates">
            <h6>Stay connected</h6>
            <p>Need help choosing a device or planning a project? Our team can help you find the right information.</p>
            <Link href="/contact">Ask us about Fanvil products <i className="ph ph-arrow-right" /></Link>
          </div>
        </div>
        <div className="container container-lg fv-copyright">
          <span>© {new Date().getFullYear()} MarketPro</span>
          <span>Fanvil product names and trademarks belong to their respective owners.</span>
        </div>
      </footer>
    </div>
  );
}

export function PageTitle({ title, subtitle }) {
  return (
    <section className="fv-page-title">
      <div className="container container-lg">
        <nav className="fv-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/"><i className="ph ph-house-line" aria-hidden="true" />Home</Link></li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <div className="fv-page-title-copy">
          <span className="fv-page-title-kicker">FANVIL · MARKETPRO</span>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ product }) {
  return (
    <article className="product-card h-100 p-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
      <Link href={`/products/${product.slug}`} className="fv-product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-card__content mt-16">
        <span className="fv-eyebrow">FANVIL · {product.category}</span>
        <h6 className="mt-8"><Link href={`/products/${product.slug}`}>{product.name}</Link></h6>
        <p className="fv-card-description">{product.description || 'Explore product details and official resources for this Fanvil communication device.'}</p>
        <div className="flex-between gap-8 mt-16">
          <span className="fv-price">Request a quote</span>
          <Link className="fv-round-link" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
            <i className="ph ph-arrow-right" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function SolutionCards() {
  return (
    <div className="row g-4">
      {data.solutions.map((solution, index) => (
        <div className="col-md-6 col-lg-4" key={solution.slug}>
          <Link href={`/solutions/${solution.slug}`} className="fv-solution-card">
            <span className="fv-solution-number">{String(index + 1).padStart(2, '0')}</span>
            <h5>{solution.title}</h5>
            <p>{solution.paragraphs?.[0]?.slice(0, 180) || 'Explore connected audio and video communication for this application.'}</p>
            <span className="text-main-600">Explore solution <i className="ph ph-arrow-right" /></span>
          </Link>
        </div>
      ))}
    </div>
  );
}
