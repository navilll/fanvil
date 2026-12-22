import Link from 'next/link';
import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import locations from '@/data/locations.json';

export const metadata = {
  title: 'Locations | Fanvil India',
  description: 'Find Fanvil IP phone, intercom and speaker suppliers, distributors and sales contacts by city or state.',
};

export default function Locations() {
  return (
    <>
      <PageHead title="Locations" subtitle="Choose a city or state to find Fanvil products and sales contacts in your area." />
      <section className="wrap section">
        <div className="locations">
          <div><span className="kicker">India</span><h3>Nationwide supply and distribution</h3></div>
          <Link className="btn btn-dark" href="/locations/india">View nationwide services <Icon name="arrowUR" size={16} /></Link>
        </div>
        <h2 className="h2">Cities and states</h2>
        <div className="grid g4">
          {locations.filter(({ slug }) => slug !== 'india').map(({ slug, name }) => (
            <Link className="glass-card location-link" key={slug} href={`/locations/${slug}`}>
              {name}
              <Icon name="arrowUR" size={18} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
