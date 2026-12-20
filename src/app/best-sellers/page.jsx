import { PageHead, ProductCard } from '@/components/Shell';
import { findProduct } from '@/lib/data';

export const metadata = { title: 'Best Sellers | Fanvil India' };

const productSlugs = [
  'ca400-all-in-one-conference-solution',
  'v62g-prime-business-phone',
  'x303g-enterprise-ip-phone',
  'x301w-entry-level-ip-phone',
  'h4-hotel-ip-phone',
  'w611w',
  'x303w-enterprise-ip-phone',
  'h6w-wi-fi-ip-phone',
];

export default function BestSellers() {
  const products = productSlugs.map(findProduct).filter(Boolean);

  return (
    <>
      <PageHead title="Best Sellers" subtitle="Our most popular Fanvil products for offices, hotels and connected workplaces." crumbs={[['/best-sellers', 'Best Sellers']]} />
      <section className="wrap section">
        <div className="grid g4">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>
    </>
  );
}
