import Link from 'next/link';
import { notFound } from 'next/navigation';
import blog from '@/data/fanvil-blogs.json';
import { PageHead } from '@/components/Shell';

export function generateStaticParams() {
  return blog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  params = await params;
  const post = blog.find((item) => item.slug === params.slug);
  if (!post) return {};
  return { title: `${post.title} | Fanvil India`, description: post.excerpt };
}

export default async function BlogDetail({ params }) {
  params = await params;
  const post = blog.find((item) => item.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHead title={post.title} subtitle="Fanvil India blog article" crumbs={[['/blog', 'Blog']]} />
      <article className="wrap section blog-detail">
        {post.image && <img className="blog-detail-cover" src={post.image} alt="" />}
        <div className="blog-detail-body">
          <p className="lead">{post.excerpt}</p>
          {post.sections?.map((section) => (
            <section key={section.title} className="blog-detail-section">
              <h2>{section.title}</h2>
              {section.points?.length ? (
                <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>
              ) : <p>Explore this topic in relation to the Fanvil products and communication solutions covered by this article.</p>}
            </section>
          ))}
          <p className="blog-source-note">Content summary adapted from the Fanvil India blog.</p>
          <div className="row-btns">
            <Link href="/products" className="btn btn-red">Browse products</Link>
            <Link href="/blog" className="btn btn-outline">Back to blog</Link>
          </div>
        </div>
      </article>
    </>
  );
}
