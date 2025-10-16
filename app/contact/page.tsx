import type { Metadata } from 'next'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name}.`,
}

export default function ContactPage() {
  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Contact</h1>
        <p className="page-description">
          Let's connect and build something great together.
        </p>
      </div>

      <div className="contact-section">
        <p>
          The best way to reach me is via email. I'll do my best to respond within a few days.
        </p>
        
        <div className="contact-email">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>

        <p>
          You can also find me on:
        </p>

        <div className="hero-cta" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
          <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="button button-secondary">
            GitHub
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="button button-secondary">
            LinkedIn
          </a>
          <a href={site.socials.x} target="_blank" rel="noopener noreferrer" className="button button-secondary">
            X / Twitter
          </a>
        </div>
      </div>
    </div>
  )
}
