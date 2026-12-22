import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import locations from '@/data/locations.json';
import { branches, SITE } from '@/lib/site';

export function generateStaticParams() {
  return locations.map(({ slug }) => ({ slug }));
}

async function getLocation(params) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);
  if (!location) notFound();
  return location;
}

export async function generateMetadata({ params }) {
  const { name, services } = await getLocation(params);
  return { title: `Fanvil in ${name} | Fanvil India`, description: services[0].paragraphs[0] };
}

export default async function Location({ params }) {
  const { name, services } = await getLocation(params);
  const office = branches.find((branch) => branch.city === name);
  const contact = office || SITE;

  return (
    <>
      <PageHead title={`Fanvil in ${name}`} crumbs={[[ '/locations', 'Locations' ]]} />
      <div className="wrap section location-detail">
        <section>
          <span className="kicker">Products and services</span>
          {services.map(({ title, paragraphs }) => (
            <article key={title}>
              <h2>{title}</h2>
              {paragraphs.map((text) => <p key={text} className="lead">{text}</p>)}
            </article>
          ))}
          <Link href="/products" className="btn btn-outline mt">Explore products <Icon name="arrowUR" size={16} /></Link>
        </section>
        <aside className="glass-card branch">
          <span className="kicker">{office?.tag || 'Sales enquiries'}</span>
          <h2>{office?.city || 'Fanvil India'}</h2>
          {office && <p className="muted">{office.address}</p>}
          <a href={`tel:${contact.phone.replace(/\s/g, '')}`}><Icon name="phone" size={16} />{contact.phone}</a>
          <a href={`mailto:${contact.email}`}><Icon name="mail" size={16} />{contact.email}</a>
          {office && <div className="hours">{office.hours.map((hours) => <small key={hours}>{hours}</small>)}</div>}
          <Link href="/contact" className="btn btn-outline mt">Send an enquiry <Icon name="arrowUR" size={16} /></Link>
        </aside>
      </div>
    </>
  );
}
