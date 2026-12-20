import Link from 'next/link';
import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import CountUp from '@/components/CountUp';
import { aboutBlocks, perks, faqLike, testimonials, branches, SITE } from '@/lib/site';
import { products, solutions } from '@/lib/data';

export const metadata = { title: 'About Us | Fanvil India', description: 'Fanvil India is an authorized supplier of Fanvil IP phones and intercoms, operated by DCNET Solutions.' };

export default function About() {
  const stats = [[2010, '', 'Serving India since'], [products.length, '+', 'Fanvil products'], [solutions.length, '', 'Industry solutions'], [branches.length, '', 'Offices across India']];
  return (
    <>
      <PageHead title="About Us" subtitle="Trusted IP phone providers in India for business communication." />

      <section className="wrap section split">
        <div data-reveal="left">
          <span className="kicker">Who we are</span>
          <h2 className="h2">Simplifying communication for businesses everywhere.</h2>
          <p className="lead">{aboutBlocks[0][1]}</p>
          <p className="lead">{aboutBlocks[1][1]}</p>
          <div className="row-btns"><Link href="/products" className="btn btn-red">Explore products <Icon name="arrowUR" size={16} /></Link><Link href="/contact" className="btn btn-outline">Talk to us</Link></div>
        </div>
        <div className="glass-card mission" data-reveal="right">
          <span className="catcard-ic"><Icon name="spark" size={24} /></span>
          <h3>{aboutBlocks[2][0]}</h3>
          <p>{aboutBlocks[2][1]}</p>
          <ul className="checks">
            <li><Icon name="check" size={18} />Authorized Fanvil supplier</li>
            <li><Icon name="check" size={18} />Compatible with Teams, Zoom and 3CX</li>
            <li><Icon name="check" size={18} />Local sales and technical support</li>
          </ul>
        </div>
      </section>

      <section className="statband">
        <div className="wrap stats">
          {stats.map(([n, s, l], k) => (
            <div key={l} className="stat glass-dark" data-reveal="bounce" style={{ '--i': k }}><strong><CountUp to={n} suffix={s} /></strong><span>{l}</span></div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="shead" data-reveal><div><span className="kicker">Why choose us</span><h2>Everything you need in one place</h2></div></div>
        <div className="grid g3">
          {faqLike.map(([t, d], k) => (
            <div key={t} className="glass-card" data-reveal="bounce" style={{ '--i': k }}><h3>{t}</h3><p className="muted">{d}</p></div>
          ))}
        </div>
        <div className="grid g4 mt">
          {perks.map(([ic, t, d], k) => (
            <div key={t} className="perk" data-reveal="zoom" style={{ '--i': k }}><span><Icon name={ic} size={24} /></span><strong>{t}</strong><small>{d}</small></div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="shead" data-reveal><div><span className="kicker">Feedback</span><h2>What customers appreciate</h2></div></div>
          <div className="grid g3">
            {testimonials.map(([who, t], k) => (
              <figure key={who} className="glass-card quote-card" data-reveal="bounce" style={{ '--i': k }}>
                <div className="qmark">“</div><blockquote>{t}</blockquote><figcaption>{who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap cta" data-reveal="zoom">
        <div><h2>Need help choosing the right Fanvil device?</h2><p>Call {SITE.phone} or send us your requirements.</p></div>
        <Link href="/contact" className="btn btn-light">Contact us <Icon name="arrowUR" size={16} /></Link>
      </section>
    </>
  );
}
