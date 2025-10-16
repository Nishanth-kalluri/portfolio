export interface ExperienceItem {
  company: string
  role: string
  startDate: string
  endDate: string
  location?: string
  bullets: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: "Example Tech Corp",
    role: "Senior Backend Engineer",
    startDate: "2023-06",
    endDate: "Present",
    location: "Remote",
    bullets: [
      "Architected distributed event-driven systems handling 10M+ requests/day",
      "Reduced API latency by 60% through database optimization and caching strategies",
      "Led migration from monolith to microservices using Kubernetes and gRPC",
      "Mentored 3 junior engineers on system design and best practices"
    ]
  },
  {
    company: "Startup Inc",
    role: "Backend Engineer",
    startDate: "2021-08",
    endDate: "2023-05",
    location: "San Francisco, CA",
    bullets: [
      "Built real-time features using WebSockets and Redis pub/sub",
      "Implemented CI/CD pipelines reducing deployment time by 70%",
      "Designed and developed RESTful APIs serving 100K+ daily active users",
      "Integrated OpenAI APIs for AI-powered features"
    ]
  },
  {
    company: "Tech Solutions",
    role: "Software Engineer Intern",
    startDate: "2021-05",
    endDate: "2021-08",
    location: "New York, NY",
    bullets: [
      "Developed internal tools using Node.js and PostgreSQL",
      "Optimized database queries improving performance by 40%",
      "Collaborated with cross-functional teams on feature development"
    ]
  }
]
