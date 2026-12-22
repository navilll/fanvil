import Link from 'next/link';
import Icon, { categoryIcon } from '@/components/Icon';
import HeroSlider from '@/components/HeroSlider';
import Rail from '@/components/Rail';
import Tabs from '@/components/Tabs';
import { ProductCard } from '@/components/Shell';
import CountUp from '@/components/CountUp';
import { topCategories, solutions, products, findProduct, findModel, inCategory } from '@/lib/data';
import { perks, branches, testimonials, SITE } from '@/lib/site';
import blog from '@/data/fanvil-blogs.json';

export const metadata = { title: 'Fanvil India | Authorized Supplier of Genuine Fanvil IP Phones' };

const heroDefs = [
  { m: 'V67', theme: 'dark', eyebrow: 'New standard for business calling', title: ['Every conversation,', 'beautifully clear.'], text: 'The V67 flagship smart video phone brings HD video and a premium touch experience to the desk.', cta: 'Explore the V67' , img: '/assets/b1.png' },
  { m: 'A308i', theme: 'red', eyebrow: 'Android console communication', title: ['All-in-one', 'visual collaboration.'], text: 'The A308i/A308 Android console phone combines touch, audio and video applications for modern workspaces.', cta: 'Explore the A308i/A308', img: '/assets/fanvil/5e82ec19eb7c7d.png' },
  { m: 'LINKVIL Smart', theme: 'light', eyebrow: 'Smart collaboration', title: ['Present. Share.', 'Collaborate smarter.'], text: 'LINKVIL smart interactive displays bring 4K visuals, responsive touch and wireless sharing to modern workspaces.', cta: 'Explore smart displays', img: '/assets/fanvil/display.webp' },
  { m: 'V66 Pro', theme: 'dark', eyebrow: 'Prime business communication', title: ['Executive power.', 'Effortless control.'], text: 'The V66 Pro combines a rotatable touch display, video calling and premium collaboration features.', cta: 'Explore the V66 Pro', img: '/assets/fanvil/124ddf1e43dd63.png' },
];

export default function Home() {
  const slides = heroDefs.map((d) => ({ ...d, product: findModel(d.m) })).filter((s) => s.product);
  const featuredCategorySlugs = [
    'x-series-ip-phone-call-center-phone',
    'v-series-business-ip-phone',
    'a-series-android-touch-screen-ip-phone',
    'xu-series-business-ip-phone',
    'linkvil-wireless-uc-products',
    'x300-series-business-ip-phone',
    'h-series-hotel-ip-phone',
    'sip-security-industry-products',
    'door-phone',
    'indoor-station',
  ];
  const featuredPinned = [
    findModel('X7A'),
    findModel('V67'),
    findModel('Fanvil A330'),
  ].filter(Boolean);
  const featuredCategoryProducts = featuredCategorySlugs
    .map((slug) => ({
      slug,
      product: inCategory(slug)[0],
      title: topCategories.find((category) => category.slug === slug)?.title || slug,
    }))
    .sort((a, b) => b.title.localeCompare(a.title))
    .map(({ slug, product }) => {
      if (slug === 'x-series-ip-phone-call-center-phone') return featuredPinned[0];
      if (slug === 'v-series-business-ip-phone') return featuredPinned[1];
      if (slug === 'a-series-android-touch-screen-ip-phone') return featuredPinned[2];
      return product;
    })
    .filter((p, index, list) => p && !list.slice(0, index).some((item) => item?.slug === p.slug));
  const featured = [...featuredPinned, ...featuredCategoryProducts]
    .filter((p, index, list) => p && !list.slice(0, index).some((item) => item?.slug === p.slug))
    .slice(0, 10);
  const promoA = findModel('V66 Pro');
  const promoB = findModel('i63');
  const tabDefs = [
    ['Desk phones and speakers', 'v-series-business-ip-phone', [
      'a320i-nurse-console-phone',
      'x6u-high-end-ip-phone',
      'x3sg-ip-phone',
      'a233-horn-speaker',
      'a212-wall-mounted-speaker',
      'a201-ceiling-speaker',
      'v65-prime-business-phone',
      'v64-prime-business-phone',
    ]],
    ['Door & intercom', 'audio-video-intercom', null],
    ['Hotel phones', 'h-series-hotel-ip-phone', null],
    ['Headsets', 'headset', null],
  ];
  const tabs = tabDefs.map(([label, slug, slugs]) => ({
    label,
    slug,
    products: slugs ? slugs.map(findProduct).filter(Boolean) : inCategory(slug).slice(0, 8),
  })).filter((t) => t.products.length);
  const trendingCategorySlugs = [
    'x-series-ip-phone-call-center-phone',
    'v-series-business-ip-phone',
    'a-series-android-touch-screen-ip-phone',
    'xu-series-business-ip-phone',
    'linkvil-wireless-uc-products',
    'x300-series-business-ip-phone',
  ];
  const trending = trendingCategorySlugs
    .map((slug) => inCategory(slug)[1])
    .filter((p, index, list) => p && !featured.some((item) => item.slug === p.slug) && !list.slice(0, index).some((item) => item?.slug === p.slug))
    .slice(0, 6);

  return (
    <>
      <HeroSlider slides={slides} />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...topCategories, ...topCategories, ...topCategories].map((c, k) => (<span key={k}>{c.title}<i /></span>))}
        </div>
      </div>

      <section className="wrap section">
        <div className="shead" data-reveal>
          <div><span className="kicker">Browse</span><h2>Shop by category</h2></div>
          <Link href="/products" className="more-link">All products <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="catgrid">
          {topCategories.map((c, k) => (
            <Link key={c.slug} href={`/products?category=${c.slug}`} className="catcard glass-card" data-reveal="bounce" style={{ '--i': k }}>
              <span className="catcard-ic"><Icon name={categoryIcon[c.slug]} size={22} /></span>
              <img src={c.image} alt="" loading="lazy" />
              <strong>{c.title}</strong>
              <small>{c.count} products</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="section mesh">
        <span className="blob b1" /><span className="blob b2" />
        <div className="wrap about-home">
          <div data-reveal="left">
            <span className="kicker">About Fanvil India</span>
            <h2 className="h2">Simplifying communication for businesses everywhere.</h2>
            <p className="lead">Authorized supplier of genuine Fanvil IP phones, intercoms and Audio &amp; Video IoT devices — operated by {SITE.operator} and serving India since 2010.</p>
            <div className="row-btns"><Link href="/about" className="btn btn-red">About us <Icon name="arrowUR" size={16} /></Link><Link href="/contact" className="btn btn-outline">Contact us</Link></div>
          </div>
          <div className="glass-grid">
            {[[products.length, '+', 'Fanvil products'], [solutions.length, '', 'Industry solutions'], [branches.length, '', 'Offices in India'], [2010, '', 'Serving since']].map(([n, sfx, l], k) => (
              <div key={l} className="glass-card statcard" data-reveal="bounce" style={{ '--i': k }}><strong><CountUp to={n} suffix={sfx} /></strong><span>{l}</span></div>
            ))}
          </div>
        </div>
        <div className="wrap perk-row">
          {perks.map(([ic, t, d], k) => (
            <div key={t} className="perk glass-card" data-reveal="zoom" style={{ '--i': k }}><span><Icon name={ic} size={24} /></span><strong>{t}</strong><small>{d}</small></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="shead" data-reveal>
            <div><span className="kicker">Favourites</span><h2>Featured products</h2></div>
          </div>
        </div>
        <div className="wrap" data-reveal>
          <Rail>{featured.map((p) => <div className="rail-item" key={p.slug}><ProductCard product={p} /></div>)}</Rail>
        </div>
      </section>

      <section className="wrap promos">
        {[[promoA, 'red', 'Premium business phone', 'Meet the V66 Pro'], [promoB, 'dark', 'Smart video door phone', 'Secure entry, simplified']].map(([p, t, k, h]) => p && (
          <Link key={p.slug} href={`/products/${p.slug}`} className={`promo promo-${t}`} data-reveal={t === 'red' ? 'left' : 'right'}>
            <div><span className="kicker">{k}</span><h3>{h}</h3><span className="btn btn-light">Discover <Icon name="arrowUR" size={16} /></span></div>
            <img src={p.image} alt={p.name} loading="lazy" />
          </Link>
        ))}
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="shead" data-reveal>
            <div><span className="kicker">Latest</span><h2>Explore the range</h2></div>
          </div>
          <div data-reveal><Tabs tabs={tabs} /></div>
        </div>
      </section>

      <section className="wrap section">
        <div className="shead" data-reveal>
          <div><span className="kicker">Trending</span><h2>Trending now</h2></div>
        </div>
        <div className="trend">
          {trending.map((p, k) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="trow glass-card" data-reveal="left" style={{ '--i': k }}>
              <img src={p.image} alt="" loading="lazy" />
              <span><small>{p.category}</small><strong>{p.name}</strong></span>
              <Icon name="arrowUR" size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="shead" data-reveal>
          <div><span className="kicker">Industries</span><h2>Solutions for connected spaces</h2></div>
          <Link href="/solutions" className="more-link">All solutions <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="grid g4">
          {solutions.filter((s) => s.images?.[0]).slice(0, 4).map((s, k) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="scard glass-card" data-reveal="bounce" style={{ '--i': k }}>
              <div className="scard-img"><img src={s.images[0]} alt="" loading="lazy" /></div>
              <h3>{s.title}</h3>
              <span className="more-link">Explore <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section mesh">
        <span className="blob b1" /><span className="blob b3" />
        <div className="wrap">
          <div className="shead" data-reveal><div><span className="kicker">Feedback</span><h2>Trusted by growing teams</h2></div></div>
          <div className="grid g3">
            {testimonials.map(([who, t], k) => (
              <figure key={who} className="glass-card quote-card" data-reveal="bounce" style={{ '--i': k }}>
                <div className="qmark">“</div><blockquote>{t}</blockquote><figcaption>{who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="shead" data-reveal>
          <div><span className="kicker">Blog</span><h2>From the Fanvil India blog</h2></div>
          <Link href="/blog" className="more-link">All articles <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="grid g3">
          {blog.slice(0, 3).map((p, k) => (
            <Link key={p.url} href={`/blog/${p.slug}`} className="post glass-card" data-reveal="bounce" style={{ '--i': k }}>
              {p.image && <img className="post-image" src={p.image} alt="" loading="lazy" />}
              <h3>{p.title}</h3><p className="muted clamp">{p.excerpt}</p>
              <span className="more-link">Read article <Icon name="arrowUR" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap locations" data-reveal="zoom">
        <div><span className="kicker">Find a location near you</span><h3>Mysuru · Bengaluru · Mumbai · Delhi · Noida</h3></div>
        <Link href="/contact" className="btn btn-dark">View branches <Icon name="arrowUR" size={16} /></Link>
      </section>

      <section className="wrap cta" data-reveal="zoom">
        <div>
          <h2>Need help choosing the right device?</h2>
          <p>Tell us about your project — quantities, application and installation — and our team will get back to you.</p>
        </div>
        <Link href="/contact" className="btn btn-light">Talk to our team <Icon name="arrowUR" size={16} /></Link>
      </section>
    </>
  );
}
