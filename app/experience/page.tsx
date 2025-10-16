import type { Metadata } from 'next'
import { site } from '@/content/site'
import { experience } from '@/content/experience'

export const metadata: Metadata = {
  title: 'Experience',
  description: `Professional experience and work history of ${site.name}.`,
}

export default function ExperiencePage() {
  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Experience</h1>
        <p className="page-description">
          My professional journey in software engineering.
        </p>
      </div>

      <div className="timeline">
        {experience.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-header">
              <div className="timeline-role">{item.role}</div>
              <div className="timeline-company">{item.company}</div>
            </div>
            <div className="timeline-meta">
              {new Date(item.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} 
              {' — '}
              {item.endDate === 'Present' 
                ? 'Present' 
                : new Date(item.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              {item.location && ` • ${item.location}`}
            </div>
            <ul className="timeline-bullets">
              {item.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
