import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/Shell';
import Gallery from '@/components/Gallery';
import Icon from '@/components/Icon';
import ProductInfoTabs from '@/components/ProductInfoTabs';
import { products, findProduct } from '@/lib/data';
import productDetails from '@/data/product-details.json';

const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = findProduct(slug);
  return { title: p ? `${p.name} | Fanvil` : 'Product not found', description: p?.description?.slice(0, 160) };
}

export default async function Product({ params }) {
  const { slug } = await params;
  const p = findProduct(slug);
  if (!p) notFound();
  const { summary, overview = [], specifications = [], tables = [], datasheets = [] } = productDetails[slug] ?? {};
  const description = (summary || p.description || '').trim();
  const shortDescription = sentences.segment(description).containing(0)?.segment.trim() ?? '';
  const overviewDescription = description.slice(shortDescription.length).trimStart();
  const related = products.filter((x) => x.categorySlug === p.categorySlug && x.slug !== p.slug).slice(0, 4);
  return (
    <>
      <section className="wrap product-layout">
        <nav className="crumbs product-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><Icon name="right" size={14} />
          <Link href="/products">Products</Link><Icon name="right" size={14} />
          <Link href={`/products?category=${p.categorySlug}`}>{p.category}</Link>
        </nav>
        <header className="detail">
          <Gallery product={p} />
          <div className="product-intro">
            <h1>{p.name}</h1>
            {shortDescription && <p className="lead">{shortDescription}</p>}
            <Link className="btn btn-red" href={`/contact?product=${encodeURIComponent(p.name)}`}>
              Enquire about this product <Icon name="arrowUR" size={16} />
            </Link>
          </div>
        </header>
        <ProductInfoTabs key={p.slug} specifications={(specifications.length > 0 || tables.length > 0) && (
          <div className="product-technical">
            {specifications.length > 0 && (
              <dl className="product-specs">
                {specifications.map(([label, value], index) => (
                  <div key={`${label}-${index}`}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            )}
            {tables.map((rows, index) => (
              <div className="product-table-scroll" key={index} tabIndex={0} role="region" aria-label="Technical specifications table">
                <table className="product-table">
                  <tbody>
                    {rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map(({ text, cols, rows: span, heading }, columnIndex) => {
                          const Cell = heading ? 'th' : 'td';
                          return <Cell key={columnIndex} colSpan={cols} rowSpan={span}>{text}</Cell>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        )} downloads={datasheets.length > 0 && (
          <ul className="product-downloads">
            {datasheets.map(({ path, name }) => (
              <li key={path}>
                <a className="product-download" href={path} download={name}>
                  <Icon name="download" size={20} />
                  <span>{datasheets.length === 1 ? 'Download datasheet (PDF)' : name}</span>
                </a>
              </li>
            ))}
          </ul>
        )}>
          {(overviewDescription || overview.length > 0 || p.features?.length > 0) && <div className="product-overview">
            {overviewDescription && <p className="lead">{overviewDescription}</p>}
            {!overview.length && p.features?.length > 0 && (
              <ul className="checks">{p.features.map((f, index) => <li key={index}><Icon name="check" size={18} />{f}</li>)}</ul>
            )}
            {overview.map(({ image, text, width, height, heading, items }, index) => {
              if (image) return <img key={image} src={image} width={width} height={height} alt={`${p.name} detail graphic ${index + 1}`} loading="lazy" decoding="async" />;
              if (heading) return <h2 key={index}>{text}</h2>;
              if (items) return <ul key={index}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
              return <p key={index}>{text}</p>;
            })}
          </div>}
        </ProductInfoTabs>
      </section>
      {related.length > 0 && (
        <section className="wrap section">
          <div className="shead"><h2>More in this category</h2></div>
          <div className="grid g4">{related.map((x) => <ProductCard key={x.slug} product={x} />)}</div>
        </section>
      )}
    </>
  );
}
