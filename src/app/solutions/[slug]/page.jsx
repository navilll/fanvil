import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import { solutions } from '@/lib/data';

export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `${solutions.find((s) => s.slug === slug)?.title || 'Solution'} | Fanvil` };
}

export default async function Solution({ params }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHead title={s.title} crumbs={[['/solutions', 'Solutions']]} />
      <article className="wrap section article">
        {s.paragraphs.map((t, k) => <p key={k}>{t}</p>)}
        <div className="simgs">{s.images.map((src, k) => <img key={src} src={src} alt={`${s.title} ${k + 1}`} loading="lazy" />)}</div>
        <div className="quotebox">
          <div><h4>Build your communication solution</h4><p>Explore the catalogue or tell us about your application.</p></div>
          <span className="row-btns">
            <Link href="/products" className="btn btn-dark">Products</Link>
            <Link href="/contact" className="btn btn-red">Contact us <Icon name="arrowUR" size={16} /></Link>
          </span>
        </div>
        <a className="more-link" href={s.source} target="_blank" rel="noreferrer">View the official Fanvil solution <Icon name="arrowUR" size={16} /></a>
      </article>
    </>
  );
}
