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
