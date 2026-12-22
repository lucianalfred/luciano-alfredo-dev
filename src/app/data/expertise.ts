export interface ExpertiseGroup {
  code: string;
  title: string;
  summary: string;
  items: string[];
  glyph: 'server' | 'database' | 'graph' | 'device' | 'neural' | 'tools';
}

/** Main specialisation, shown as the primary module of the panel. */
export const PRIMARY_STACK = {
  primary: { label: 'Java · Spring Boot', note: 'main specialisation' },
  complementary: { label: 'C# · .NET', note: 'complementary' },
};

export const EXPERTISE: ExpertiseGroup[] = [
  {
    code: 'B',
    title: 'Backend Engineering',
    summary: 'Services and APIs with explicit contracts and clear boundaries.',
    items: ['Java', 'Spring Boot', 'C#', '.NET', 'REST APIs', 'Microservices'],
    glyph: 'server',
  },
  {
    code: 'D',
    title: 'Databases & Data',
    summary: 'Relational modelling first; data shaped for the questions it must answer.',
    items: ['SQL Server', 'PostgreSQL', 'SQL', 'Database Design', 'Data Engineering'],
    glyph: 'database',
  },
  {
    code: 'S',
    title: 'Distributed Systems',
    summary: 'Asynchronous communication between services through messages and events.',
    items: ['RabbitMQ', 'Kafka', 'Messaging', 'Event-Driven Architecture'],
    glyph: 'graph',
  },
  {
    code: 'F',
    title: 'Frontend & Mobile',
    summary: 'Interfaces for the systems behind them, on the web and on mobile.',
    items: ['Flutter', 'Dart', 'Angular'],
    glyph: 'device',
  },
  {
    code: 'I',
    title: 'Artificial Intelligence',
    summary: 'Integrating models and data processing into real applications.',
    items: ['Python', 'AI Engineering', 'Data Processing', 'AI Integration'],
    glyph: 'neural',
  },
  {
    code: 'T',
    title: 'Engineering Tools',
    summary: 'The everyday discipline around the code.',
    items: ['Git', 'Linux', 'Docker', 'Testing', 'Software Architecture'],
    glyph: 'tools',
  },
];

export const INTERESTS: { title: string; note: string }[] = [
  { title: 'Software Architecture', note: 'boundaries, trade-offs, decisions' },
  { title: 'Distributed Systems', note: 'consistency, failure, messaging' },
  { title: 'Backend Engineering', note: 'services, apis, persistence' },
  { title: 'Artificial Intelligence', note: 'models inside real products' },
  { title: 'Data Engineering', note: 'pipelines and data modelling' },
  { title: 'Banking Technology', note: 'core systems, payments, reliability' },
  { title: 'System Design', note: 'from requirements to components' },
  { title: 'Competitive Programming', note: 'algorithms under constraints' },
];

export const WRITING_TOPICS: string[] = [
  'Java & Spring Boot',
  '.NET & C#',
  'Backend Engineering',
  'Software Architecture',
  'Artificial Intelligence',
  'Engineering Practices',
  'Programming Fundamentals',
];

export interface Note {
  title: string;
  topic: string;
  /** ISO date, e.g. '2027-01-15' */
  date: string;
  url: string;
  /** where it was published, e.g. 'LinkedIn' */
  source: string;
}

/** Add published articles / LinkedIn posts here. Newest first. */
export const NOTES: Note[] = [];
