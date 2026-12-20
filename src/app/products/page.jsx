import { PageHead } from '@/components/Shell';
import Catalog from '@/components/Catalog';
import { products, topCategories, allCategories } from '@/lib/data';

export const metadata = { title: 'Products | Fanvil', description: 'Browse Fanvil IP phones, intercoms, door phones, gateways and accessories.' };

export default async function Shop({ searchParams }) {
  const sp = await searchParams;
  return (
    <>
      <PageHead title="Products" subtitle="Find the right device for your workspace, building or industry." />
      <Catalog key={`${sp.q || ''}|${sp.category || ''}`} products={products} categories={allCategories} initialQuery={sp.q || ''} initialCategory={sp.category || ''} />
    </>
  );
}
