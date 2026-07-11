export interface Project {
  name: string;
  /** TODO(Ibrahim): every one-liner is yours to write — these are scaffolding. */
  oneLiner: string;
  stack: string[];
  /** Flat color for the pixel icon placeholder until real icons are drawn. */
  iconColor: string;
  links: { github?: string; live?: string; paper?: string };
}

export const PROJECTS: Project[] = [
  {
    name: 'ORBITRACE',
    oneLiner: 'The flagship — F1 racing, simulated pixel by pixel.',
    stack: ['TypeScript', 'Canvas'],
    iconColor: '#c94f4f',
    links: { github: 'https://github.com/' },
  },
  {
    name: 'SafeWatch',
    oneLiner: 'CCTV fight detection with a civic purpose.',
    stack: ['Python', 'Computer Vision'],
    iconColor: '#5a6a7a',
    links: { github: 'https://github.com/' },
  },
  {
    name: 'Outlier',
    oneLiner: 'The GPA app being shipped — with Zee the markhor.',
    stack: ['React', 'TypeScript', 'Vite'],
    iconColor: '#4a7a5c',
    links: { github: 'https://github.com/', live: 'https://example.com' },
  },
  {
    name: 'RepLog',
    oneLiner: 'Training log — sets, reps, streaks.',
    stack: ['React', 'Firebase'],
    iconColor: '#8a6a4a',
    links: { github: 'https://github.com/' },
  },
  {
    name: 'ORBITVIEW',
    oneLiner: 'The night sky, computed and drawn.',
    stack: ['TypeScript', 'astronomy-engine'],
    iconColor: '#3b6a8a',
    links: { github: 'https://github.com/' },
  },
];
