import Link from 'next/link'
import { site } from '@/content/site'
import { getAllPosts, getFeaturedProjects } from '@/lib/content'
import { Card } from '@/components/card'

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 3)
  const featuredProjects = getFeaturedProjects()

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{site.name}</h1>
          <p className="hero-subtitle">{site.title}</p>
          <p className="hero-description">{site.description}</p>
          <div className="hero-cta">
            <Link href="/projects" className="button button-primary">
              View Projects
            </Link>
            <Link href="/contact" className="button button-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <div className="container">
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
            <Link href="/projects" className="section-link">
              View all →
            </Link>
          </div>
          <div className="grid">
            {featuredProjects.map((project) => (
              <Card
                key={project.slug}
                title={project.title}
                href={`/projects/${project.slug}`}
                year={project.year}
                tags={project.tags}
                excerpt={project.excerpt}
                links={{ repo: project.repoUrl, live: project.liveUrl }}
              />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Latest Posts</h2>
            <Link href="/blog" className="section-link">
              View all →
            </Link>
          </div>
          <div className="list">
            {latestPosts.map((post) => (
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
        </section>
      </div>
    </>
  )
}
