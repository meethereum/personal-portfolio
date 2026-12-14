import type {
  PersonInfo, Track, ExperienceEntry, Project,
  SkillGroup, Achievement, Publication, BlogEntry,
} from './types';

export const person: PersonInfo = {
  name:         'Meeth Panjwani',
  handle:       'meethereum',
  tagline:      'final year. CSE. building things that run on GPUs.',
  degree:       'B.Tech CSE',
  college:      'Walchand College of Engineering, Sangli',
  cgpa:         '8.04',
  minor:        'Fintech',
  years:        '2023–2027',
  targeting:    'ML/AI Engineering',
  interests:    ['Distributed Systems', 'AI/ML Infra', 'Developer Tooling'],
  email:        'meethpanjwani22@gmail.com',
  github:       'github.com/meethereum',
  linkedin:     'linkedin.com/in/meeth-panjwani-5165252a1',
  leetcode:     'leetcode.com/meethereum',
  leetcodeRating: 1754,
};

export const tracks: Track[] = [
  {
    id: 'intro',        number: '01', catalogNumber: 'MR-001',
    title: 'Intro',         duration: '1:12', shortcut: 'I',
    accentColor: '#4fc38a', drumKey: 'kick',
  },
  {
    id: 'experience',   number: '02', catalogNumber: 'MR-002',
    title: 'Experience',    duration: '3:40', shortcut: 'E',
    accentColor: '#3b8ecf', drumKey: 'kick',
  },
  {
    id: 'projects',     number: '03', catalogNumber: 'MR-003',
    title: 'Projects',      duration: '6:22', shortcut: 'P',
    accentColor: '#4fc38a', drumKey: 'snare',
  },
  {
    id: 'skills',       number: '04', catalogNumber: 'MR-004',
    title: 'Skills',        duration: '2:55', shortcut: 'K',
    accentColor: '#3b8ecf', drumKey: 'hihat',
  },
  {
    id: 'achievements', number: '05', catalogNumber: 'MR-005',
    title: 'Achievements',  duration: '2:18', shortcut: 'A',
    accentColor: '#4fc38a', drumKey: 'crash',
  },
  {
    id: 'opensource',   number: '06', catalogNumber: 'MR-006',
    title: 'Open Source',   duration: '1:50', shortcut: 'O',
    accentColor: '#3b8ecf', drumKey: 'tom1',
  },
  {
    id: 'publications', number: '07', catalogNumber: 'MR-007',
    title: 'Publications',  duration: '1:30', shortcut: 'B',
    accentColor: '#4fc38a', drumKey: 'tom2',
  },
  {
    id: 'contact',      number: '08', catalogNumber: 'MR-008',
    title: 'Contact',       duration: '0:45', shortcut: 'C',
    accentColor: '#3b8ecf', drumKey: 'ride',
  },
  {
    id: 'blogs',        number: '09', catalogNumber: 'MR-009',
    title: 'Blogs',         duration: '0:45', shortcut: 'L',
    accentColor: '#4fc38a', drumKey: 'tom2',
  },
];

export const experience: ExperienceEntry[] = [
  {
    id: 'nsm',
    role: 'Project Intern',
    org: 'NSM Nodal Centre',
    city: 'WCE, Sangli',
    period: 'Jun – Sep 2026',
    startMonth: 41,
    durationMonths: 4,
    type: 'job',
    venue: 'NSM Nodal Centre, WCE — 5-node GPU cluster',
    tags: ['Kubernetes', 'k3s', 'CUDA', 'MPI', 'OpenMP', 'GitOps', 'Flux', 'Sealed Secrets'],
    bullets: [
      'I ran a 5-node GPU cluster at college. When something broke — a firewall, a node going offline, access issues — people messaged me. I was the one who fixed it.',
      'Provisioned GPU nodes on k3s, wired up Flux for GitOps, debugged Sealed Secrets. Owned the full infra pipeline from bare metal to running workloads.',
      'Built a LeetCode-style judge for CUDA, MPI, and OpenMP code. Students submit; jobs queue through RabbitMQ, run sandboxed via Docker-in-Docker on the actual cluster, and get benchmark results back.',
    ],
  },
  {
    id: 'harbor',
    role: 'Open Source Contributor',
    org: 'CNCF — Harbor',
    city: 'Remote',
    period: 'Sep 2025 – present',
    startMonth: 32,
    durationMonths: 16,
    type: 'opensource',
    tags: ['Go', 'OCI', 'CI/CD', 'Docker'],
    bullets: [
      'Fixed 5+ bugs in Harbor, the CNCF-graduated OCI-compliant container registry.',
      'Cleaned up the CI/CD pipeline and rewrote contributor docs. New contributors now get up and running 30% faster.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'eventlens',
    title: 'EventLens',
    subtitle: 'Final-Year Capstone',
    catalogNumber: 'MR-003-A',
    year: '2026',
    tags: ['LangGraph', 'Neo4j', 'Vector DB', 'Python'],
    description: 'I wanted to understand how financial events relate to each other historically. So I built a multi-agent system: one agent fetches and parses events, another builds a Neo4j graph, and a third does case-based reasoning to find similar past situations.',
    highlights: [
      'Multi-agent pipeline with LangGraph',
      'Neo4j knowledge graph + Milvus vector memory',
      'Case-based reasoning for event similarity',
      'Final-year capstone project',
    ],
    links: [],
  },
  {
    id: 'metalens',
    title: 'MetaLens',
    subtitle: 'Lakehouse Metastore Viewer',
    catalogNumber: 'MR-003-B',
    year: '2024',
    tags: ['Node.js', 'React', 'PostgreSQL', 'Docker', 'Iceberg', 'Parquet'],
    description: "A web UI for browsing Iceberg and Parquet metastores. I led a team of four. The parsers handle over a million rows, and I added Git-style schema diffing so you can see exactly what changed between versions. Won first at Inspirion 4.0 (300+ teams). Presented at ICFT under IEEE Maharashtra.",
    highlights: [
      '1st at Inspirion 4.0 — 300+ teams',
      'Microservice parsers, 1M+ row throughput',
      'Git-style schema diff viewer',
      'IEEE ICFT presentation',
    ],
    links: [{ label: 'Medium', url: 'https://medium.com/@meethereum' }],
  },
  {
    id: 'graphmind',
    title: 'GraphMind',
    subtitle: 'Graph Memory for LLMs',
    catalogNumber: 'MR-003-C',
    year: '2025',
    tags: ['Milvus', 'Neo4j', 'Mistral', 'Python'],
    description: "LLMs forget things between sessions. I built a memory layer that stores extracted entities in Neo4j and embeddings in Milvus. At retrieval time, it fuses vector similarity with Personalised PageRank using Reciprocal Rank Fusion. Latency is under 500ms. The Mistral extraction pipeline cuts duplicate entities by 40%.",
    highlights: [
      'Sub-500ms retrieval latency',
      'Duplicate entities cut by 40%',
      'Hybrid vector + graph ranking via RRF',
      'One-command docker-compose',
    ],
    links: [],
  },
  {
    id: 'kvik',
    title: 'kvik',
    subtitle: 'KV Store in Go',
    catalogNumber: 'MR-003-D',
    year: '2024',
    tags: ['Go', 'BoltDB', 'Distributed Systems'],
    description: 'A consistent-hashing key-value store I wrote in Go to understand sharding properly. Each shard uses BoltDB. Requests route to the right shard over HTTP. Has unit and benchmark tests.',
    highlights: [
      'Consistent hashing ring',
      'HTTP forwarding between shards',
      'BoltDB persistence per shard',
      'Benchmark test suite',
    ],
    links: [],
  },
  {
    id: 'hpc-platform',
    title: 'GPU Grading Platform',
    subtitle: 'NSM Cluster Infra',
    catalogNumber: 'MR-003-E',
    year: '2026',
    tags: ['k3s', 'RabbitMQ', 'Docker-in-Docker', 'CUDA', 'MPI'],
    description: 'The platform I built during my NSM internship. Students submit CUDA, MPI, OpenMP, or Python code. Jobs queue through RabbitMQ, run isolated in Docker-in-Docker containers on the actual cluster hardware, and return benchmark results.',
    highlights: [
      'RabbitMQ job queue with priority lanes',
      'Docker-in-Docker sandboxing per submission',
      'CUDA / MPI / OpenMP / Python support',
      'Live results on cluster hardware',
    ],
    links: [],
  },
  {
    id: 'retrace',
    title: 'Retrace',
    subtitle: 'Cognee Hackathon',
    catalogNumber: 'MR-003-F',
    year: '2025',
    tags: ['LangGraph', 'Cognee'],
    description: 'Multi-agent learning system. Built at the Cognee hackathon.',
    highlights: ['Multi-agent knowledge graph learning'],
    links: [],
    isGraceNote: true,
  },
  {
    id: 'cignal',
    title: 'CIgnal',
    subtitle: 'GitHub App for CI failure triage',
    catalogNumber: 'MR-003-G',
    year: '2025',
    tags: ['RAG', 'MCP', 'GitHub App'],
    description: 'GitHub App that reads CI failure logs and explains what went wrong using RAG and the MCP protocol.',
    highlights: ['RAG-powered CI triage', 'MCP integration'],
    links: [],
    isGraceNote: true,
  },
  {
    id: 'ratelimiter',
    title: 'Rate Limiter',
    subtitle: 'Go Library',
    catalogNumber: 'MR-003-H',
    year: '2024',
    tags: ['Go', 'Systems'],
    description: 'Token-bucket and sliding-window rate limiter in Go. Zero external dependencies.',
    highlights: ['Token bucket + sliding window', 'Zero deps'],
    links: [],
    isGraceNote: true,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages', label: 'Languages', channel: 0,
    skills: ['C++', 'Python', 'Go'],
    relatedProjectIds: ['kvik', 'graphmind', 'ratelimiter'],
    color: '#4fc38a',
  },
  {
    id: 'infra', label: 'Infra', channel: 1,
    skills: ['Linux (Arch)', 'Docker', 'Kubernetes', 'k3s', 'Flux', 'GitOps', 'Sealed Secrets'],
    relatedProjectIds: ['hpc-platform', 'nsm'],
    color: '#3b8ecf',
  },
  {
    id: 'aiml', label: 'AI / ML', channel: 2,
    skills: ['LangGraph', 'Milvus', 'Neo4j', 'Mistral', 'RAG', 'MCP'],
    relatedProjectIds: ['eventlens', 'graphmind', 'retrace', 'cignal'],
    color: '#dde8e4',
  },
  {
    id: 'backend', label: 'Backend / DB', channel: 3,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'BoltDB', 'RabbitMQ'],
    relatedProjectIds: ['metalens', 'kvik'],
    color: '#4fc38a',
  },
];

export const concepts: string[] = [
  'DSA', 'OS', 'Networks', 'DBMS',
  'Distributed Systems', 'Consistent Hashing', 'CI/CD', 'GitOps',
];

export const achievements: Achievement[] = [
  {
    id: 'coep',
    title: 'COEP National Hackathon',
    event: 'COEP Hackathon 2025',
    year: '2025',
    rank: '1st Place',
    rankShort: '1st',
    teams: '300+',
    detail: 'First place at the national level.',
    isGold: true,
  },
  {
    id: 'inspirion',
    title: 'Inspirion 4.0',
    event: 'Inspirion 4.0',
    year: '2024',
    rank: '1st Place',
    rankShort: '1st',
    teams: '300+',
    detail: 'MetaLens won first. Presented at ICFT, IEEE Maharashtra Section.',
    isGold: true,
  },
  {
    id: 'wce-acm',
    title: 'WCE ACM Hackathon',
    event: 'WCE ACM Hackathon 2026',
    year: '2026',
    rank: 'Runner Up',
    rankShort: '2nd',
    teams: '200+',
    detail: 'Second place.',
    isGold: false,
  },
];

export const publications: Publication[] = [
  {
    id: 'metalens-icft',
    title: 'MetaLens: A Web-Based Metastore Viewer for Lakehouse Formats',
    venue: 'ICFT — IEEE Maharashtra Section',
    year: '2024',
    description: 'Presented the MetaLens architecture at ICFT: how the microservice parsers handle Iceberg and Parquet at scale, and how the Git-style schema diff works.',
    link: 'https://medium.com/@meethereum',
  },
];

/** Add URL-only entries now; optional metadata can be filled in later. */
export const blogs: BlogEntry[] = [];
