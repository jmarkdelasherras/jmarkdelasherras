import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group flex flex-col transition-colors hover:border-primary/50">
      <CardHeader>
        <CardTitle className="font-mono">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col gap-4">
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <a href={project.repo} className="hover:text-primary">Code</a>
          <a href={project.demo} className="hover:text-primary">Demo</a>
        </div>
      </CardContent>
    </Card>
  );
}
