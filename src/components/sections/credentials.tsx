import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { certifications, education } from "@/data/career";

export function Credentials() {
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading index="05" label="credentials" title="Certifications & education" />
      <div className="grid gap-4 md:grid-cols-2">
        {certifications.map((cert) => (
          <Card key={cert.title}>
            <CardHeader>
              <CardTitle>{cert.title}</CardTitle>
              <CardDescription>{cert.issuer}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p>{cert.detail}</p>
              <p className="break-all font-mono text-xs text-muted-foreground">
                {cert.credentialLabel ?? "Credential ID"}: {cert.credentialId}
              </p>
              <a
                href={cert.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {cert.proofLabel}
              </a>
            </CardContent>
          </Card>
        ))}
        {education.map((edu) => (
          <Card key={edu.school} className="md:col-span-2">
            <CardHeader>
              <CardTitle>{edu.school}</CardTitle>
              <CardDescription>
                {edu.degree} · {edu.years}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
