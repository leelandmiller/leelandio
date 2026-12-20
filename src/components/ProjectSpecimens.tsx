import { Lock } from 'lucide-react';
import type { SpecimenId } from '../data/projects';

function OnlyWordsSpecimen() {
  const rows = [
    { rank: '#1', word: 'lighthouse', width: '96%', tone: 'signal' },
    { rank: '#14', word: 'ocean', width: '78%', tone: 'signal' },
    { rank: '#83', word: 'harbor', width: '61%', tone: 'accent' },
    { rank: '#412', word: 'compass', width: '40%', tone: 'warm' },
    { rank: '#1,204', word: 'drift', width: '22%', tone: 'muted' },
  ] as const;

  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-3)]">
        <span>RANKED BY MEANING</span>
        <span className="border border-[var(--rule)] bg-[var(--surface)] px-1.5 py-0.5 text-[var(--ink-2)]">
          GLOVE 40K
        </span>
      </div>

      <div className="mt-2.5 space-y-1.5 font-mono text-[11px]">
        {rows.map((row) => {
          const barColor =
            row.tone === 'signal'
              ? 'var(--signal)'
              : row.tone === 'accent'
                ? 'var(--accent)'
                : row.tone === 'warm'
                  ? 'var(--warm)'
                  : 'var(--rule-strong)';
          const softColor =
            row.tone === 'signal'
              ? 'var(--signal-soft)'
              : row.tone === 'accent'
                ? 'var(--accent-soft)'
                : row.tone === 'warm'
                  ? 'var(--warm-soft)'
                  : 'var(--surface)';

          return (
            <div
              key={row.rank}
              className="relative flex items-center justify-between overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] px-2.5 py-1"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 transition-transform duration-300 origin-left group-hover:scale-x-[1.03]"
                style={{ width: row.width, backgroundColor: softColor }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[2px]"
                style={{ backgroundColor: barColor }}
              />
              <span
                className={`relative z-10 font-medium ${
                  row.rank === '#1' ? 'text-[var(--ink)]' : 'text-[var(--ink-2)]'
                }`}
              >
                {row.word}
              </span>
              <span className="relative z-10 tabular-nums text-[10px] text-[var(--ink-3)]">
                {row.rank}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CurioSpecimen() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--ink-3)]">
        <span>INVITE-ONLY LIST</span>
        <span className="inline-flex items-center gap-1 rounded-[2px] border border-[var(--signal)]/35 bg-[var(--signal-soft)] px-1.5 py-0.5 text-[var(--signal)]">
          <Lock className="h-2.5 w-2.5" aria-hidden="true" />
          CLAIMED · HIDDEN
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] px-3 py-2.5 transition-colors group-hover:border-[var(--rule-strong)]">
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-[var(--ink)]">
              Chemex 6-Cup Pour Over
            </div>
            <div className="font-mono text-[10px] text-[var(--ink-3)]">
              Kitchen · High priority
            </div>
          </div>
          <div className="ml-3 shrink-0 text-right font-mono">
            <div className="text-[12px] font-medium tabular-nums text-[var(--ink)]">$49</div>
            <div className="text-[9px] tracking-[0.06em] text-[var(--signal)]">RESERVED</div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] px-3 py-2.5 transition-colors group-hover:border-[var(--rule-strong)]">
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-[var(--ink)]">
              Merino Wool Throw
            </div>
            <div className="font-mono text-[10px] text-[var(--ink-3)]">
              Home · Neutral weave
            </div>
          </div>
          <div className="ml-3 shrink-0 text-right font-mono">
            <div className="text-[12px] font-medium tabular-nums text-[var(--ink)]">$118</div>
            <div className="text-[9px] tracking-[0.06em] text-[var(--ink-3)]">OPEN</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--rule)] pt-2 font-mono text-[10px] tracking-[0.06em] text-[var(--ink-3)]">
        <span>SHOP MCP · AI CURATOR</span>
        <span className="text-[var(--ink-2)]">SPOILER-FREE</span>
      </div>
    </div>
  );
}

function BetbotSpecimen() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--ink-3)]">
        <span>HALF-LIFE DECAY · $0.50</span>
        <span className="text-[var(--accent)]">LOCK 15:00 ET</span>
      </div>

      <div className="relative my-1.5 flex-1 rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] px-2 py-1">
        <svg
          viewBox="0 0 320 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <line x1="0" y1="25" x2="320" y2="25" stroke="var(--rule)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="55" x2="320" y2="55" stroke="var(--rule)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="85" x2="320" y2="85" stroke="var(--rule)" strokeWidth="1" vectorEffect="non-scaling-stroke" />

          <line
            x1="160"
            y1="8"
            x2="160"
            y2="92"
            stroke="var(--warm)"
            strokeWidth="1.25"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d="M 10 85 C 75 84, 118 76, 138 42 C 148 25, 154 14, 160 14 C 166 14, 172 25, 182 42 C 202 76, 245 84, 310 85 L 310 85 L 10 85 Z"
            fill="var(--accent-soft)"
          />
          <path
            d="M 10 85 C 75 84, 118 76, 138 42 C 148 25, 154 14, 160 14 C 166 14, 172 25, 182 42 C 202 76, 245 84, 310 85"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />

          <circle cx="160" cy="14" r="3.5" fill="var(--signal)" stroke="var(--surface)" strokeWidth="1.5" />
          <circle cx="134" cy="49" r="3" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5" />
          <circle cx="206" cy="74" r="3" fill="var(--ink-3)" stroke="var(--surface)" strokeWidth="1.5" />
        </svg>

        <span className="pointer-events-none absolute left-1/2 top-1.5 -translate-x-1/2 bg-[var(--surface)] px-1 font-mono text-[9px] tracking-[0.06em] text-[var(--warm)]">
          $SPY CLOSE
        </span>
      </div>

      <div className="flex items-center justify-between rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[10px]">
        <span className="text-[var(--ink)]">/predict 604.50 250</span>
        <span className="text-[var(--signal)]">LOCKED</span>
      </div>
    </div>
  );
}

function PacificWarSpecimen() {
  const stops = [
    { x: 268, y: 38, num: '01', label: 'Pearl Harbor', color: 'var(--warm)', dx: -56, dy: -8 },
    { x: 214, y: 30, num: '08', label: 'Midway', color: 'var(--accent)', dx: -20, dy: -9 },
    { x: 96, y: 66, num: '14', label: 'Leyte', color: 'var(--accent)', dx: -14, dy: 15 },
    { x: 118, y: 26, num: '21', label: 'Tokyo Bay', color: 'var(--signal)', dx: 8, dy: 4 },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--ink-3)]">
        <span>PACIFIC THEATER · GRATICULE</span>
        <span className="text-[var(--ink-2)]">1941–1945 · 21 BATTLES</span>
      </div>

      <div className="relative mt-2 flex-1 overflow-hidden rounded-[3px] border border-[var(--rule)] bg-[var(--surface)]">
        <svg viewBox="0 0 320 120" className="h-full w-full" aria-hidden="true">
          {/* Meridian and parallel grid */}
          {[64, 128, 192, 256].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="120" stroke="var(--rule)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" />
          ))}
          {[30, 60, 90].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="320"
              y2={y}
              stroke={y === 90 ? 'var(--rule-strong)' : 'var(--rule)'}
              strokeWidth="0.75"
              strokeDasharray={y === 90 ? '4 3' : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {/* Minimal landmass silhouettes */}
          <path d="M 10 8 L 78 8 L 96 28 L 80 56 L 52 72 L 18 74 L 10 56 Z" fill="var(--surface-2)" stroke="var(--rule-strong)" strokeWidth="0.75" />
          <path d="M 102 18 L 116 14 L 122 30 L 108 38 Z" fill="var(--surface-2)" stroke="var(--rule-strong)" strokeWidth="0.75" />
          <path d="M 88 58 L 104 60 L 102 78 L 86 76 Z" fill="var(--surface-2)" stroke="var(--rule-strong)" strokeWidth="0.75" />
          <path d="M 80 96 L 154 94 L 164 114 L 74 116 Z" fill="var(--surface-2)" stroke="var(--rule-strong)" strokeWidth="0.75" />
          <path d="M 290 10 L 318 10 L 318 74 L 296 52 Z" fill="var(--surface-2)" stroke="var(--rule-strong)" strokeWidth="0.75" />

          {/* Campaign flight arc */}
          <path
            d="M 268 38 Q 245 20 214 30 Q 154 44 96 66 Q 92 40 118 26"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            vectorEffect="non-scaling-stroke"
            className="transition-opacity duration-300 group-hover:opacity-100 opacity-85"
          />

          {/* Battle markers */}
          {stops.map((stop) => (
            <g key={stop.num}>
              <circle cx={stop.x} cy={stop.y} r="6.5" fill="var(--surface)" stroke={stop.color} strokeWidth="1.5" />
              <circle cx={stop.x} cy={stop.y} r="2.2" fill={stop.color} />
              <text
                x={stop.x + stop.dx}
                y={stop.y + stop.dy}
                fill="var(--ink-2)"
                fontSize="8.5"
                fontFamily='"IBM Plex Mono", monospace'
              >
                {stop.num} {stop.label}
              </text>
            </g>
          ))}
        </svg>

        <span className="pointer-events-none absolute bottom-1 right-2 font-mono text-[8.5px] tracking-[0.06em] text-[var(--ink-3)]">
          0° EQ
        </span>
      </div>
    </div>
  );
}

function CandlestickSpecimen() {
  const candles = [
    { x: 26, open: 28, close: 44, high: 22, low: 50, bull: false },
    { x: 54, open: 42, close: 58, high: 36, low: 63, bull: false },
    { x: 82, open: 55, close: 69, high: 50, low: 74, bull: false },
    { x: 110, open: 67, close: 75, high: 63, low: 82, bull: false },
    // Hammer reversal candle on support
    { x: 146, open: 72, close: 66, high: 63, low: 97, bull: true, featured: true },
    { x: 182, open: 66, close: 50, high: 46, low: 70, bull: true },
    { x: 210, open: 51, close: 38, high: 33, low: 55, bull: true },
    { x: 238, open: 39, close: 26, high: 22, low: 43, bull: true },
    { x: 266, open: 27, close: 18, high: 14, low: 31, bull: true },
    { x: 294, open: 20, close: 12, high: 9, low: 24, bull: true },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--ink-3)]">
        <span>HAMMER · SPY DAILY</span>
        <span className="text-[var(--signal)]">REVERSAL SETUP</span>
      </div>

      <div className="relative my-1.5 flex-1 rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] px-2 py-1">
        <svg viewBox="0 0 320 108" className="h-full w-full" aria-hidden="true">
          <line x1="0" y1="28" x2="320" y2="28" stroke="var(--rule)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1="62" x2="320" y2="62" stroke="var(--rule)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" />
          <line
            x1="0"
            y1="97"
            x2="320"
            y2="97"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeDasharray="4 3"
            vectorEffect="non-scaling-stroke"
          />

          {/* Highlight zone on Hammer */}
          <rect x="132" y="54" width="28" height="48" rx="2" fill="var(--signal-soft)" />

          {candles.map((c) => {
            const top = Math.min(c.open, c.close);
            const height = Math.max(Math.abs(c.close - c.open), 3);
            const color = c.bull ? 'var(--signal)' : 'var(--warm)';
            return (
              <g key={c.x}>
                <line
                  x1={c.x}
                  y1={c.high}
                  x2={c.x}
                  y2={c.low}
                  stroke={color}
                  strokeWidth={c.featured ? 2 : 1.4}
                  vectorEffect="non-scaling-stroke"
                />
                <rect
                  x={c.x - 6}
                  y={top}
                  width="12"
                  height={height}
                  rx="1"
                  fill={color}
                />
              </g>
            );
          })}

          <text
            x="164"
            y="92"
            fill="var(--signal)"
            fontSize="8.5"
            fontFamily='"IBM Plex Mono", monospace'
          >
            HAMMER
          </text>
        </svg>
      </div>

      <div className="flex items-center gap-2.5 font-mono text-[10px] text-[var(--ink-2)]">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] text-[9px]">
          ▶
        </span>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--rule)]">
          <div className="h-full w-[57%] bg-[var(--accent)]" />
        </div>
        <span className="tabular-nums text-[var(--ink-3)]">00:08 / 00:14</span>
      </div>
    </div>
  );
}

function PitchyardSpecimen() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[var(--ink-3)]">
        <span>LEAD → SITE + PITCH</span>
        <span className="text-[var(--accent)]">$29 ONCE</span>
      </div>

      <div className="my-2 grid flex-1 grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="flex h-full flex-col justify-between rounded-[3px] border border-[var(--rule)] bg-[var(--surface)] p-2.5">
          <div className="font-mono text-[9px] tracking-[0.06em] text-[var(--ink-3)]">
            MAPS LEAD
          </div>
          <div>
            <div className="text-[12px] font-semibold leading-tight text-[var(--ink)]">
              Oakridge HVAC
            </div>
            <div className="mt-1 font-mono text-[10px] text-[var(--ink-2)]">★ 4.8 · 112 rev</div>
          </div>
          <div className="inline-flex w-fit rounded-[2px] border border-[var(--warm)]/35 bg-[var(--warm-soft)] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.05em] text-[var(--warm)]">
            NO SITE
          </div>
        </div>

        <div className="font-mono text-[12px] text-[var(--accent)]" aria-hidden="true">
          →
        </div>

        <div className="flex h-full flex-col justify-between rounded-[3px] border border-[var(--accent)]/40 bg-[var(--surface)] p-2.5 transition-colors group-hover:border-[var(--accent)]">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.06em] text-[var(--ink-3)]">
            <span>BUILT SITE</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)]" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-4/5 rounded-[1px] bg-[var(--ink)]/85" />
            <div className="h-1.5 w-full rounded-[1px] bg-[var(--rule-strong)]/60" />
            <div className="h-1.5 w-2/3 rounded-[1px] bg-[var(--rule-strong)]/60" />
            <div className="mt-1 h-4 w-1/2 rounded-[2px] bg-[var(--accent-soft)] border border-[var(--accent)]/35" />
          </div>
          <div className="font-mono text-[9px] tracking-[0.04em] text-[var(--signal)]">
            READY TO SEND
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--rule)] pt-2 font-mono text-[10px] tracking-[0.06em] text-[var(--ink-3)]">
        <span>SITE + PITCH READY · $29</span>
        <span className="text-[var(--ink-2)]">NO SUBSCRIPTION</span>
      </div>
    </div>
  );
}

export function ProjectSpecimen({ id }: { id: SpecimenId }) {
  return (
    <div className="relative h-48 overflow-hidden border-b border-[var(--rule)] bg-[var(--surface-2)] sm:h-52">
      {id === 'only-words' && <OnlyWordsSpecimen />}
      {id === 'curio' && <CurioSpecimen />}
      {id === 'betbot' && <BetbotSpecimen />}
      {id === 'pacific-war' && <PacificWarSpecimen />}
      {id === 'candlestick' && <CandlestickSpecimen />}
      {id === 'pitchyard' && <PitchyardSpecimen />}
    </div>
  );
}
