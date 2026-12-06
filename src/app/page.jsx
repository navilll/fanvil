import Link from 'next/link';
import data from '@/data/fanvil.json';
import { FanvilShell, ProductCard } from '@/components/FanvilSite';
import HomeHeroSlider from '@/components/HomeHeroSlider';
import HomeSectionMotion from '@/components/HomeSectionMotion';
import HomeTestimonialsSlider from '@/components/HomeTestimonialsSlider';

export const metadata = {
  title: 'MarketPro | Fanvil IP Phones & Communication Solutions',
  description: 'Explore Fanvil SIP phones, video door phones, intercoms, gateways and industry communication solutions at MarketPro.',
};

const featuredModels = ['V67', 'V66 Pro', 'V65', 'V64', 'i66', 'i63', 'H5W', 'X210'];

const sampleTestimonials = [
  {
    quote: 'A flexible range of business phones makes it easier to choose the right setup for each team and workspace.',
    audience: 'Business telephony',
    icon: 'ph-phone-call',
  },
  {
    quote: 'Video door phones and intercom options help teams plan a clear visitor communication experience.',
    audience: 'Smart access',
    icon: 'ph-shield-check',
  },
  {
    quote: 'Desk phones and hospitality devices give teams options for consistent communication across guest spaces.',
    audience: 'Hospitality',
    icon: 'ph-buildings',
  },
];

function findModel(prefix) {
  return data.products.find((product) => product.name.startsWith(`${prefix} `));
}

export default function Home() {
  const products = featuredModels.map(findModel).filter(Boolean);
  const heroProducts = [
    'V67 Flagship Smart Video Phone',
    'i66 Face Recognition Door Phone',
    'X210 High-end Enterprise IP Phone',
  ]
    .map((name) => data.products.find((product) => product.name === name))
    .filter(Boolean);
  const spotlight = findModel('V66 Pro');
  const categories = [
    ['SIP Phones', 'ph-phone'],
    ['SIP Security Industry Products', 'ph-shield-check'],
    ['Media Gateway', 'ph-plugs-connected'],
    ['2-Wire Products', 'ph-git-branch'],
    ['Headset', 'ph-headset'],
    ['Service Platform', 'ph-cloud'],
    ['Door Phone', 'ph-door'],
    ['Indoor Station', 'ph-house-line'],
  ]
    .map(([title, icon]) => ({
      ...data.categories.find((category) => category.title === title),
      icon,
    }))
    .filter((category) => category.slug);
  const heroTitleProducts = heroProducts;
  const quickPicks = ['i66', 'H5W', 'V65'].map(findModel).filter(Boolean);
  const trending = ['X210', 'i63', 'V64', 'V67'].map(findModel).filter(Boolean);
  const showcaseProduct = findModel('X210');
  const showcaseGroups = [
    { title: 'Trending Items', models: ['V67', 'V66 Pro', 'X210'] },
    { title: 'Desk Phones', models: ['V65', 'V64', 'H5W'] },
    { title: 'Door & Intercom', models: ['i66', 'i63', 'i60'] },
  ].map((group) => ({
    ...group,
    products: group.models.map(findModel).filter(Boolean),
  }));

  return (
    <FanvilShell showBenefits={false}>
      <div className="fv-home">
        <HomeSectionMotion />
        <div className="fv-home-hero-wrap">
          <HomeHeroSlider products={heroTitleProducts} />
        </div>

        <section className="container container-lg fv-home-categories" aria-labelledby="home-categories-heading">
          <div className="fv-home-section-heading">
            <div>
              <span className="fv-home-overline">FIND THE RIGHT FIT</span>
              <h2 id="home-categories-heading">Shop by category</h2>
            </div>
            <Link href="/shop">Browse all products <i className="ph ph-arrow-right" /></Link>
          </div>
          <div className="fv-home-category-grid">
            {categories.map((category) => (
              <Link href={`/shop?category=${category.slug}`} key={category.slug} className="fv-home-category">
                <span className="fv-home-category-icon"><i className={`ph ${category.icon}`} /></span>
                <strong>{category.title}</strong>
                <span className="fv-home-category-arrow"><i className="ph ph-arrow-up-right" /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="fv-home-benefits" aria-label="MarketPro service benefits">
          <div className="container container-lg fv-home-benefits-grid">
            <div><i className="ph ph-phone-call" /><span><strong>Business-ready devices</strong><small>Communication for every workspace</small></span></div>
            <div><i className="ph ph-shield-check" /><span><strong>Connected security</strong><small>Smarter access and intercom</small></span></div>
            <div><i className="ph ph-buildings" /><span><strong>Industry solutions</strong><small>Office, hospitality and healthcare</small></span></div>
            <div><i className="ph ph-files" /><span><strong>Product resources</strong><small>Official manuals and downloads</small></span></div>
          </div>
        </section>

        <section className="fv-home-featured" aria-labelledby="home-featured-heading">
          <div className="container container-lg">
            <div className="fv-home-section-heading">
              <div>
                <span className="fv-home-overline">FANVIL FAVOURITES</span>
                <h2 id="home-featured-heading">Featured products</h2>
              </div>
              <Link href="/shop">View the collection <i className="ph ph-arrow-right" /></Link>
            </div>
            <div className="row g-3">
              {products.slice(0, 5).map((product) => (
                <div className="col-6 col-md-4 col-xl" key={product.slug}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container container-lg fv-home-deals" aria-labelledby="home-deals-heading">
          <div className="fv-home-deal-feature">
            {spotlight && (
              <>
                <img src={spotlight.image} alt="" loading="lazy" />
                <span className="fv-home-overline">FEATURED DEVICE</span>
                <h2 id="home-deals-heading">Meet the V66 Pro</h2>
                <p>Premium business communication, thoughtfully designed.</p>
                <Link href={`/products/${spotlight.slug}`}>Discover the V66 Pro <i className="ph ph-arrow-up-right" /></Link>
              </>
            )}
          </div>
          <div className="fv-home-deal-list">
            <div className="fv-home-deal-heading">
              <span className="fv-home-overline">EXPLORE THE RANGE</span>
              <h2>Popular picks</h2>
            </div>
            {quickPicks.map((product) => (
              <Link href={`/products/${product.slug}`} className="fv-home-deal-product" key={product.slug}>
                <img src={product.image} alt={product.name} loading="lazy" />
                <span><strong>{product.name}</strong><small>{product.category}</small></span>
                <i className="ph ph-arrow-up-right" />
              </Link>
            ))}
          </div>
        </section>

        <section className="fv-home-bestsellers" aria-labelledby="home-bestsellers-heading">
          <div className="container container-lg">
            <div className="fv-home-section-heading">
              <div>
                <span className="fv-home-overline">EXPLORE WHAT’S POPULAR</span>
                <h2 id="home-bestsellers-heading">Frequently explored</h2>
              </div>
              <div className="fv-home-filter-links">
                <Link href="/shop">All products</Link>
                <Link href="/shop?category=sip-phones">Business phones</Link>
                <Link href="/shop?category=sip-security-industry-products">Smart access</Link>
                <Link href="/shop?category=headset">Headsets</Link>
              </div>
            </div>
            <div className="fv-home-product-grid">
              {products.map((product) => <ProductCard product={product} key={product.slug} />)}
            </div>
          </div>
        </section>

        <section className="container container-lg fv-home-showcase" aria-label="Explore popular Fanvil products">
          <div className="fv-home-showcase-promo">
            {showcaseProduct && <img src={showcaseProduct.image} alt="" loading="lazy" />}
            <div>
              <span>FANVIL PRODUCT COLLECTION</span>
              <h2>Find the right device for your team</h2>
              <Link href="/shop">Explore the catalogue <i className="ph ph-arrow-right" /></Link>
            </div>
          </div>
          {showcaseGroups.map((group) => (
            <div className="fv-home-showcase-group" key={group.title}>
              <div className="fv-home-showcase-heading">
                <h3>{group.title}</h3>
                <Link href="/shop" aria-label={`Browse ${group.title}`}><i className="ph ph-arrow-right" /></Link>
              </div>
              <div className="fv-home-showcase-list">
                {group.products.map((product) => (
                  <Link href={`/products/${product.slug}`} className="fv-home-showcase-product" key={product.slug}>
                    <img src={product.image} alt="" loading="lazy" />
                    <span><strong>{product.name}</strong><small>{product.category}</small><b>View product</b></span>
                    <i className="ph ph-arrow-up-right" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="fv-home-trending" aria-labelledby="home-trending-heading">
          <div className="container container-lg">
            <div className="fv-home-section-heading">
              <div>
                <span className="fv-home-overline">BUILT FOR CONNECTED SPACES</span>
                <h2 id="home-trending-heading">Trending products</h2>
              </div>
              <Link href="/shop">Explore the catalogue <i className="ph ph-arrow-right" /></Link>
            </div>
            <div className="fv-home-trending-grid">
              {trending.map((product) => (
                <Link href={`/products/${product.slug}`} className="fv-home-trending-card" key={product.slug}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span><small>{product.category}</small><strong>{product.name}</strong><b>Request a quote <i className="ph ph-arrow-up-right" /></b></span>
                </Link>
              ))}
            </div>
            <div className="fv-home-resources">
              <div className="fv-home-section-heading">
                <div>
                  <span className="fv-home-overline">KEEP EXPLORING</span>
                  <h2>Ideas and resources for your next project</h2>
                </div>
              </div>
              <div className="fv-home-resource-grid">
                <Link href="/solutions"><i className="ph ph-buildings" /><span><strong>Find your industry solution</strong><small>Explore communication for your space.</small></span><i className="ph ph-arrow-up-right" /></Link>
                <Link href="/support"><i className="ph ph-book-open-text" /><span><strong>Product guides and downloads</strong><small>Get the information you need to get started.</small></span><i className="ph ph-arrow-up-right" /></Link>
                <Link href="/about"><i className="ph ph-globe-hemisphere-west" /><span><strong>Discover Fanvil</strong><small>Learn about connected audio and video.</small></span><i className="ph ph-arrow-up-right" /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="fv-home-testimonials" aria-labelledby="home-testimonials-heading">
          <div className="container container-lg">
            <div className="fv-home-section-heading">
              <div>
                <span className="fv-home-overline">SAMPLE TESTIMONIALS</span>
                <h2 id="home-testimonials-heading">What teams value in Fanvil solutions</h2>
                <p className="fv-home-testimonial-disclaimer">
                  Illustrative placeholder quotes — replace with verified customer feedback before publishing.
                </p>
              </div>
            </div>
            <HomeTestimonialsSlider testimonials={sampleTestimonials} />
          </div>
        </section>
      </div>
    </FanvilShell>
  );
}
