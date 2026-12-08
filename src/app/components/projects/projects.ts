import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { Architecture, ArchitectureView } from './architecture/architecture';
import { Challenge, ChallengesView } from './challenges/challenges';
import { PhoneVideo } from './phone-video/phone-video';
import { AppDownloads, InstallOptions } from './install/install';

interface Tech {
  name: string;
  color: string;
}

type Category = 'freelance' | 'company' | 'personal';

const CATEGORY_LABEL: Record<Category, string> = {
  freelance: 'Freelance',
  company: 'Company',
  personal: 'Personal',
};

/** How many project cards show before "See more". */
const INITIAL_COUNT = 6;

const RASOILENS_APK =
  'https://github.com/chetanmittal9999/chetan-portfolio/releases/download/rasoilens-v1.0.0/RasoiLens.apk';

interface Project {
  id: number;
  title: string;
  description: string;
  type: string;
  category: Category;
  emoji: string;
  gradient: string;
  featured: boolean;
  github?: string;
  live?: string;
  /** Direct download link, e.g. an Android APK. */
  download?: string;
  /** Platform download cards (Android / iPhone) with install guide. */
  install?: AppDownloads;
  image?: string;
  /** Demo video played inside a phone frame in the details popup. */
  demo?: { src: string; poster?: string; framed?: boolean; rate?: number };
  /** Extra screenshots shown in the details popup (e.g. app screens). */
  gallery?: Shot[];
  /** Step-by-step user journey shown in the details popup. */
  steps?: Step[];
  /** Feature-level flows, each a short chain of stages. */
  workflows?: Workflow[];
  /** System diagram, request flow and sync notes. */
  architecture?: Architecture;
  /** Problems hit while building it, and how they were solved. */
  challenges?: Challenge[];
  techs: Tech[];
  highlights: string[];
}

interface Step {
  title: string;
  text: string;
}

interface Workflow {
  title: string;
  stages: string[];
  /** Optional extra detail shown under the stages. */
  note?: string;
}

interface Shot {
  src: string;
  alt: string;
}

const REACT: Tech = { name: 'React', color: '#61dafb' };
const VITE: Tech = { name: 'Vite', color: '#a855f7' };

interface Building {
  title: string;
  kind: string;
  description: string;
  icon: string;
  color: string;
  stack?: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RevealDirective, ArchitectureView, ChallengesView, PhoneVideo, InstallOptions],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  projects: Project[] = [
    {
      id: 12,
      title: 'RasoiLens — AI Kitchen Assistant',
      description:
        'An Android and iPhone app that helps Indian households waste less food. Snap your fridge and Google Gemini lists every item with quantity and freshness. The app tracks expiry, suggests recipes from 252 Indian dishes (or writes new ones with AI) using what\'s about to go bad, guides you step by step in cook mode, and builds your shopping list. Add items by photo, by voice ("ek kilo aloo, do packet doodh") or by tapping, all in English, Hindi and Hinglish.',
      type: 'Mobile App · Android & iOS',
      category: 'personal',
      emoji: '🍛',
      gradient: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 50%, #fde68a 100%)',
      featured: true,
      download: RASOILENS_APK,
      install: { apk: RASOILENS_APK, apkSize: '131 MB', ipa: '/RasoiLens.ipa', ipaSize: '21 MB' },
      image: '/assets/projects/rasoilens.webp',
      demo: {
        // Original video, unedited; only played a little slower.
        src: '/RasoiLens-demo.mp4',
        framed: false,
        rate: 0.75,
      },
      gallery: [
        {
          src: '/assets/projects/rasoilens/home.webp',
          alt: 'RasoiLens home screen with pantry stats and AI scan',
        },
        {
          src: '/assets/projects/rasoilens/pantry.webp',
          alt: 'Smart Pantry with expiry status and add options',
        },
        {
          src: '/assets/projects/rasoilens/recipes.webp',
          alt: 'Recipe Studio with AI recipes and pantry match',
        },
        {
          src: '/assets/projects/rasoilens/wishlist.webp',
          alt: 'Saved recipes showing missing ingredients',
        },
        {
          src: '/assets/projects/rasoilens/profile.webp',
          alt: 'Profile with monthly savings and language settings',
        },
      ],
      steps: [
        {
          title: 'Sign up',
          text: 'A few intro screens explain the app, then you log in or create an account.',
        },
        {
          title: 'Set preferences',
          text: 'Choose diet, allergies and favourite cuisines once. Recipes are filtered by them from then on.',
        },
        {
          title: 'App tour',
          text: 'New accounts get a short walkthrough of Scan, Pantry, Cook and Shopping, then a spoken welcome in their language.',
        },
        {
          title: 'Scan your kitchen',
          text: 'Snap the fridge or shelf, review the items AI was least sure about, and add them to the pantry.',
        },
        {
          title: 'Track the pantry',
          text: 'Items are sorted by expiry, and alerts show what is expired or should be used soon.',
        },
        {
          title: 'Cook',
          text: 'Pick a recipe that matches your pantry and follow cook mode. The pantry updates itself and low items go to the shopping list.',
        },
        {
          title: 'See your impact',
          text: 'Profile shows recipes cooked, food saved versus wasted and money saved each month.',
        },
      ],
      workflows: [
        {
          title: 'AI fridge scan',
          stages: [
            'Open camera / gallery → Photo compressed on the phone → Uploaded to the API',
            'Gemini identifies the items → Response validated (fixed JSON format)',
            'Review screen (least-certain items first) → User confirms or edits → Added to pantry',
          ],
        },
        {
          title: 'Pantry and expiry',
          stages: [
            'Every item → Status from expiry date (or the freshness detected by AI)',
            'Fresh / Use Soon / Expired → Sorted most urgent first → Shown on Alerts',
            'User marks it "Used up" or "Thrown away" → Recorded in the food log',
          ],
        },
        {
          title: 'Recipes based on your pantry',
          stages: [
            "252 recipes → Filtered by the user's diet → Each scored against the pantry",
            'Ready to cook / Almost (1–2 items short) / Missing items → Best match first',
          ],
          note: "AI recipes: pantry items (with use-soon items flagged) are sent to Gemini, which writes recipes using only those items plus basic masale. The server checks every recipe before showing it and saves it to the user's AI recipe history.",
        },
        {
          title: 'Cook mode',
          stages: [
            'Open recipe → Start cooking → One step per screen',
            'Step mentions a time ("5 minute") → Timer appears, phone vibrates when done',
            'Read-aloud reads the step',
            'Finish → Ingredients used are converted into pantry units and deducted (with Undo)',
            'Items running low → Offered for the shopping list',
            'Counted in Profile stats',
          ],
        },
        {
          title: 'Shopping list',
          stages: [
            'Add by hand or from a recipe → Tick items as bought (asks the amount)',
            '"Add to pantry" moves bought items into the pantry (with Undo)',
            'Or share the list as text on WhatsApp',
          ],
        },
        {
          title: 'Profile and impact',
          stages: [
            'Food log (used vs thrown away) + cooking history + scans',
            "This month's stats → ₹ saved estimate → Chart of recipes cooked over the last 4 weeks",
          ],
        },
      ],
      architecture: {
        client: {
          title: 'Mobile app',
          sub: 'React Native + Expo',
          items: [
            'Local stores (Zustand)',
            'Sync service',
            'Camera',
            'Speech-to-text',
            'Text-to-speech',
          ],
        },
        clientLink: 'HTTPS / JSON · JWT login token',
        server: {
          title: 'REST API',
          sub: 'Node.js + Express · Render, Frankfurt',
          items: ['Zod validation', 'Rate limits'],
        },
        services: [
          {
            title: 'PostgreSQL',
            sub: 'Neon, Frankfurt',
            items: ['Users', 'Pantry', 'Recipes', 'Logs'],
            link: 'SQL (pooled)',
          },
          {
            title: 'Google Gemini',
            sub: 'Structured JSON output',
            items: ['Image detection', 'Recipe writing'],
            link: 'HTTPS + JSON',
          },
        ],
        requestFlow: [
          "The app sends a request with the user's login token (JWT).",
          'The API checks the token and confirms the user still exists. If not, it returns 401 and the app logs out by itself.',
          'The request body is checked against a Zod schema, and invalid input is rejected.',
          'The API reads from or writes to PostgreSQL, or calls Gemini for a scan or AI recipe. If Gemini is busy, it retries automatically.',
          'A JSON response goes back to the app, which updates its local store and the screen.',
        ],
        sections: [
          {
            title: 'Data sync (offline-first)',
            stages: [
              'User changes something → Local store updates right away (screen responds instantly)',
              'Sync service notices the change → Uploads that collection a moment later',
              'App opens / returns to the foreground → Pending changes are uploaded first',
              'Then the latest server copy is downloaded',
            ],
            notes: [
              'Everything the app reads comes from the phone, so screens open instantly and keep working with a poor network.',
              'If two devices change the same thing, the change saved last wins. This applies per collection: pantry, shopping, favourites, cooking history, food log and settings.',
              "On logout, the user's data is cleared from the phone.",
            ],
          },
          {
            title: 'Development and deployment',
            stages: [
              'Code (TypeScript) → Type check + lint → API tests on a real Postgres database',
              'Push to GitHub → Render builds and deploys the API automatically',
              'Database changes are applied as numbered SQL migrations, using a direct connection',
              'Android release build → APK',
            ],
            notes: [
              'The scan and AI recipe features can run in a mock mode, so the app can be developed without using AI quota.',
              'The API and the database run in the same region (Frankfurt) to keep queries fast and so Gemini calls are allowed.',
            ],
          },
        ],
      },
      challenges: [
        {
          title: 'AI service blocked by server region',
          challenge:
            'Scans worked locally but failed in production. Gemini rejected requests from the Singapore server with "User location is not supported".',
          solution:
            'Read the production logs to find the exact error, confirmed the API key and quota were fine, then moved both the API and the database to Frankfurt, a supported region.',
          takeaway:
            'Third-party APIs can depend on where your server runs, so check region support before choosing hosting.',
        },
        {
          title: 'AI requests failing at busy times',
          challenge:
            'Gemini sometimes returned 503 (overloaded), and the scan failed straight away.',
          solution:
            'Added automatic retries with a growing wait (1.5 s, then 3 s) for 503 and 429 responses.',
        },
        {
          title: 'Read-aloud cutting off mid-sentence',
          challenge: 'Some phones stopped speaking partway through a long text.',
          solution:
            "Picked the best voice installed on the device (offline, Indian accent, highest quality), and avoided Android's online voices, which can silently drop speech.",
        },
        {
          title: 'Converting recipe quantities into pantry units',
          challenge:
            'Recipes use free text ("1/2 cup", "2 chammach", "3 kali", "swad anusar"), while the pantry stores exact amounts.',
          solution:
            "Built a converter that turns these into grams, ml or counts, then into each pantry item's own unit. When no sensible conversion exists, it asks the user instead of guessing.",
        },
        {
          title: 'Understanding Hinglish voice input',
          challenge:
            'Users say things like "ek kilo aloo, do packet doodh aur paneer", mixing languages, number words and units.',
          solution:
            'Wrote a parser that handles English, Hinglish and Hindi script, number words ("do", "dozen"), units and filler words. One sentence becomes several pantry items.',
        },
        {
          title: 'Stopping AI from inventing ingredients',
          challenge:
            "AI-generated recipes added ingredients the user didn't have, like cream or paneer.",
          solution:
            'Gave Gemini a strict prompt (only pantry items plus basic masale, use expiring items first), forced a fixed JSON format, and validated every recipe on the server before showing it.',
        },
        {
          title: 'Handling uncertain AI detections',
          challenge: 'The AI confuses similar items, such as methi and palak.',
          solution:
            'Gemini returns a confidence score for each item. The review screen shows the least-confident items first, phrased as "Is this methi?", so users check only what matters.',
        },
        {
          title: 'Offline-first sync across devices',
          challenge:
            'The app had to feel instant and keep working on a weak network, while still saving data to the cloud.',
          solution:
            "All screens read from local stores. A sync service uploads changes shortly after they happen, and pulls the server copy when the app opens. It skips anything with unsent local changes and doesn't re-upload data it just received. When two devices conflict, the latest save wins.",
        },
        {
          title: 'Login sessions for accounts that no longer exist',
          challenge:
            'After the database moved, old login tokens were still valid but pointed to users who no longer existed. This caused database errors.',
          solution:
            'The API now checks that the user exists on every request and returns 401 if not. The app then logs the user out automatically.',
        },
        {
          title: 'Production build failing on deploy',
          challenge:
            'The first deploy failed with "Cannot find type definition file for \'node\'".',
          solution:
            'Found that NODE_ENV=production made npm skip the build tools (dev dependencies). Fixed the build command to include them during the build only.',
        },
        {
          title: 'Free hosting cold starts vs database cost',
          challenge:
            'The free server sleeps when idle, so the first request takes 30–50 s. A health check that queries the database would keep the database awake too and use up its free compute hours.',
          solution:
            'Added a lightweight /api/ping endpoint that never touches the database, and used it for uptime monitoring.',
        },
        {
          title: 'Safe database migrations on serverless Postgres',
          challenge:
            'Neon has a pooled connection (best for the app) and a direct connection (needed for schema changes).',
          solution:
            'The app uses the pooled connection, while migration and seed scripts automatically switch to the direct one. Migrations are numbered SQL files, and the seed script can be run again safely.',
        },
        {
          title: 'Photo uploads: size, format and privacy',
          challenge:
            "Phone photos are large and come in different formats, including iPhone's HEIC, and users' kitchen photos are private.",
          solution:
            "Photos are compressed on the phone before upload. The server checks the real file type from the file's own bytes, not just the name. Photos are processed in memory only and never stored.",
        },
        {
          title: 'Controlling AI cost and abuse',
          challenge: 'Every scan and AI recipe costs money.',
          solution:
            "Per-user hourly limits on scans and AI recipes, a separate rate limit on login attempts, and a mock mode for development so building the app doesn't use AI quota.",
        },
        {
          title: 'Rendering 250+ recipes smoothly',
          challenge: 'Showing all recipes at once made the list slow.',
          solution:
            'Recipes are scored against the pantry, then shown in pages with a "Show more" button. Search still works across the whole catalogue.',
        },
      ],
      techs: [
        { name: 'React Native', color: '#61dafb' },
        { name: 'Expo', color: '#111827' },
        { name: 'TypeScript', color: '#3178c6' },
        { name: 'Node.js', color: '#3c873a' },
        { name: 'PostgreSQL', color: '#336791' },
        { name: 'Gemini AI', color: '#8e75ff' },
      ],
      highlights: [
        'AI Fridge Scan with Gemini',
        'Hindi & Hinglish Voice Input',
        'Pantry-based Recipes & Cook Mode',
        'Expiry Alerts & Shopping List',
      ],
    },
    {
      id: 10,
      title: 'ORVA by LATIO',
      description:
        'A premium website for a customized interiors brand known for glass partitions, doors, wall paneling and wardrobe shutters. I handled the UI/UX design and frontend: an editorial luxury look, a nine-category product catalogue driven by typed data, quote and WhatsApp enquiries, and scroll animations that respect reduced-motion settings.',
      type: 'Client Website · Interiors',
      category: 'freelance',
      emoji: '🚪',
      gradient: 'linear-gradient(135deg, #f5f0e6 0%, #e8dcc4 50%, #d6c3a0 100%)',
      featured: true,
      live: 'https://orvabylatio.com/',
      image: '/assets/projects/orva.webp',
      techs: [
        { name: 'Next.js 16', color: '#111827' },
        { name: 'React 19', color: '#61dafb' },
        { name: 'TypeScript', color: '#3178c6' },
        { name: 'Tailwind CSS v4', color: '#38bdf8' },
        { name: 'Motion', color: '#ec4899' },
      ],
      highlights: [
        'Data-driven Product Catalogue',
        'Quote & WhatsApp Enquiries',
        'SEO & Partial Prerendering',
      ],
    },
    {
      id: 8,
      title: 'Techtattava',
      description:
        'Official website for Techtattava — a software development, AI/ML and tech consulting company. Presents services, expertise and company story with a modern, fast and fully responsive interface.',
      type: 'Company Website',
      category: 'freelance',
      emoji: '💡',
      gradient: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 50%, #e0f2fe 100%)',
      featured: true,
      live: 'https://techtattava.in/',
      image: '/assets/projects/techtattava.webp',
      techs: [REACT, VITE, { name: 'Responsive UI', color: '#2563eb' }],
      highlights: ['Software Development', 'AI/ML Services', 'Tech Consulting'],
    },
    {
      id: 11,
      title: 'Denefits',
      description:
        'A payments platform that helps businesses offer flexible billing and installment plans at checkout. At Bridging Technologies I built its fully responsive Angular UI for 10,000+ users, developed data-heavy Reactive Forms with custom validation, and improved page load performance by 35% with lazy loading and code splitting.',
      type: 'Fintech Product · Bridging Technologies',
      category: 'company',
      emoji: '💳',
      gradient: 'linear-gradient(135deg, #e0f2fe 0%, #dbeafe 50%, #ede9fe 100%)',
      featured: true,
      image: '/assets/projects/denefits.webp',
      live: 'https://www.denefits.com/',
      techs: [
        { name: 'Angular', color: '#dd0031' },
        { name: 'TypeScript', color: '#3178c6' },
        { name: 'Reactive Forms', color: '#c3002f' },
        { name: 'Bootstrap', color: '#7952b3' },
      ],
      highlights: [
        'Responsive UI for 10k+ Users',
        'Complex Forms & Validation',
        '35% Faster Page Loads',
      ],
    },
    {
      id: 7,
      title: 'Apna Bhattu Kalan',
      description:
        'Apne Gaon Ki Apni Digital Duniya — a hyperlocal platform for Bhattu Kalan, Haryana. Residents can find local shops and services, jobs, buy & sell listings, kheti updates, notices and events, all in one trusted place.',
      type: 'Community Platform',
      category: 'personal',
      emoji: '🏡',
      gradient: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 50%, #fef9c3 100%)',
      featured: true,
      live: 'https://apnabhattu.techtattava.in/',
      image: '/assets/projects/apnabhattu.webp',
      techs: [REACT, VITE, { name: 'Responsive UI', color: '#2563eb' }],
      highlights: ['Local Business Directory', 'Jobs & Buy/Sell', 'Notices & Events'],
    },
    {
      id: 9,
      title: 'Amit Kumar — Geospatial Portfolio',
      description:
        'Personal portfolio for a GIS & Remote Sensing professional, showcasing geospatial projects, expertise and experience through a clean, content-focused design that works on every screen.',
      type: 'Portfolio Website',
      category: 'freelance',
      emoji: '🛰️',
      gradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #ccfbf1 100%)',
      featured: false,
      live: 'https://amitktala.com/',
      image: '/assets/projects/amitktala.webp',
      techs: [REACT, VITE, { name: 'Responsive UI', color: '#2563eb' }],
      highlights: ['GIS & Remote Sensing', 'Project Showcase', 'Personal Branding'],
    },
  ];

  /** Work in progress — added to the portfolio once launched. */
  building: Building[] = [
    {
      title: 'Web & Mobile Product',
      kind: 'AdvaDigital',
      description:
        "A product I'm building at AdvaDigital for web and mobile. More details once it launches.",
      icon: '📱',
      color: '#8b5cf6',
    },
    {
      title: 'Freelance Product',
      kind: 'Freelance',
      description: "A product I'm building for a freelance client. It'll be added here soon.",
      icon: '🤝',
      color: '#0ea5e9',
    },
    {
      title: 'Personal Projects',
      kind: 'Personal',
      description: "A few side projects I'm building on my own time. They'll be added here soon.",
      icon: '🧪',
      color: '#ec4899',
    },
  ];

  readonly initialCount = INITIAL_COUNT;
  readonly showAll = signal(false);
  readonly visible = computed(() =>
    this.showAll() ? this.projects : this.projects.slice(0, INITIAL_COUNT),
  );

  readonly selected = signal<Project | null>(null);
  /** Active tab in the popup's "How it works" area. */
  readonly tab = signal<'steps' | 'flows' | 'arch' | 'challenges'>('steps');
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  label(category: Category): string {
    return CATEGORY_LABEL[category];
  }

  open(project: Project): void {
    this.selected.set(project);
    this.tab.set(project.steps?.length ? 'steps' : project.workflows?.length ? 'flows' : 'arch');
    document.documentElement.classList.add('modal-open');
    this.dialog()?.nativeElement.showModal();
  }

  selectTab(tab: 'steps' | 'flows' | 'arch' | 'challenges', event: Event): void {
    this.tab.set(tab);
    (event.currentTarget as HTMLElement).scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  close(): void {
    this.dialog()?.nativeElement.close();
  }

  /** Runs on every close path: button, Esc key, backdrop click. */
  onClosed(): void {
    document.documentElement.classList.remove('modal-open');
    this.selected.set(null);
  }

  /** A click whose target is the <dialog> itself landed on the backdrop. */
  onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }

  domain(url: string): string {
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  }
}
