import type { Metadata } from 'next'
import { getAllProjects } from '@/lib/content'
import { Card } from '@/components/card'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A collection of projects I\'ve built and shipped.',
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  return (
    <div className="container-wide">
      <div className="page-header">
        <h1 className="page-title">Projects</h1>
        <p className="page-description">
          A collection of projects I've built and shipped.
        </p>
      </div>

      <div className="grid">
        {projects.map((project) => (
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
    </div>
  )
}
