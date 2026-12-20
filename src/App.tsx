import { useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ArrowDown, ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  FILTER_OPTIONS,
  GITHUB_URL,
  matchesFilter,
  type FilterKey,
} from './data/projects';
import { ArchiveSection } from './components/ArchiveSection';
import { DomainTable } from './components/DomainTable';
import { ProjectCard } from './components/ProjectCard';
import { ThemeToggle } from './components/ThemeToggle';

const NAV_LINKS = [
  { href: '#projects', num: '01', label: 'Projects' },
  { href: '#domains', num: '02', label: 'Domains' },
  { href: '#archive', num: '03', label: 'Archive' },
] as const;

function BrandMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <rect width="24" height="24" rx="3" fill="var(--ink)" />
      <path d="M7 5.5H10V15.5H17V18.5H7V5.5Z" fill="var(--surface)" />
      <path
        d="M17 5.5V9.5M15 7.5H19"
        stroke="var(--accent)"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

function HomePage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const visibleProjects = useMemo(
    () => FEATURED_PROJECTS.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter]
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-mono text-[13px] font-medium tracking-tight text-[var(--ink)]"
          >
            <BrandMark />
            <span>leeland.io</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.04em] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
              >
                <span className="text-[var(--ink-3)]">{link.num}</span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-8 items-center gap-1 rounded-[4px] border border-[var(--rule)] bg-[var(--surface)] px-2.5 font-mono text-[11px] text-[var(--ink-2)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--ink)] sm:inline-flex"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink-2)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--ink)] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="border-t border-[var(--rule)] bg-[var(--surface)] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-[3px] px-2 py-2 font-mono text-[12px] text-[var(--ink-2)] transition-colors hover:bg-[var(--bg)] hover:text-[var(--ink)]"
                >
                  <span className="text-[var(--ink-3)]">{link.num}</span>
                  <span>{link.label}</span>
                </a>
              ))}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-[3px] border-t border-[var(--rule)] px-2 pb-1.5 pt-2.5 mt-1 font-mono text-[12px] text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section
          id="top"
          className="drafting-grid border-b border-[var(--rule)] pb-12 pt-24 sm:pb-16 sm:pt-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--rule)] pb-3 font-mono text-[11px] tracking-[0.06em] text-[var(--ink-3)]">
              <span className="text-[var(--ink-2)]">INDEX // LEELAND MILLER</span>
              <span aria-hidden="true" className="text-[var(--rule-strong)]">
                ·
              </span>
              <span>PANAMA CITY, FL</span>
              <span aria-hidden="true" className="hidden text-[var(--rule-strong)] sm:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--signal)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]"
                  aria-hidden="true"
                />
                6 FEATURED BUILDS · 2 ON LEELAND.IO
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-8">
                <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
                  Independent software, interactive atlases, and small web products.
                </h1>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-2)] sm:text-base">
                  A single directory for what I build and ship — word games, private wishlists,
                  market prediction bots, cartographic timelines, and tools built for the open web.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#projects"
                    className="inline-flex h-10 items-center gap-1.5 rounded-[4px] bg-[var(--ink)] px-4 text-[13px] font-semibold text-[var(--surface)] transition-opacity hover:opacity-90"
                  >
                    <span>Explore Projects</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="#domains"
                    className="inline-flex h-10 items-center rounded-[4px] border border-[var(--rule-strong)] bg-[var(--surface)] px-4 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Domain Directory
                  </a>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1 rounded-[4px] border border-[var(--rule)] bg-[var(--surface)] px-3.5 font-mono text-[12px] text-[var(--ink-2)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <aside
                aria-label="Index manifest"
                className="overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--surface)] lg:col-span-4"
              >
                <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--surface-2)] px-4 py-2 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-3)]">
                  <span>INDEX MANIFEST</span>
                  <span>REV 2026.12</span>
                </div>
                <dl className="divide-y divide-[var(--rule)] font-mono text-[11px]">
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <dt className="text-[var(--ink-3)]">DOMAIN</dt>
                    <dd className="font-medium text-[var(--ink)]">leeland.io</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <dt className="text-[var(--ink-3)]">SUBDOMAINS</dt>
                    <dd className="text-[var(--signal)]">curio · betbot</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <dt className="text-[var(--ink-3)]">STANDALONE</dt>
                    <dd className="text-[var(--ink)]">4 domains</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <dt className="text-[var(--ink-3)]">ARCHIVE</dt>
                    <dd className="text-[var(--ink-2)]">5 Shopify &amp; client builds</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <dt className="text-[var(--ink-3)]">STACK</dt>
                    <dd className="text-right text-[var(--ink-2)]">
                      TypeScript · React · Python
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl divide-y divide-[var(--rule)] px-4 sm:px-6 lg:px-8">
          <section id="projects" className="scroll-mt-20 py-14 sm:py-16">
            <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-3)]">
                  01 / FEATURED WORK
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                  Current Builds &amp; Products
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects"
                className="flex flex-wrap items-center gap-1.5"
              >
                {FILTER_OPTIONS.map((option) => {
                  const selected = activeFilter === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveFilter(option.key)}
                      className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                        selected
                          ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]'
                          : 'border-[var(--rule)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{option.label}</span>
                      <span
                        className={`tabular-nums ${
                          selected ? 'text-[var(--surface)]/75' : 'text-[var(--ink-3)]'
                        }`}
                      >
                        ({option.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.index} project={project} />
              ))}
            </div>
          </section>

          <DomainTable />
          <ArchiveSection />
        </div>
      </main>

      <footer className="border-t border-[var(--rule)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 font-mono text-[11px] text-[var(--ink-3)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 text-[var(--ink-2)]">
            <BrandMark />
            <span>leeland.io · Leeland Miller</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
            <span>© 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
