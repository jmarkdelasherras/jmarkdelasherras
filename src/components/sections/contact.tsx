import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading index="06" label="contact" title="Let's connect" />
        <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
          I&apos;m interested in building useful things, improving cloud workflows, and learning from other developers.
          Have a project or idea in mind? Reach out.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
