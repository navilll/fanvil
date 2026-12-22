import data from '@/data/fanvil.json';

export const products = data.products;
export const solutions = data.solutions;
export const allCategories = data.categories.map((c) => ({
  ...c,
  count: products.filter((p) => p.categorySlug === c.slug || p.categorySlugs?.includes(c.slug)).length,
}));

// Top-level categories (3 path segments in the sheet URL), with a cover image taken from a product in that category.
export const topCategories = data.categories
  .filter((c) => c.url.split('/').filter(Boolean).length === 3)
  .map((c) => {
    const items = products.filter((p) => p.categorySlug === c.slug || p.categorySlugs?.includes(c.slug));
    return { ...c, count: items.length, image: items[0]?.image };
  })
  .filter((c) => c.count > 0);

export const findProduct = (slug) => products.find((p) => p.slug === slug);
export const findModel = (prefix) => products.find((p) => p.name === prefix || p.name.startsWith(`${prefix} `) || p.name.startsWith(`${prefix}/`));
export const inCategory = (slug) => products.filter((p) => p.categorySlug === slug || p.categorySlugs?.includes(slug));
export const byName = (list) => list.map(findModel).filter(Boolean);
