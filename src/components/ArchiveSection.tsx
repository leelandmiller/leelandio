import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, X } from 'lucide-react';
import { ARCHIVE_PROJECTS } from '../data/projects';

export function ArchiveSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % ARCHIVE_PROJECTS.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ARCHIVE_PROJECTS.length) % ARCHIVE_PROJECTS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const activeProject = activeIndex !== null ? ARCHIVE_PROJECTS[activeIndex] : null;

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + ARCHIVE_PROJECTS.length) % ARCHIVE_PROJECTS.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % ARCHIVE_PROJECTS.length
    );
  };

  return (
    <section id="archive" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--accent)]">
            03 / ARCHIVE
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            Past Shopify &amp; Client Builds
          </h2>
        </div>
        <p className="max-w-md text-[13px] leading-relaxed text-[var(--ink-2)]">
          Selected e-commerce apps, custom themes, and operational dashboards delivered prior to
          the current product slate. Select any row to inspect a screenshot.
        </p>
      </div>

      <div className="overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--surface)]">
        <div className="hidden grid-cols-[44px_minmax(190px,1.2fr)_165px_1fr_92px] items-center gap-4 border-b border-[var(--rule)] bg-[var(--surface-2)] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--ink-2)] md:grid">
          <span>ID</span>
          <span>PROJECT</span>
          <span>CATEGORY</span>
          <span>SCOPE</span>
          <span className="text-right">MEDIA</span>
        </div>

        <ul className="divide-y divide-[var(--rule)]">
          {ARCHIVE_PROJECTS.map((project, idx) => (
            <li key={project.index}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="grid w-full grid-cols-1 gap-1.5 px-4 py-3.5 text-left transition-colors hover:bg-[var(--surface-2)]/60 focus-visible:outline-offset-[-2px] md:grid-cols-[44px_minmax(190px,1.2fr)_165px_1fr_92px] md:items-center md:gap-4"
              >
                <div className="flex items-center justify-between md:contents">
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--ink-3)]">
                    {project.index}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--rule)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink)] md:hidden">
                    <Eye className="h-3 w-3" aria-hidden="true" />
                    Preview
                  </span>
                </div>

                <span className="text-[14px] font-bold text-[var(--ink)]">
                  {project.name}
                </span>

                <span className="w-fit rounded-[2px] border border-[var(--rule)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink-2)]">
                  {project.category}
                </span>

                <span className="text-[13px] leading-snug text-[var(--ink-2)]">
                  {project.summary}
                </span>

                <span className="hidden items-center justify-end gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent)] md:inline-flex">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {activeProject && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] bg-[var(--surface-2)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.06em] text-[var(--ink-2)]">
                  <span>{activeProject.index}</span>
                  <span>/</span>
                  <span>{activeProject.category.toUpperCase()}</span>
                </div>
                <h3
                  id="archive-modal-title"
                  className="truncate text-base font-bold text-[var(--ink)] sm:text-lg"
                >
                  {activeProject.name}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous archive project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:bg-[var(--bg)]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next archive project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:bg-[var(--bg)]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close preview"
                  className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:bg-[var(--bg)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-auto bg-[var(--bg)] p-3 sm:p-4">
              <img
                src={activeProject.image}
                alt={`${activeProject.name} screenshot`}
                loading="eager"
                className="mx-auto max-h-[65vh] w-auto rounded-[2px] border border-[var(--rule)] object-contain"
              />
            </div>

            <div className="flex flex-col gap-1 border-t border-[var(--rule)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-[13px] text-[var(--ink-2)]">{activeProject.summary}</p>
              <span className="shrink-0 font-mono text-[10px] font-medium tabular-nums tracking-[0.06em] text-[var(--ink-3)]">
                {activeIndex + 1} / {ARCHIVE_PROJECTS.length} · ESC TO CLOSE
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
