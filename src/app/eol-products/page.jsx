import Link from 'next/link';
import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import { eol } from '@/lib/site';

export const metadata = { title: 'EOL Products | Fanvil India' };

export default function Eol() {
  return (
    <>
      <PageHead title="EOL Products" subtitle="Models that have reached end of life. Contact us for the recommended replacement." />
      <section className="wrap section">
        <div className="grid g4">
          {eol.map(([model, type], k) => (
            <article key={model} className="eolcard glass-card" data-reveal="bounce" style={{ '--i': k % 4 }}>
              <span className="eolbadge">End of life</span>
              <strong>{model}</strong>
              <small>{type}</small>
              <Link href={`/contact?product=${encodeURIComponent(`${model} ${type} (replacement)`)}`} className="more-link">Ask for replacement <Icon name="arrow" size={16} /></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
