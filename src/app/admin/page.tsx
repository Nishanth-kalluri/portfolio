import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Folder, Briefcase, Mail } from "lucide-react";
import { db } from "@/lib/db";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session || session.user.role !== "admin") {
    redirect("/");
  }

  let postsCount = 0;
  let projectsCount = 0;
  let experiencesCount = 0;
  let messagesCount = 0;

  try {
    [postsCount, projectsCount, experiencesCount, messagesCount] = await Promise.all([
      db.post.count(),
      db.project.count(),
      db.experience.count(),
      db.message.count({ where: { handled: false } }),
    ]);
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
  }

  const stats = [
    { title: "Posts", count: postsCount, icon: FileText, href: "/admin/posts" },
    { title: "Projects", count: projectsCount, icon: Folder, href: "/admin/projects" },
    { title: "Experiences", count: experiencesCount, icon: Briefcase, href: "/admin/experience" },
    { title: "Unread Messages", count: messagesCount, icon: Mail, href: "/admin/messages" },
  ];

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage your portfolio content</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.count}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/admin/posts/new" className="block text-sm hover:underline">
              → Create new blog post
            </Link>
            <Link href="/admin/projects/new" className="block text-sm hover:underline">
              → Add new project
            </Link>
            <Link href="/admin/experience/new" className="block text-sm hover:underline">
              → Add experience
            </Link>
            <Link href="/admin/messages" className="block text-sm hover:underline">
              → View messages
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
