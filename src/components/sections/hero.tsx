import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-4.0625rem)] items-center overflow-hidden">
      <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div>
          <p className="inline-flex rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            Open to opportunities
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Hey, I&apos;m {profile.firstName}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground sm:text-xl">{profile.name}</p>
          <p className="mt-6 max-w-xl text-lg text-foreground/90 sm:text-xl">{profile.tagline}</p>
          <p className="mt-4 font-mono text-sm text-muted-foreground">{profile.headline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#projects">View work</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Get in touch</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
