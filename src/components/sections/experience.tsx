import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { experience } from "@/data/career";
import { yearsSince } from "@/lib/utils";

const fmt = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" });

export function ExperienceSection() {
  return (
    <section id="experience">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading index="04" label="experience" title="Where I've worked" />
        <ol className="space-y-10">
          {experience.map((job) => {
            const years = yearsSince(job.start);
            return (
              <li key={job.company + job.start} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-8">
                <p className="font-mono text-sm text-muted-foreground">
                  {fmt.format(new Date(job.start))} – {job.end ? fmt.format(new Date(job.end)) : "Present"}
                  {!job.end && years > 0 && <span className="block text-xs">{years}+ yrs</span>}
                </p>
                <div className="border-l border-border pl-5 md:pl-8">
                  <h3 className="text-xl font-semibold">{job.role}</h3>
                  <p className="text-muted-foreground">
                    {job.company} · {job.type}
                  </p>
                  <p className="text-sm text-muted-foreground">{job.location}</p>
                  <p className="mt-3 max-w-2xl">{job.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills">
                    {job.skills.map((s) => (
                      <li key={s}>
                        <Badge>{s}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
