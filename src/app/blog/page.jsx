import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import Link from 'next/link';
import blog from '@/data/fanvil-blogs.json';

export const metadata = { title: 'Blog | Fanvil India' };

export default function Blog() {
  const [first, ...rest] = blog;
  return (
    <>
      <PageHead title="Blog" subtitle="Guides, product news and ideas for better business communication." />
      <section className="wrap section">
        <Link href={`/blog/${first.slug}`} className="featpost glass-card" data-reveal="zoom">
          <div className="featpost-art">{first.image && <img src={first.image} alt="" />}</div>
          <div><span className="tag">Latest</span><h2>{first.title}</h2><p className="lead">{first.excerpt}</p><span className="more-link">Read article <Icon name="arrowUR" size={16} /></span></div>
        </Link>
        <div className="grid g3 mt">
          {rest.map((p, k) => (
            <Link key={p.url} href={`/blog/${p.slug}`} className="post glass-card" data-reveal="bounce" style={{ '--i': k % 3 }}>
              {p.image && <img className="post-image" src={p.image} alt="" loading="lazy" />}
              <h3>{p.title}</h3>
              <p className="muted clamp">{p.excerpt}</p>
              <span className="more-link">Read article <Icon name="arrowUR" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
