import Link from 'next/link';
import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import about from '@/data/about.json';

export const metadata = { title: `${about.title} – ${about.subtitle}`, description: about.intro.paragraphs[0] };

function Copy({ section }) {
  return section.paragraphs.map((text) => <p className="lead" key={text}>{text}</p>);
}

export default function About() {
  return (
    <>
      <PageHead title={about.title} subtitle={about.subtitle} />
      <section className="wrap section split">
        <div>
          <h2 className="h2">{about.intro.title}</h2>
          <Copy section={about.intro} />
          <div className="row-btns mt">
            <Link href="/products" className="btn btn-red">Explore products <Icon name="arrowUR" size={16} /></Link>
            <Link href="/locations" className="btn btn-outline">View locations</Link>
          </div>
        </div>
        <div className="glass-card mission">
          <span className="catcard-ic"><Icon name="building" /></span>
          <h2>{about.who.title}</h2>
          <Copy section={about.who} />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap grid g2">
          {[about.mission, about.vision].map((section, i) => (
            <div key={section.title} className="glass-card mission">
              <span className="catcard-ic"><Icon name={i ? 'globe' : 'spark'} /></span>
              <h2>{section.title}</h2>
              <Copy section={section} />
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2">{about.why.title}</h2>
        <Copy section={about.why} />
        <div className="grid g3 mt">
          {about.benefits.map(({ title, description }, i) => (
            <div key={title} className="glass-card branch">
              <span className="kicker">0{i + 1}</span>
              <h3>{title}</h3>
              <p className="muted">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="wrap split">
          <div>
            <h2 className="h2">{about.industries.title}</h2>
            <p className="lead">{about.industries.description}</p>
            <ul className="checks">
              {about.industries.items.map((item) => <li key={item}><Icon name="check" size={18} />{item}</li>)}
            </ul>
          </div>
          <div className="glass-card mission">
            <h2>{about.partner.title}</h2>
            <Copy section={about.partner} />
            <div><Link href="/contact" className="btn btn-red">Contact us <Icon name="arrowUR" size={16} /></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
