import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/content'
import { Card } from '@/components/card'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on software engineering, distributed systems, and building great products.',
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>
}) {
  const allPosts = getAllPosts()
  const { tag } = await searchParams

  const posts = tag
    ? allPosts.filter((post) => post.tags.includes(tag))
    : allPosts

  const allTags = Array.from(
    new Set(allPosts.flatMap((post) => post.tags))
  ).sort()

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Blog</h1>
        <p className="page-description">
          Thoughts on software engineering, distributed systems, and building great products.
        </p>
      </div>

      {allTags.length > 0 && (
        <div className="tags" style={{ marginBottom: '2rem' }}>
          <a
            href="/blog"
            className={`tag ${!tag ? 'active' : ''}`}
            style={{ 
              background: !tag ? 'var(--fg)' : undefined,
              color: !tag ? 'var(--bg)' : undefined,
            }}
          >
            All
          </a>
          {allTags.map((t) => (
            <a
              key={t}
              href={`/blog?tag=${t}`}
              className={`tag ${tag === t ? 'active' : ''}`}
              style={{ 
                background: tag === t ? 'var(--fg)' : undefined,
                color: tag === t ? 'var(--bg)' : undefined,
              }}
            >
              {t}
            </a>
          ))}
        </div>
      )}

      {posts.length === 0 ? (
        <p style={{ color: 'var(--muted)', marginTop: '2rem' }}>
          No posts found{tag ? ` with tag "${tag}"` : ''}.
        </p>
      ) : (
        <div className="list">
          {posts.map((post) => (
            <Card
              key={post.slug}
              title={post.title}
              href={`/blog/${post.slug}`}
              date={post.date}
              tags={post.tags}
              excerpt={post.excerpt}
            />
          ))}
        </div>
      )}
    </div>
  )
}
