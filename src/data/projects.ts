
export type ProjectStatus =
  | 'hackathon prototype'
  | 'hackathon prototype on synthetic data'
  | 'in progress'
  | 'planned'
  | 'completed'
  | '[todo]'

export type Project = {
  id: string
  title: string
  description: string
  problem: string
  solution: string
  stack: string[]
  role: string
  teamSize: string
  status: ProjectStatus
  githubUrl?: string
  demoUrl?: string
}

const projectData = [
  {
    id: 'opsagent',
    title: 'OpsAgent',
    description:
      'An operations assistant for small businesses. It analyses order, inventory and supplier data, identifies operational exceptions, investigates potential causes and prepares recommended actions for human approval.',

    problem:
      'Small businesses often manage orders, inventory and supplier information across disconnected workflows. Identifying stock shortages, delayed orders and supplier issues requires manual monitoring, making operational decisions slower and less efficient.',

    solution:
      'An AI-assisted operations platform that analyses business data, detects exceptions and prepares actionable recommendations. Human approval is required before recommended actions are executed, keeping business owners in control.',

    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'LLM Tool Calling',
    ],

    role:
      'Focused primarily on backend engineering, implementing FastAPI read APIs, PostgreSQL integration and SQLAlchemy data access. Also contributed to automated backend testing and mobile application development.',

    teamSize: '3',
    status: 'hackathon prototype on synthetic data',
  },

  {
    id: 'awesome-blog',
    title: 'Awesome-Blog',
    description:
      'A full-stack blogging platform that combines content publishing with social interactions, allowing users to create, manage and explore written content.',

    problem:
      'Basic blogging platforms primarily focus on publishing articles, with limited emphasis on user interaction and community engagement. This project explores combining content management with social features in a single application.',

    solution:
      'Developed an initial blogging MVP with a React frontend, Flask backend and SQLite database. The next architectural iteration focuses on a more scalable backend using FastAPI, PostgreSQL and SQLAlchemy.',

    stack: [
      'React',
      'Flask',
      'Python',
      'SQLite',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
    ],

    role:
      'Full-stack project development, covering frontend implementation, backend API development, database integration and architectural improvements.',

    teamSize: 'Not specified',
    status: 'in progress',
  },

  {
    id: 'trashflix',
    title: 'TrashFlix',
    description:
      'A movie discovery platform focused on retro, obscure and niche cinema, helping users explore films beyond mainstream recommendations.',

    problem:
      'Mainstream movie discovery platforms tend to prioritise popular releases, making it harder for viewers to discover obscure, independent and lesser-known films.',

    solution:
      'A discovery-focused web application built around film search, categorisation and exploration, with a React frontend and FastAPI backend.',

    stack: [
      'React',
      'FastAPI',
      'Python',
    ],

    role:
      'Project development focused on frontend implementation, backend API development and the movie discovery experience.',

    teamSize: 'Not specified',
    status: 'in progress',
  },
] satisfies Project[]

export const projects: Project[] = projectData
