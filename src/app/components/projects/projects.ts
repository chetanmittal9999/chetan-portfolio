import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';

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
  image?: string;
  techs: Tech[];
  highlights: string[];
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
  imports: [RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  projects: Project[] = [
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
      description: "A product I'm building at AdvaDigital for web and mobile. More details once it launches.",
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
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  label(category: Category): string {
    return CATEGORY_LABEL[category];
  }

  open(project: Project): void {
    this.selected.set(project);
    document.documentElement.classList.add('modal-open');
    this.dialog()?.nativeElement.showModal();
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
