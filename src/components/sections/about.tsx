import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { focusAreas } from "@/data/skills";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading index="01" label="about" title="What I do" />
      <p className="mb-10 max-w-3xl text-lg text-muted-foreground">{profile.about}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((area, index) => (
          <Card key={area.title} className="transition-colors hover:border-primary/50">
            <CardHeader>
              <p className="mb-2 font-mono text-xs text-primary">0{index + 1}</p>
              <CardTitle>{area.title}</CardTitle>
              <CardDescription>{area.description}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </div>
    </section>
  );
}
