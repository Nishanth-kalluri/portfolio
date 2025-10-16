import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const skills = {
  Backend: ["Node.js", "Python", "FastAPI", "Express", "PostgreSQL", "MongoDB", "Redis"],
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  DevOps: ["Docker", "Kubernetes", "AWS", "CI/CD", "GitHub Actions"],
  AI: ["LangChain", "OpenAI", "RAG Systems", "Vector DBs", "LLMs"],
};

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">About Me</h1>
          <p className="text-muted-foreground">
            Software engineer passionate about building scalable systems
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Bio</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p>
                  I'm a software engineer specializing in backend development, distributed systems,
                  and AI. I love building resilient, high-performance systems that solve real-world
                  problems.
                </p>
                <p>
                  Previously, I worked at SpringWorks Therapeutics building LLM infrastructure for
                  drug discovery, and at Piramal Finance developing microservices for financial
                  applications serving 500K+ users.
                </p>
                <p>
                  I hold an MS in Data Science from the University of Connecticut, where I focused
                  on machine learning, natural language processing, and distributed computing.
                </p>
                <p>
                  When I'm not coding, you'll find me reading research papers, contributing to open
                  source, or exploring new technologies.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(skills).map(([category, techs]) => (
                    <div key={category}>
                      <h3 className="mb-2 font-semibold">{category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {techs.map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Connect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild variant="outline" className="w-full justify-start">
                  <a href="https://github.com/Nishanth-kalluri" target="_blank" rel="noopener">
                    <Github className="mr-2 h-4 w-4" /> GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <a href="https://linkedin.com/in/nishanth-kalluri" target="_blank" rel="noopener">
                    <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <a href="https://twitter.com/nishanth_kalluri" target="_blank" rel="noopener">
                    <Twitter className="mr-2 h-4 w-4" /> Twitter
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <a href="mailto:nishanth@example.com">
                    <Mail className="mr-2 h-4 w-4" /> Email
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fun Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>☕ Coffee enthusiast</p>
                <p>📚 Avid reader of sci-fi</p>
                <p>🎮 Occasional gamer</p>
                <p>🏃 Marathon runner</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
