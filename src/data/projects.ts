export type DomainKind = 'apex' | 'subdomain' | 'standalone';

export type ProjectCategory = 'interactive' | 'product' | 'tool';

export type FilterKey = 'all' | 'subdomain' | 'interactive' | 'products';

export interface FeaturedProject {
  index: string;
  name: string;
  url: string;
  displayHost: string;
  domainKind: Exclude<DomainKind, 'apex'>;
  category: ProjectCategory;
  categoryLabel: string;
  screenshot: string;
  summary: string;
  highlights: [string, string, string];
}

export interface DomainEntry {
  host: string;
  url: string;
  project: string;
  kind: DomainKind;
  routingLabel: string;
  isCurrent?: boolean;
}

export interface ArchiveProject {
  index: string;
  name: string;
  category: string;
  image: string;
  summary: string;
}

export interface FilterOption {
  key: FilterKey;
  label: string;
  count: number;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: '01',
    name: 'Only Words',
    url: 'https://onlywords.me',
    displayHost: 'onlywords.me',
    domainKind: 'standalone',
    category: 'interactive',
    categoryLabel: 'INTERACTIVE',
    screenshot: '/images/projects/only-words.png',
    summary:
      'Hide any secret word and share a link. Friends guess against a 40,000-word dictionary ranked by semantic meaning while you watch guesses land live.',
    highlights: ['40k-word semantic index', 'Live host feed', 'No sign-up'],
  },
  {
    index: '02',
    name: 'Curio',
    url: 'https://curio.leeland.io',
    displayHost: 'curio.leeland.io',
    domainKind: 'subdomain',
    category: 'product',
    categoryLabel: 'PRODUCT',
    screenshot: '/images/projects/curio.png',
    summary:
      'Unlisted, invite-only wishlists for any occasion with spoiler-free gift claiming, live shop search, link pasting, and an AI taste curator.',
    highlights: ['Spoiler-free claims', 'Shop search + link paste', 'AI taste curator'],
  },
  {
    index: '03',
    name: 'Betbot',
    url: 'https://betbot.leeland.io',
    displayHost: 'betbot.leeland.io',
    domainKind: 'subdomain',
    category: 'tool',
    categoryLabel: 'TOOL & BOT',
    screenshot: '/images/projects/betbot.png',
    summary:
      'Daily $SPY closing-price prediction market for Discord with $0.50 half-life payout scaling, live web standings, and automatic settlement after the bell.',
    highlights: ['$0.50 half-life payout', 'Discord + web standings', 'Auto-settle at close'],
  },
  {
    index: '04',
    name: 'Pacific War Battle Atlas',
    url: 'https://pacificwarmap.net',
    displayHost: 'pacificwarmap.net',
    domainKind: 'standalone',
    category: 'interactive',
    categoryLabel: 'INTERACTIVE',
    screenshot: '/images/projects/pacific-war.png',
    summary:
      'Scroll-driven cartographic timeline of 21 USA vs. Japan battles and turning points (1941–1945), with flying map projections, casualty tallies, and animated battle reels.',
    highlights: ['21 mapped battles', 'Scroll-driven flight', 'Animated battle reels'],
  },
  {
    index: '05',
    name: 'The Candlestick Handbook',
    url: 'https://candlestickhandbook.com',
    displayHost: 'candlestickhandbook.com',
    domainKind: 'standalone',
    category: 'interactive',
    categoryLabel: 'INTERACTIVE',
    screenshot: '/images/projects/candlestick.png',
    summary:
      'Interactive pattern handbook replayed tick-by-tick on real market charts (SPY, NVDA, AAPL, META) with scrubbable chart playback and a pattern quiz.',
    highlights: ['16 patterns · 32 replays', 'Interactive chart playback', 'Pattern quiz'],
  },
  {
    index: '06',
    name: 'Pitchyard',
    url: 'https://pitchyard.pro',
    displayHost: 'pitchyard.pro',
    domainKind: 'standalone',
    category: 'product',
    categoryLabel: 'PRODUCT',
    screenshot: '/images/projects/pitchyard.png',
    summary:
      'Finds local businesses without websites on Google Maps, generates a finished website tailored to each business, and writes the outreach pitch — $29 once, no subscription.',
    highlights: ['Google Maps discovery', 'Instant site builds', 'One-time $29'],
  },
  {
    index: '07',
    name: 'Salt Index',
    url: 'https://salt.leeland.io',
    displayHost: 'salt.leeland.io',
    domainKind: 'subdomain',
    category: 'interactive',
    categoryLabel: 'GAME',
    screenshot: '/images/projects/salt-index.png',
    summary:
      'Browser-based 4v4 multiplayer shooter. Drop into Team Deathmatch or Control across five maps, from a storm-lashed terminal to a mountain outpost. Bots fill any open slots.',
    highlights: ['4v4 multiplayer', '5 maps · 2 modes', 'Plays in the browser'],
  },
];

export const DOMAIN_DIRECTORY: DomainEntry[] = [
  {
    host: 'leeland.io',
    url: 'https://leeland.io',
    project: 'Personal index & hub',
    kind: 'apex',
    routingLabel: 'Apex (current)',
    isCurrent: true,
  },
  {
    host: 'curio.leeland.io',
    url: 'https://curio.leeland.io',
    project: 'Curio Wishlists',
    kind: 'subdomain',
    routingLabel: 'leeland.io subdomain',
  },
  {
    host: 'betbot.leeland.io',
    url: 'https://betbot.leeland.io',
    project: 'Betbot — SPY Close Market',
    kind: 'subdomain',
    routingLabel: 'leeland.io subdomain',
  },
  {
    host: 'salt.leeland.io',
    url: 'https://salt.leeland.io',
    project: 'Salt Index',
    kind: 'subdomain',
    routingLabel: 'leeland.io subdomain',
  },
  {
    host: 'onlywords.me',
    url: 'https://onlywords.me',
    project: 'Only Words',
    kind: 'standalone',
    routingLabel: 'Standalone domain',
  },
  {
    host: 'pacificwarmap.net',
    url: 'https://pacificwarmap.net',
    project: 'Pacific War Battle Atlas',
    kind: 'standalone',
    routingLabel: 'Standalone domain',
  },
  {
    host: 'candlestickhandbook.com',
    url: 'https://candlestickhandbook.com',
    project: 'The Candlestick Handbook',
    kind: 'standalone',
    routingLabel: 'Standalone domain',
  },
  {
    host: 'pitchyard.pro',
    url: 'https://pitchyard.pro',
    project: 'Pitchyard',
    kind: 'standalone',
    routingLabel: 'Standalone domain',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    index: 'A1',
    name: 'Dental Production Tracker',
    category: 'Custom Web App',
    image: '/images/dental-tracker.png',
    summary: 'Daily practice production metrics and provider KPI tracking dashboard.',
  },
  {
    index: 'A2',
    name: 'Google Merchant Sync',
    category: 'Shopify Integration',
    image: '/images/gmc-dashboard.png',
    summary:
      'Automated product feed synchronization and catalog diagnostics for Google Merchant Center.',
  },
  {
    index: 'A3',
    name: 'Partsify',
    category: 'Shopify App',
    image: '/images/parts-app.png',
    summary: 'Exploded diagram and replacement parts-list builder for Shopify merchants.',
  },
  {
    index: 'A4',
    name: 'PST Pool Supplies',
    category: 'Custom Shopify Theme',
    image: '/images/pst-site.png',
    summary: 'High-SKU e-commerce storefront theme built for fast search and parts discovery.',
  },
  {
    index: 'A5',
    name: 'Weld Services',
    category: 'Web Design',
    image: '/images/weld-services.png',
    summary: 'Custom responsive business website for industrial fabrication and welding services.',
  },
];

export const FILTER_OPTIONS: FilterOption[] = [
  { key: 'all', label: 'All', count: FEATURED_PROJECTS.length },
  {
    key: 'subdomain',
    label: 'leeland.io subdomains',
    count: FEATURED_PROJECTS.filter((p) => p.domainKind === 'subdomain').length,
  },
  {
    key: 'interactive',
    label: 'Interactive',
    count: FEATURED_PROJECTS.filter((p) => p.category === 'interactive').length,
  },
  {
    key: 'products',
    label: 'Products & Tools',
    count: FEATURED_PROJECTS.filter(
      (p) => p.category === 'product' || p.category === 'tool'
    ).length,
  },
];

export function matchesFilter(project: FeaturedProject, filter: FilterKey): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'subdomain':
      return project.domainKind === 'subdomain';
    case 'interactive':
      return project.category === 'interactive';
    case 'products':
      return project.category === 'product' || project.category === 'tool';
  }
}
