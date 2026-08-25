import Image from "next/image";
import { ArrowUpRight, Github, Link2Off } from "lucide-react";

import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { accentStyles } from "@/lib/accents";
import { projects, type Project } from "@/data/portfolio";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Work"
      title="Featured Projects"
      description="Deployed systems, not demos — each one shipped with an API, a container image and a deployment target."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const accent = accentStyles[project.accent];

  return (
    <Card
      className={cn(
        "group flex h-full flex-col overflow-hidden hover:bg-white/[0.04]",
        accent.border,
      )}
    >
      {/* Thumbnail — swap `thumbnail` in portfolio.ts for a real screenshot. */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10 bg-slate-950">
        <Image
          src={project.thumbnail}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-4">
          {project.tech.map((tech) => (
            <Badge
              key={tech}
              className="border-white/15 bg-black/50 text-slate-100 backdrop-blur-sm"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className={cn("mt-1 font-mono text-xs", accent.text)}>{project.subtitle}</p>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        <ul className="mt-5 space-y-2">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-sm text-slate-400">
              <span
                className={cn("mt-[0.45rem] size-1.5 shrink-0 rounded-full", accent.glow)}
                aria-hidden
              />
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <ProjectLink
            href={project.demoUrl}
            label="Live Demo"
            icon={<ArrowUpRight />}
            variant="primary"
          />
          <ProjectLink
            href={project.repoUrl}
            label="View Code"
            icon={<Github />}
            variant="outline"
          />
        </div>
      </div>
    </Card>
  );
}

/**
 * Renders a real link when the URL exists in portfolio.ts, and an inert
 * placeholder button when it does not — so the card layout stays intact while
 * the missing URL is still obvious.
 */
function ProjectLink({
  href,
  label,
  icon,
  variant,
}: {
  href?: string;
  label: string;
  icon: React.ReactNode;
  variant: "primary" | "outline";
}) {
  if (!href) {
    return (
      <Button
        type="button"
        disabled
        variant="outline"
        size="sm"
        title={`Add the ${label} URL in src/data/portfolio.ts`}
        className="opacity-45"
      >
        <Link2Off />
        {label}
      </Button>
    );
  }

  return (
    <ButtonLink href={href} target="_blank" rel="noreferrer noopener" variant={variant} size="sm">
      {icon}
      {label}
    </ButtonLink>
  );
}
