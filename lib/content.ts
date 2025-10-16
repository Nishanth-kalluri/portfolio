import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content/posts')
const projectsDirectory = path.join(process.cwd(), 'content/projects')

export interface PostMatter {
  title: string
  slug: string
  date: string
  tags: string[]
  excerpt: string
  cover?: string
}

export interface Post extends PostMatter {
  content: string
  readingMinutes: number
}

export interface ProjectMatter {
  title: string
  slug: string
  year: number
  featured: boolean
  tags: string[]
  repoUrl?: string
  liveUrl?: string
  excerpt?: string
}

export interface Project extends ProjectMatter {
  content: string
  readingMinutes: number
}

function getReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).length
  return Math.ceil(words / 200)
}

function ensureDirectory(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

// Posts
export function getAllPosts(): Post[] {
  ensureDirectory(postsDirectory)
  
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory).filter(fn => fn.endsWith('.mdx'))
  
  const posts = fileNames.map((fileName) => {
    const fullPath = path.join(postsDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      ...(data as PostMatter),
      content,
      readingMinutes: getReadingMinutes(content),
    }
  })

  return posts.sort((a, b) => (a.date > b.date ? -1 : 1))
}

export function getPostBySlug(slug: string): Post | null {
  ensureDirectory(postsDirectory)
  
  const files = fs.readdirSync(postsDirectory).filter(fn => fn.endsWith('.mdx'))
  const fileName = files.find(fn => fn.replace(/\.mdx$/, '') === slug)
  
  if (!fileName) return null

  const fullPath = path.join(postsDirectory, fileName)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    ...(data as PostMatter),
    content,
    readingMinutes: getReadingMinutes(content),
  }
}

export function getAdjacentPosts(slug: string): { prev: Post | null; next: Post | null } {
  const posts = getAllPosts()
  const currentIndex = posts.findIndex(p => p.slug === slug)
  
  return {
    prev: currentIndex > 0 ? posts[currentIndex - 1] : null,
    next: currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null,
  }
}

// Projects
export function getAllProjects(): Project[] {
  ensureDirectory(projectsDirectory)
  
  if (!fs.existsSync(projectsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(projectsDirectory).filter(fn => fn.endsWith('.mdx'))
  
  const projects = fileNames.map((fileName) => {
    const fullPath = path.join(projectsDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      ...(data as ProjectMatter),
      content,
      readingMinutes: getReadingMinutes(content),
    }
  })

  return projects.sort((a, b) => b.year - a.year)
}

export function getProjectBySlug(slug: string): Project | null {
  ensureDirectory(projectsDirectory)
  
  const files = fs.readdirSync(projectsDirectory).filter(fn => fn.endsWith('.mdx'))
  const fileName = files.find(fn => fn.replace(/\.mdx$/, '') === slug)
  
  if (!fileName) return null

  const fullPath = path.join(projectsDirectory, fileName)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    ...(data as ProjectMatter),
    content,
    readingMinutes: getReadingMinutes(content),
  }
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter(p => p.featured).slice(0, 3)
}
