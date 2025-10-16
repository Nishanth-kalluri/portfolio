import { site } from '@/content/site'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-left">
            <p>&copy; {year} {site.name}. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <a href={site.socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.socials.x} target="_blank" rel="noopener noreferrer">
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
