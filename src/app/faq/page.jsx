import Link from 'next/link';
import Icon from '@/components/Icon';
import { PageHead } from '@/components/Shell';
import { SITE } from '@/lib/site';
import styles from './faq.module.css';

export const metadata = {
  title: 'Frequently Asked Questions | Fanvil India',
  description: 'Get help choosing Fanvil devices, requesting quotes and demos, arranging delivery and finding technical support in India.',
};

const faqs = [
  {
    question: 'What products does Fanvil India supply?',
    answer: <>Our <Link href="/products">product catalogue</Link> includes IP desk phones, hotel phones, video phones, SIP intercoms, door phones, paging speakers, gateways and headsets.</>,
  },
  {
    question: 'How do I choose a phone for my business?',
    answer: <>Start with who will use the phone. A receptionist may need quick access to many extensions, while a hotel guest may only need a few service keys. Browse our <Link href="/solutions">industry solutions</Link> or tell us about your team and call volume.</>,
  },
  {
    question: 'Will a Fanvil device work with my existing phone system?',
    answer: <>Compatibility depends on the device and your phone system. Share the Fanvil model, your PBX or VoIP provider, and the features you need with our <Link href="/contact">technical team</Link> before ordering.</>,
  },
  {
    question: 'Can I see a product demo before buying?',
    answer: <>Yes. Call <a href={SITE.tel}>{SITE.phone}</a> to arrange a free online demo. Mention the device and any features you want to see.</>,
  },
  {
    question: 'How do I request a price quote?',
    answer: <>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the model, quantity and delivery location. You can also prepare an enquiry on the <Link href="/contact">contact page</Link>. The form downloads a file to your device. Attach it to your email to send it to our team.</>,
  },
  {
    question: 'Do you offer bulk pricing or dealer partnerships?',
    answer: <>Yes. We offer special pricing for bulk orders and projects. Resellers and system integrators can <Link href="/contact">contact sales</Link> with their company details, product requirements and expected quantities to discuss partnership options.</>,
  },
  {
    question: 'Do you ship across India?',
    answer: <>Yes, we ship across India. Share your PIN code and the models you need with our sales team to check availability and estimated delivery time.</>,
  },
  {
    question: 'Where can I find a local Fanvil sales contact?',
    answer: <>Choose your city or state on the <Link href="/locations">Locations page</Link> for sales contact details. For office addresses and opening hours, see our <Link href="/contact">branch directory</Link>.</>,
  },
  {
    question: 'How can I get technical support after purchase?',
    answer: <>Call <a href={SITE.tel}>{SITE.phone}</a> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Include your device model, a description of the issue and any error message so our team can help you troubleshoot.</>,
  },
  {
    question: 'What if my Fanvil model has reached end of life?',
    answer: <>Find your model on the <Link href="/eol-products">EOL Products page</Link> and select “Ask for replacement” to start an enquiry. Include the features you want to keep so our team can recommend a suitable replacement.</>,
  },
];

export default function FAQ() {
  return (
    <>
      <PageHead title="Frequently Asked Questions" subtitle="Find help with Fanvil products, orders and technical support." />
      <div className={`wrap section ${styles.list}`}>
        {faqs.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}<Icon name="down" size={20} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
      <section className="wrap cta">
        <div><h2>Still have a question?</h2><p>Talk to our sales and technical support team.</p></div>
        <Link href="/contact" className="btn btn-light">Contact us <Icon name="arrowUR" size={16} /></Link>
      </section>
    </>
  );
}
