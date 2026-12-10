// All site content lives here. Edit text in this file; layout lives in src/pages and src/layouts.

export type Status = 'live' | 'closed-test' | 'in-development' | 'hackathon';

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  'closed-test': 'Closed test',
  'in-development': 'In development',
  hackathon: 'Hackathon',
};

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  role: string;
  period: string;
  status: Status;
  summary: string;
  featured?: boolean;
  problem?: string;
  built: string[];
  decisions?: string[];
  results?: { value: string; label: string }[];
  stack: string[];
  links: Link[];
}

export const profile = {
  name: 'James Adebayo Adebajo',
  shortName: 'James Adebajo',
  headline: 'Founder and product engineer building consumer technology and the publications that cover it.',
  intro:
    'I co-founded PhoneFuturist, a consumer-technology publication, and I am building PF Labs, its native Android device-testing app. I study Statistics at the University of Lagos and ship full-stack products in TypeScript and Kotlin.',
  location: 'Lagos, Nigeria',
  email: 'jamesadebajo7@gmail.com',
  phone: '+234 812 567 0794',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/james-adebajo-409996452' },
    { label: 'GitHub', href: 'https://github.com/chrisjameso7' },
    { label: 'X', href: 'https://x.com/phonefuturist' },
  ] as Link[],
  facts: [
    { value: '2,000', label: 'recurring monthly readers on PhoneFuturist' },
    { value: '10', label: 'articles crediting my leaks across 5 outlets' },
    { value: '4.33', label: 'CGPA out of 5.0 at UNILAG' },
  ],
};

export const projects: Project[] = [
  {
    slug: 'phonefuturist',
    title: 'PhoneFuturist',
    role: 'Co-founder',
    period: 'Sep 2025 to present',
    status: 'live',
    featured: true,
    summary:
      'A consumer-technology publication covering news, industry reports, leaks and device analysis, with a clear line between what is confirmed and what is speculation.',
    problem:
      'PhoneFuturist is built around one idea: technology examined critically. It keeps confirmed information, rumours, analysis and speculation clearly apart, and looks at the engineering, supply chains and strategy behind each device.',
    built: [
      'The publication platform, built with Astro, React and TypeScript on Cloudflare Workers, with Supabase and PostgreSQL for data and authentication.',
      'Studio, an internal publishing workflow with a Tiptap editor that keeps sourced revisions from draft through review to publication.',
      'Interactive Leaks, a simulation engine that runs leaked hardware configurations to estimate results such as battery life.',
      'PF Labs, a native Android app (Kotlin, Jetpack Compose, Material 3) with a device benchmark, device inspector, spec comparison, display tests and a public results leaderboard.',
    ],
    decisions: [
      'Split the product in two: the website is a news publication, and the testing tools moved into the PF Labs app.',
      'Built PF Labs as a true native app rather than a web wrapper.',
      'No ads and no advertising ID in PF Labs.',
      'Benchmark results post anonymously, with sign-in optional.',
    ],
    results: [
      { value: '2,000', label: 'recurring readers a month' },
      { value: 'AdSense', label: 'approved by Google' },
      { value: 'Dec 2026', label: 'PF Labs released to a Google Play closed test' },
    ],
    stack: ['Astro', 'React', 'TypeScript', 'Cloudflare Workers', 'Supabase', 'PostgreSQL', 'Kotlin', 'Jetpack Compose'],
    links: [
      { label: 'phonefuturist.com', href: 'https://phonefuturist.com' },
      { label: 'Source code', href: 'https://github.com/chrisjameso7/phonefuturist' },
    ],
  },
  {
    slug: 'pf-labs',
    title: 'PF Labs',
    role: 'Lead builder',
    period: '2026',
    status: 'closed-test',
    featured: true,
    summary:
      'A native Android app for people who care about phone hardware: benchmark it, inspect it, compare specs and test the display, then post results to a public leaderboard.',
    built: [
      'PF Bench, a device benchmark, plus a device inspector, spec comparison and display tests.',
      'A public leaderboard that keeps every posted run, with anonymous posting and optional sign-in.',
      'Released to a Google Play closed test (Alpha track) in December 2026.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    links: [{ label: 'Source code', href: 'https://github.com/chrisjameso7/phonefuturist' }],
  },
  {
    slug: 'lumiere-index',
    title: 'Lumière Index',
    role: 'Founder and Chief Editor',
    period: 'Nov 2026 to present',
    status: 'live',
    featured: true,
    summary:
      'A culture and entertainment publication built to spot rising talent before the bigger outlets do.',
    built: [
      'Launched lumiereindex.com in November 2026 on Cloudflare, built on Next.js, React, Payload CMS and PostgreSQL.',
      'A newsroom workflow (draft, pending review, editor approval, publish) with staff accounts and scheduled publication.',
      'Recruited writers through a public "Write for us" application and assembled a founding development and marketing team.',
      'In development: The Grid, a daily movie-trivia grid puzzle.',
    ],
    stack: ['Next.js', 'React', 'Payload CMS', 'PostgreSQL', 'Cloudflare'],
    links: [
      { label: 'lumiereindex.com', href: 'https://lumiereindex.com' },
      { label: 'Source code', href: 'https://github.com/chrisjameso7/theindex-magazine' },
    ],
  },
  {
    slug: 'insideuni',
    title: 'InsideUni',
    role: 'Founder and CEO',
    period: 'Banana Technologies, a Gboran Inc. company',
    status: 'in-development',
    featured: true,
    summary: 'A social platform for university students, their communities and campus life.',
    built: ['The InsideUni mobile app in React Native, alongside a web presence hosted on Cloudflare.'],
    stack: ['React Native', 'TypeScript', 'Cloudflare'],
    links: [],
  },
  {
    slug: 'greengap',
    title: 'GreenGap',
    role: 'Backend Engineer, Team Ultron',
    period: '10Alytics Global Hackathon 2026 · Top 50',
    status: 'hackathon',
    summary:
      'Maps where economies are ready for greener production but lack access to formal finance. Finance Track, SDG 12.',
    built: [
      'Built the initial FastAPI service and country-scoring pipeline.',
      'Exposed the country panel-data and dataset-provenance endpoints that the Next.js frontend and the team’s LightGBM model connected to.',
    ],
    stack: ['Python', 'FastAPI', 'pandas', 'Next.js'],
    links: [{ label: 'Source code', href: 'https://github.com/chrisjameso7/greengap' }],
  },
  {
    slug: 'shelfchat',
    title: 'ShelfChat',
    role: 'Builder',
    period: '2026',
    status: 'live',
    summary:
      'A reader-first public-domain library with an in-browser reader, book marginalia and a community room where posts expire after 72 hours.',
    built: [
      'An EPUB reader, marginalia and a 1,000-record attributable archive catalogue.',
      'Rate limiting, report-based moderation and privacy-preserving metrics.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Vercel', 'Neon Postgres'],
    links: [
      { label: 'shelfchat.vercel.app', href: 'https://shelfchat.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/chrisjameso7/shelfchat' },
    ],
  },
  {
    slug: 'unilag-yearbook',
    title: 'UNILAG Yearbook',
    role: 'Builder',
    period: '2026',
    status: 'in-development',
    summary: 'An independent digital yearbook for University of Lagos students.',
    built: ['Next.js, TypeScript and Supabase (Postgres, Auth, Storage), with Paystack payments and Resend email.'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Paystack'],
    links: [{ label: 'Source code', href: 'https://github.com/chrisjameso7/unilag-yb' }],
  },
];

// Coverage that credits my leaks, published as Schrödinger (@phonefuturist). Newest first.
export const credits = [
  { outlet: 'Gulf News', title: 'Samsung Galaxy S27 series leaks: four models, a new Pro, and other upgrades tipped', date: 'Nov 2026', href: 'https://gulfnews.com/technology/samsung-galaxy-s27-series-leaks-four-models-a-new-pro-and-other-upgrades-tipped-1.500757493' },
  { outlet: 'Sammy Fans', title: 'Rumor: Samsung Galaxy S28 could ditch triple cameras for a 200MP sensor', date: 'Nov 2026', href: 'https://www.sammyfans.com/2026/11/13/rumor-samsung-galaxy-s28-could-ditch-triple-cameras-for-a-200mp-sensor/' },
  { outlet: 'Sammy Fans', title: 'Samsung’s new Exynos strategy could give Galaxy S27 Pro a major boost', date: 'Nov 2026', href: 'https://www.sammyfans.com/2026/11/01/samsung-exynos-strategy-galaxy-s27-pro-major-boost/' },
  { outlet: 'Gadget Hacks', title: 'Samsung Galaxy OS could replace One UI? New leak raises questions', date: 'Oct 2026', href: 'https://samsung.gadgethacks.com/news/samsung-galaxy-os-replacing-one-ui-what-the-leak-claims/' },
  { outlet: 'Android Authority', title: 'Samsung Galaxy S27 leak suggests good news for pricing', date: 'Oct 2026', href: 'https://www.androidauthority.com/galaxy-s27-pricing-targets-and-display-details-3720884/' },
  { outlet: 'Sammy Fans', title: 'Alleged test reveals Galaxy S27 Ultra battery life with Exynos and Snapdragon chips', date: 'Sep 2026', href: 'https://www.sammyfans.com/2026/09/26/samsung-foundrys-comeback-gains-shape-around-2nm-and-taylor/' },
  { outlet: 'Android Authority', title: 'Galaxy S27 and S27 Plus could finally get a meaningful zoom camera upgrade', date: 'Aug 2026', href: 'https://www.androidauthority.com/galaxy-s27-and-s27-plus-zoom-camera-rumor-3705167/' },
  { outlet: 'Sammy Fans', title: 'Samsung Galaxy S27 Ultra could feature 4x super telephoto camera', date: 'Aug 2026', href: 'https://www.sammyfans.com/2026/08/30/galaxy-s27-ultra-4x-super-telephoto-camera/' },
  { outlet: 'Sportskeeda Tech', title: 'Samsung may already be developing holographic smartphone screens', date: '2026', href: 'https://tech.sportskeeda.com/mobiles/samsung-may-already-developing-holographic-smartphone-screens-per-leaks' },
  { outlet: 'Sammy Fans', title: 'Galaxy S27 might pack dual-cell 5200mAh silicon-carbon battery', date: 'Feb 2026', href: 'https://www.sammyfans.com/2026/02/09/samsung-dual-cell-5200mah-silicon-carbon-battery-phones/' },
];

export const education = [
  { title: 'BSc Statistics', place: 'University of Lagos', period: '2025 to 2029 (expected)', note: 'CGPA 4.33/5.0, Second Class Upper standing' },
  { title: 'Associate of Science in Computer Science', place: 'University of the People, Pasadena (online)', period: '2022 to 2024', note: 'Conferred. Accredited by WSCUC and DEAC' },
];

export const leadership = [
  { title: 'Class Governor', place: 'Statistics set, University of Lagos', period: 'Jul 2026 to present' },
  { title: 'Course Representative', place: 'CHM 101/102, University of Lagos', period: 'Jan 2026' },
  { title: 'Member', place: 'International Game Developers Association (IGDA)', period: '2023 to present' },
];

export const skills = [
  { area: 'Languages', items: 'TypeScript, JavaScript, Kotlin, Python, R, SQL' },
  { area: 'Web', items: 'React, Astro, Next.js, Tailwind CSS, Vite' },
  { area: 'Mobile', items: 'React Native, Kotlin with Jetpack Compose and Material 3' },
  { area: 'Backend and data', items: 'Cloudflare Workers, Node.js, FastAPI, Supabase, PostgreSQL, Payload CMS' },
  { area: 'Statistics', items: 'Statistical analysis, R, pandas' },
  { area: 'Ways of working', items: 'AI-assisted development, product specification, code review, deployment' },
];
