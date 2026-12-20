import { ArrowUpRight } from 'lucide-react';
import type { FeaturedProject } from '../data/projects';
import { ProjectSpecimen } from './ProjectSpecimens';

interface ProjectCardProps {
  project: FeaturedProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isSubdomain = project.domainKind === 'subdomain';

  return (
    <article className="group flex flex-col overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--surface)] transition-colors hover:border-[var(--rule-strong)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--rule)] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em]">
          <span className="tabular-nums font-medium text-[var(--ink-2)]">{project.index}</span>
          <span className="text-[var(--rule-strong)]">/</span>
          <span className="text-[var(--ink-3)]">{project.categoryLabel}</span>
        </div>

        {isSubdomain ? (
          <div className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--signal)]/35 bg-[var(--signal-soft)] px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-[var(--signal)]">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal)]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{project.displayHost}</span>
            <span className="border-l border-[var(--signal)]/30 pl-1.5 text-[9px] font-medium tracking-[0.08em]">
              SUBDOMAIN
            </span>
          </div>
        ) : (
          <span className="rounded-[2px] border border-[var(--rule)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-2)]">
            {project.displayHost}
          </span>
        )}
      </div>

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name} at ${project.displayHost}`}
        className="block focus-visible:outline-offset-[-2px]"
      >
        <ProjectSpecimen id={project.specimenId} />
      </a>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent)]"
            >
              {project.name}
            </a>
          </h3>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Launch ${project.name}`}
            className="mt-1 shrink-0 text-[var(--ink-3)] transition-colors group-hover:text-[var(--accent)]"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-2)]">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[var(--rule)] pt-3.5 font-mono text-[11px] text-[var(--ink-2)]">
          {project.highlights.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <span
                className="h-1 w-1 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-[2px] border border-[var(--rule)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-3)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <span>Visit {project.displayHost}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
