export type ProjectArt = 'lab' | 'point' | 'flow' | 'ai';

export interface Project {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  features: string[];
  architecture: string | null;
  github: string | null;
  art: ProjectArt;
  /** true while the definitive description is still being written */
  draft?: boolean;
}

/**
 * Only facts provided by Luciano. Projects marked `draft` have no confirmed
 * details yet: the UI shows them as "documentation in progress".
 */
export const PROJECTS: Project[] = [
  {
    id: 'deliverylab',
    code: 'P/01',
    name: 'DeliveryLab',
    category: 'Engineering lab · Backend architecture',
    description:
      'A software engineering project for exploring backend architecture, communication ' +
      'between services and distributed systems.',
    stack: [],
    features: ['Backend architecture', 'Service-to-service communication', 'Distributed systems'],
    architecture: null,
    github: null,
    art: 'lab',
  },
  {
    id: 'deliverypoint',
    code: 'P/02',
    name: 'DeliveryPoint',
    category: 'Software development',
    description: 'Software development project.',
    stack: [],
    features: [],
    architecture: null,
    github: null,
    art: 'point',
    draft: true,
  },
  {
    id: 'flowcast',
    code: 'P/03',
    name: 'Flowcast',
    category: 'Software development',
    description: 'Software development project.',
    stack: [],
    features: [],
    architecture: null,
    github: null,
    art: 'flow',
    draft: true,
  },
  {
    id: 'rpo-ai',
    code: 'P/04',
    name: 'RPO-AI',
    category: 'Artificial Intelligence',
    description: 'A project in the field of artificial intelligence.',
    stack: [],
    features: [],
    architecture: null,
    github: null,
    art: 'ai',
    draft: true,
  },
];

export interface CursusProject {
  name: string;
  summary: string;
  lang: string;
}

/** 42 Common Core projects — summaries describe the public subject of each project. */
export const CURSUS: CursusProject[] = [
  { name: 'Libft', summary: 'Re-implementation of a subset of the C standard library, plus linked lists.', lang: 'C' },
  { name: 'get_next_line', summary: 'Reading a file descriptor line by line with a static buffer.', lang: 'C' },
  { name: 'ft_printf', summary: 'A variadic formatted-output function, rebuilt from scratch.', lang: 'C' },
  { name: 'push_swap', summary: 'Sorting a stack with a restricted instruction set and minimal moves.', lang: 'C' },
  { name: 'born2beroot', summary: 'Setting up and hardening a Linux server in a virtual machine.', lang: 'Linux' },
  { name: 'minitalk', summary: 'Client–server communication using only UNIX signals.', lang: 'C' },
  { name: 'philosophers', summary: 'The dining philosophers: threads, mutexes and data races.', lang: 'C' },
  { name: 'minishell', summary: 'A small bash-like shell: parsing, pipes, redirections, processes.', lang: 'C' },
];

export interface JourneyEntry {
  period: string | null;
  title: string;
  org: string;
  note: string;
  kind: 'experience' | 'education' | 'event';
}

/**
 * Experience & education — confirmed entries only.
 * Add professional experience here (kind: 'experience') with real dates.
 */
export const JOURNEY: JourneyEntry[] = [
  {
    period: null,
    title: 'Software Engineering — 42 Common Core',
    org: '42 school',
    note: 'Peer-to-peer, project-based curriculum: C, Unix, algorithms, concurrency and systems.',
    kind: 'education',
  },
  {
    period: null,
    title: 'Programming Marathon — VII edition',
    org: 'ISPTEC · Luanda',
    note: 'Team participation in the programming marathon.',
    kind: 'event',
  },
  {
    period: null,
    title: 'AOCPC — Angolan Collegiate Programming Contest',
    org: 'ISPTEC · Luanda',
    note: 'Team participation in the national collegiate programming contest.',
    kind: 'event',
  },
];
