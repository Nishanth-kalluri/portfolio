import Link from 'next/link'
import { site } from '@/content/site'

export function SiteHeader() {
  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="logo">
          {site.name}
        </Link>
        <nav className="nav">
          <Link href="/blog">Blog</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
