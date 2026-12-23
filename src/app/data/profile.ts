/**
 * Single source of truth for personal information.
 *
 * Rule: only confirmed information lives here. Anything unknown stays `null`
 * (or an empty list) and the UI hides it — never fill a field with a guess.
 */

export interface ProfileLinks {
  /** e.g. 'https://github.com/<user>' */
  github: string | null;
  /** e.g. 'https://www.linkedin.com/in/<user>' */
  linkedin: string | null;
  /** professional e-mail, rendered as a mailto: link */
  email: string | null;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  roleSecondary: string;
  location: string;
  timezone: string;
  statement: string;
  intro: string;
  /** e.g. 'Open to backend engineering roles' — only set when confirmed. */
  availability: string | null;
  links: ProfileLinks;
}

export const PROFILE: Profile = {
  name: 'Luciano Alfredo',
  shortName: 'LA',
  role: 'Software Engineer',
  roleSecondary: 'Backend Engineer',
  location: 'Luanda, Angola',
  timezone: 'Africa/Luanda',
  statement: 'Building software systems with engineering, simplicity and purpose.',
  intro:
    'I design and build backend systems, APIs and applications. My work sits where software ' +
    'architecture meets day-to-day engineering: clear service boundaries, well-modelled data, ' +
    'and code that stays simple to read, test and operate.',
  availability: null,
  links: {
    github: 'https://github.com/lucianalfred',
    linkedin: 'https://www.linkedin.com/in/luciano-alfredo-7babbb216/',
    email: 'lucianalfredev@gmail.com',
  },
};

export interface NavItem {
  id: string;
  label: string;
  sub: { label: string; fragment: string }[];
}

export const NAV: NavItem[] = [
  {
    id: 'about',
    label: 'about',
    sub: [
      { label: 'profile', fragment: 'about' },
      { label: 'experience', fragment: 'journey' },
      { label: 'interests', fragment: 'interests' },
    ],
  },
  {
    id: 'projects',
    label: 'projects',
    sub: [
      { label: '42 common core', fragment: 'project-42-cursus' },
      { label: 'minishell', fragment: 'project-minishell' },
      { label: 'philosophers', fragment: 'project-philosophers' },
    ],
  },
  {
    id: 'expertise',
    label: 'expertise',
    sub: [
      { label: 'backend', fragment: 'expertise' },
      { label: 'data', fragment: 'expertise' },
      { label: 'distributed', fragment: 'expertise' },
    ],
  },
  {
    id: 'writing',
    label: 'writing',
    sub: [
      { label: 'notes', fragment: 'writing' },
      { label: 'topics', fragment: 'writing' },
    ],
  },
  {
    id: 'contact',
    label: 'contact',
    sub: [{ label: 'get in touch', fragment: 'contact' }],
  },
];
