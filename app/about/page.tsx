import type { Metadata } from 'next'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${site.name} and their work in backend engineering, distributed systems, and AI.`,
}

export default function AboutPage() {
  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">About Me</h1>
        <p className="page-description">
          A little bit about who I am and what I do.
        </p>
      </div>

      <div className="mdx-content">
        <section className="section">
          <h2>Hello!</h2>
          <p>
            I'm <strong>{site.name}</strong>, a software engineer specializing in backend development,
            distributed systems, and AI integration. I'm passionate about building resilient,
            high-performance systems that scale.
          </p>
          <p>
            My work focuses on designing low-latency services, implementing event-driven architectures,
            and integrating AI capabilities into production systems. I believe in writing clean,
            maintainable code and making thoughtful architectural decisions.
          </p>
          <p>
            When I'm not coding, I enjoy exploring new technologies, contributing to open source,
            and sharing knowledge through technical writing.
          </p>
        </section>

        <section className="section">
          <h2>Skills & Technologies</h2>
          <div className="skills">
            <span className="skill">Node.js</span>
            <span className="skill">TypeScript</span>
            <span className="skill">Python</span>
            <span className="skill">Go</span>
            <span className="skill">PostgreSQL</span>
            <span className="skill">Redis</span>
            <span className="skill">MongoDB</span>
            <span className="skill">Docker</span>
            <span className="skill">Kubernetes</span>
            <span className="skill">AWS</span>
            <span className="skill">gRPC</span>
            <span className="skill">GraphQL</span>
            <span className="skill">Next.js</span>
            <span className="skill">React</span>
            <span className="skill">OpenAI API</span>
            <span className="skill">System Design</span>
          </div>
        </section>

        <section className="section">
          <h2>Currently</h2>
          <p>
            Building scalable backend systems and exploring the intersection of distributed
            systems and AI. Always learning, always building.
          </p>
        </section>
      </div>
    </div>
  )
}
