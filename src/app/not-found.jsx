import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="wrap section center">
      <h1 className="big404">404</h1>
      <p className="muted">We couldn't find that page.</p>
      <Link className="btn btn-red" href="/products">Browse products</Link>
    </section>
  );
}
