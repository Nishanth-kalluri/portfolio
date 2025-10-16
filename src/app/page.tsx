import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Github, Linkedin, Mail, Twitter, Download } from "lucide-react";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export const revalidate = 60;

async function getRecentPosts() {
  try {
    const posts = await db.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    });
    return posts;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

async function getFeaturedProjects() {
  try {
    const projects = await db.project.findMany({
      where: { featured: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    });
    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

export default async function Home() {
  const [recentPosts, featuredProjects] = await Promise.all([
    getRecentPosts(),
    getFeaturedProjects(),
  ]);

  return (
    <div className="container py-12">
      <section className="mb-20 flex min-h-[60vh] flex-col justify-center">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Hi, I am Nishanth Kalluri
          </h1>
          <p className="mb-4 text-xl text-muted-foreground sm:text-2xl">
            Software Engineer  Backend, Distributed Systems, and AI
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Me</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
