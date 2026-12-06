import {notFound} from 'next/navigation';
import Link from 'next/link';
import data from '@/data/fanvil.json';
import {FanvilShell,PageTitle} from '@/components/FanvilSite';
export function generateStaticParams(){return data.solutions.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const s=data.solutions.find(s=>s.slug===slug);return {title:`${s?.title||'Solution'} | MarketPro`}}
export default async function Solution({params}){const {slug}=await params;const s=data.solutions.find(s=>s.slug===slug);if(!s)notFound();return <FanvilShell><PageTitle title={s.title}/><article className="container container-lg fv-section fv-article">{s.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{s.images.map((src,i)=><img className="fv-solution-image" src={src} key={src} alt={`${s.title} overview ${i+1}`} loading="lazy"/>)}<div className="fv-quote-box"><h4>Build your communication solution</h4><p>Explore the Fanvil catalog or contact us to discuss your application.</p><Link href="/shop" className="btn btn-main rounded-pill">Explore products →</Link> <Link href="/contact" className="fv-text-link">Discuss your project</Link></div><a className="fv-source-link" href={s.source} target="_blank" rel="noreferrer">View the official Fanvil solution ↗</a></article></FanvilShell>}
