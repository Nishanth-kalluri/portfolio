import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export const revalidate = 60;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { q?: string; tag?: string; page?: string };
}) {
  const query = searchParams.q || "";
  const tag = searchParams.tag || "";
  const page = parseInt(searchParams.page || "1");
  const perPage = 9;

  let posts: any[] = [];
  let total = 0;
  let allTags: string[] = [];

  try {
    const where: any = { published: true };
    
    if (tag) {
      where.tags = { has: tag };
    }

    if (query) {
      where.OR = [
        { title: { contains: query, mode: "insensitive" } },
        { excerpt: { contains: query, mode: "insensitive" } },
      ];
    }

    [posts, total] = await Promise.all([
      db.post.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * perPage,
        take: perPage,
      }),
      db.post.count({ where }),
    ]);

    // Get all unique tags
    const allPosts = await db.post.findMany({ where: { published: true }, select: { tags: true } });
    allTags = Array.from(new Set(allPosts.flatMap((p: any) => p.tags)));
  } catch (error) {
    console.error("Error fetching blog posts:", error);
  }

  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold">Blog</h1>
        <p className="text-muted-foreground">
          Thoughts on software engineering, distributed systems, and AI
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 flex gap-4">
        <Input placeholder="Search posts..." defaultValue={query} className="max-w-xs" />
      </div>

      {/* Tags */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Link href="/blog">
          <Badge variant={!tag ? "default" : "outline"}>All</Badge>
        </Link>
        {allTags.map((t) => (
          <Link key={t} href={`/blog?tag=${t}`}>
            <Badge variant={tag === t ? "default" : "outline"}>{t}</Badge>
          </Link>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-2 flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <CardTitle className="line-clamp-2">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </CardTitle>
              <CardDescription>
                {formatDate(post.createdAt)} • {post.readingMinutes || 5} min read
              </CardDescription>
            </CardHeader>
            {post.excerpt && (
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={`/blog?page=${p}${tag ? `&tag=${tag}` : ""}${query ? `&q=${query}` : ""}`}
            >
              <Badge variant={p === page ? "default" : "outline"}>{p}</Badge>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
