import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllProjects, getProjectBySlug } from '@/lib/content'
import { renderMDX } from '@/lib/mdx'

export async function generateStaticParams() {
  const projects = getAllProjects()
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {}
  }

  return {
    title: project.title,
    description: project.excerpt || `${project.title} - A project by Nishanth Kalluri`,
    openGraph: {
      title: project.title,
      description: project.excerpt,
      type: 'article',
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="container">
      <article>
        <header className="page-header">
          <h1 className="page-title">{project.title}</h1>
          <div className="article-meta">
            <span>{project.year}</span>
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                View Source →
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live Demo →
              </a>
            )}
          </div>
        </header>

        <div className="mdx-content">{await renderMDX(project.content)}</div>

        {project.tags.length > 0 && (
          <div className="tags" style={{ marginTop: '3rem' }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  )
}
