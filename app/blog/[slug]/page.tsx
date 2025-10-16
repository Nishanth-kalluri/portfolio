import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllPosts, getPostBySlug, getAdjacentPosts } from '@/lib/content'
import { renderMDX } from '@/lib/mdx'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {}
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      tags: post.tags,
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const { prev, next } = getAdjacentPosts(slug)

  return (
    <div className="container">
      <article>
        <header className="page-header">
          <h1 className="page-title">{post.title}</h1>
          <div className="article-meta">
            <time>{new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}</time>
            <span>{post.readingMinutes} min read</span>
          </div>
        </header>

        <div className="mdx-content">{await renderMDX(post.content)}</div>

        {post.tags.length > 0 && (
          <div className="tags" style={{ marginTop: '3rem' }}>
            {post.tags.map((tag) => (
              <Link key={tag} href={`/blog?tag=${tag}`} className="tag">
                {tag}
              </Link>
            ))}
          </div>
        )}

        {(prev || next) && (
          <nav className="article-nav">
            {prev && (
              <Link href={`/blog/${prev.slug}`} className="article-nav-link">
                <div className="article-nav-label">← Previous</div>
                <div className="article-nav-title">{prev.title}</div>
              </Link>
            )}
            {next && (
              <Link href={`/blog/${next.slug}`} className="article-nav-link">
                <div className="article-nav-label">Next →</div>
                <div className="article-nav-title">{next.title}</div>
              </Link>
            )}
          </nav>
        )}
      </article>
    </div>
  )
}
