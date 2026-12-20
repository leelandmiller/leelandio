import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { DOMAIN_DIRECTORY } from '../data/projects';

export function DomainTable() {
  const [copiedHost, setCopiedHost] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (host: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedHost(host);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopiedHost((prev) => (prev === host ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in insecure contexts.
    }
  };

  return (
    <section id="domains" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--accent)]">
            02 / DOMAIN ROUTING
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            DNS &amp; Host Directory
          </h2>
        </div>
        <p className="max-w-md text-[13px] leading-relaxed text-[var(--ink-2)]">
          Apps without dedicated domains run directly on{' '}
          <span className="font-mono text-[12px] font-medium text-[var(--ink)]">
            *.leeland.io
          </span>{' '}
          subdomains. Standalone domains stay canonical.
        </p>
      </div>

      <div className="overflow-hidden rounded-[4px] border border-[var(--rule)] bg-[var(--surface)]">
        <div className="hidden grid-cols-[minmax(190px,1.25fr)_minmax(180px,1.25fr)_minmax(160px,1fr)_120px] items-center gap-4 border-b border-[var(--rule)] bg-[var(--surface-2)] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--ink-2)] md:grid">
          <span>HOST</span>
          <span>PROJECT</span>
          <span>ROUTING</span>
          <span className="text-right">ACTION</span>
        </div>

        <ul className="divide-y divide-[var(--rule)]">
          {DOMAIN_DIRECTORY.map((entry) => {
            const isCopied = copiedHost === entry.host;

            return (
              <li
                key={entry.host}
                className="grid grid-cols-1 gap-2.5 px-4 py-3.5 transition-colors hover:bg-[var(--surface-2)]/50 md:grid-cols-[minmax(190px,1.25fr)_minmax(180px,1.25fr)_minmax(160px,1fr)_120px] md:items-center md:gap-4"
              >
                <div className="flex items-center justify-between gap-2 md:justify-start">
                  <span className="font-mono text-[13px] font-semibold text-[var(--ink)]">
                    {entry.host}
                  </span>
                  <div className="flex items-center gap-1.5 md:hidden">
                    <button
                      type="button"
                      onClick={() => handleCopy(entry.host, entry.url)}
                      aria-label={`Copy ${entry.url}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--signal)]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    {!entry.isCurrent && (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${entry.host}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="text-[13px] font-medium text-[var(--ink-2)]">{entry.project}</div>

                <div>
                  {entry.kind === 'subdomain' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--signal)]/60 bg-[var(--signal-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] text-[var(--signal)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]"
                        aria-hidden="true"
                      />
                      {entry.routingLabel}
                    </span>
                  ) : entry.kind === 'apex' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--accent)]/60 bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] text-[var(--accent)]">
                      {entry.routingLabel}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-[2px] border border-[var(--rule)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--ink-2)]">
                      {entry.routingLabel}
                    </span>
                  )}
                </div>

                <div className="hidden items-center justify-end gap-1.5 md:flex">
                  <button
                    type="button"
                    onClick={() => handleCopy(entry.host, entry.url)}
                    aria-label={`Copy ${entry.url}`}
                    title={isCopied ? 'Copied!' : `Copy ${entry.url}`}
                    className="inline-flex h-7 items-center gap-1 rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] px-2 font-mono text-[10px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:bg-[var(--surface-2)]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--signal)]" aria-hidden="true" />
                        <span className="text-[var(--signal)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  {!entry.isCurrent && (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${entry.host}`}
                      title={`Open ${entry.host}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
