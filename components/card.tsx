import Link from 'next/link'

interface CardProps {
  title: string
  href: string
  date?: string
  tags?: string[]
  excerpt?: string
  year?: number
  links?: { repo?: string; live?: string }
}

export function Card({ title, href, date, tags, excerpt, year, links }: CardProps) {
  return (
    <article className="card">
      <Link href={href} className="card-link">
        <h3 className="card-title">{title}</h3>
        {(date || year) && (
          <time className="card-date">{date || year}</time>
        )}
        {excerpt && <p className="card-excerpt">{excerpt}</p>}
        {tags && tags.length > 0 && (
          <div className="tags">
            {tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>
      {links && (
        <div className="card-links">
          {links.repo && (
            <a href={links.repo} target="_blank" rel="noopener noreferrer">
              GitHub →
            </a>
          )}
          {links.live && (
            <a href={links.live} target="_blank" rel="noopener noreferrer">
              Live Demo →
            </a>
          )}
        </div>
      )}
    </article>
  )
}
