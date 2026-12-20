import Link from 'next/link';
import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import { solutions } from '@/lib/data';
import { solutionList } from '@/lib/site';

export const metadata = { title: 'Solutions | Fanvil India' };

export default function Solutions() {
  const bySlug = Object.fromEntries(solutions.map((s) => [s.slug, s]));
  const used = new Set();
  const cards = solutionList.map(([title, slug]) => {
    const s = slug && bySlug[slug];
    if (s) used.add(slug);
    return { title, slug: s ? slug : null, image: s?.images?.[0] };
  });
  solutions.filter((s) => !used.has(s.slug)).forEach((s) => cards.push({ title: s.title, slug: s.slug, image: s.images?.[0] }));
  return (
    <>
      <PageHead title="Solutions" subtitle="Fanvil communication solutions for every industry and collaboration platform." />
      <section className="wrap section grid g3">
        {cards.map((c, k) => {
          const inner = (<>
            <div className="scard-img">{c.image ? <img src={c.image} alt="" loading="lazy" /> : <Icon name="building" size={46} strokeWidth={1.3} />}</div>
            <h3>{c.title}</h3>
            <span className="more-link">{c.slug ? 'Explore' : 'Enquire'} <Icon name="arrow" size={16} /></span>
          </>);
          return c.slug
            ? <Link key={c.title} href={`/solutions/${c.slug}`} className="scard glass-card" data-reveal="bounce" style={{ '--i': k % 3 }}>{inner}</Link>
            : <Link key={c.title} href={`/contact?product=${encodeURIComponent(c.title)}`} className="scard glass-card" data-reveal="bounce" style={{ '--i': k % 3 }}>{inner}</Link>;
        })}
      </section>
    </>
  );
}
