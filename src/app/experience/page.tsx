import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export const revalidate = 60;

export default async function ExperiencePage() {
  let experiences: any[] = [];
  
  try {
    experiences = await db.experience.findMany({
      orderBy: { order: "asc" },
    });
  } catch (error) {
    console.error("Error fetching experiences:", error);
  }

  return (
    <div className="container py-12">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold">Experience</h1>
        <p className="text-muted-foreground">My professional journey</p>
      </div>

      <div className="mx-auto max-w-3xl space-y-8">
        {experiences.map((exp) => (
          <Card key={exp.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-2">{exp.role}</CardTitle>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="h-4 w-4" />
                    <span className="font-medium">{exp.company}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(exp.startDate)} - {exp.endDate ? formatDate(exp.endDate) : "Present"}
                </div>
                {exp.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {exp.location}
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <ul className="mb-4 space-y-2">
                {exp.bullets.map((bullet: string, idx: number) => (
                  <li key={idx} className="text-sm">
                    • {bullet}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {exp.stack.map((tech: string) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
