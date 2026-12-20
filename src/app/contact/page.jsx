import { PageHead } from '@/components/Shell';
import Enquiry from '@/components/Enquiry';
import Icon from '@/components/Icon';
import { SITE, branches } from '@/lib/site';

export const metadata = { title: 'Contact Us | Fanvil India' };

export default async function Contact({ searchParams }) {
  const sp = await searchParams;
  return (
    <>
      <PageHead title="Contact Us" subtitle="Find a location nearest you, or send us your product enquiry." />
      <div className="wrap section contact">
        <div data-reveal="left">
          <span className="kicker">Get in touch</span>
          <h2 className="h2">Let’s plan your communication setup.</h2>
          <div className="cinfo">
            <a href={SITE.tel} className="glass-card"><span className="catcard-ic"><Icon name="phone" /></span><div><small>Call us</small><strong>{SITE.phone}</strong></div></a>
            <a href={`mailto:${SITE.email}`} className="glass-card"><span className="catcard-ic"><Icon name="mail" /></span><div><small>Email</small><strong>{SITE.email}</strong></div></a>
            <a href={SITE.map} target="_blank" rel="noreferrer" className="glass-card"><span className="catcard-ic"><Icon name="globe" /></span><div><small>Visit our store</small><strong>{SITE.address}</strong></div></a>
          </div>
        </div>
        <div data-reveal="right"><Enquiry product={sp.product || ''} /></div>
      </div>

      <section className="wrap section">
        <div className="shead" data-reveal><div><span className="kicker">Branches</span><h2>Offices across India</h2></div></div>
        <div className="grid g3">
          {branches.map((b, k) => (
            <article key={b.city} className="branch glass-card" data-reveal="bounce" style={{ '--i': k % 3 }}>
              <span className="tag">{b.tag}</span>
              <h3>{b.city}</h3>
              <p className="muted">{b.address}</p>
              <a href={`tel:${b.phone.replace(/\s/g, '')}`}><Icon name="phone" size={16} /> {b.phone}</a>
              <a href={`mailto:${b.email}`}><Icon name="mail" size={16} /> {b.email}</a>
              <div className="hours">{b.hours.map((h) => <small key={h}>{h}</small>)}</div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
