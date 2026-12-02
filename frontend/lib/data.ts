export interface BrowseItem {
  id: string;
  type: 'project' | 'skill' | 'experience' | 'service' | 'blog';
  title: string;
  slug: string;
  description: string;
  category?: string;
  year?: string;
  match?: string;
  tech?: string[];
  tags?: string[];
  bullets?: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  imageUrl?: string | null;
  badge?: string;
  duration?: string;
  rank?: number;
  level?: number;
  readTime?: number;
  publishedAt?: string;
  featured?: boolean;
}

export interface EngineeringDecision {
  title: string;
  choice: string;
  tradeoff: string;
  outcome: string;
}

export interface ArchitectureNode {
  id: string;
  step: string;
  label: string;
  stack: string;
  detail: string;
  samplePayload: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  tech: string[];
  contributions: string[];
  features: string[];
  outcomes: string[];
  outcome?: string;
  image_url: string;
  imageUrl?: string | null;
  github_url: string | null;
  githubUrl?: string | null;
  live_url: string | null;
  liveUrl?: string | null;
  status: 'Completed' | 'Active Development';
  featured?: boolean;
  year?: string;
  domainTag?: string;
  methodology?: string;
  engineeringDecisions?: EngineeringDecision[];
  architectureNodes?: ArchitectureNode[];
}

export interface SkillItem {
  rank: number;
  name: string;
  category: string;
  slug: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  type: string;
  badge: string;
  description: string;
  bullets: string[];
  tech: string[];
  slug: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  features: string[];
  tag: string;
  match: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  publishedAt: string;
  views: number;
  readTime: number;
  coverImage?: string | null;
  content?: string;
  published?: boolean;
}

export function resolveProjectImage(projectOrUrl: unknown): string {
  if (!projectOrUrl) return '/images/projects/ar-growth-lab-real.jpg';

  let raw = '';
  let lookup = '';

  if (typeof projectOrUrl === 'string') {
    raw = projectOrUrl.trim();
    lookup = raw.toLowerCase();
  } else if (typeof projectOrUrl === 'object' && projectOrUrl !== null) {
    const p = projectOrUrl as {
      id?: string;
      slug?: string;
      title?: string;
      category?: string;
      imageUrl?: string | null;
      image_url?: string | null;
    };
    raw = (p.image_url || p.imageUrl || '').trim();
    lookup = `${p.id || ''} ${p.slug || ''} ${p.title || ''} ${p.category || ''} ${raw}`.toLowerCase();
  }

  const normalizedRaw = raw.toLowerCase();
  const isLegacySvg =
    normalizedRaw.endsWith('.svg') || normalizedRaw.includes('.svg?');

  if (raw && !isLegacySvg) {
    return raw;
  }

  if (
    lookup.includes('ar-growth-lab.svg') ||
    lookup.includes('growth lab') ||
    lookup.includes('argrowth') ||
    lookup.includes('ar-growth')
  ) {
    return '/images/projects/ar-growth-lab-real.jpg';
  }
  if (
    lookup.includes('ai-agent-system.svg') ||
    lookup.includes('plagiarism') ||
    lookup.includes('document') ||
    lookup.includes('agent') ||
    lookup.includes('nlp')
  ) {
    return '/images/projects/ai-agent-system-real.jpg';
  }
  if (
    lookup.includes('analytics-dashboard.svg') ||
    lookup.includes('dijkstra') ||
    lookup.includes('pathfinding') ||
    lookup.includes('analytics') ||
    lookup.includes('dashboard') ||
    lookup.includes('algorithm')
  ) {
    return '/images/projects/analytics-dashboard-real.jpg';
  }
  if (
    lookup.includes('ecommerce-store.svg') ||
    lookup.includes('memory') ||
    lookup.includes('allocation') ||
    lookup.includes('simulator') ||
    lookup.includes('systems') ||
    lookup.includes('commerce') ||
    lookup.includes('store')
  ) {
    return '/images/projects/ecommerce-store-real.jpg';
  }

  return '/images/projects/ar-growth-lab-real.jpg';
}

export const fallbackProjects: ProjectItem[] = [
  {
    id: '1',
    slug: 'ar-growth-lab-platform',
    title: 'AR Growth Lab — Agency Site & Admin CMS',
    category: 'Full Stack & AI',
    description:
      'Fast Next.js and FastAPI agency website with a built-in admin panel to update projects, posts, and messages live.',
    problem:
      'Most portfolio and agency sites either lock content inside hardcoded files or stall while waiting on a cold backend server. I wanted one site that loads fast and lets me update projects, blog posts, and profile info without pushing code.',
    solution:
      'I built a Next.js 16 frontend connected to a FastAPI backend with SQLAlchemy, cookie-based admin login, and a 1.5-second fallback so pages stay responsive even if the API sleeps.',
    architecture:
      'Next.js 16 App Router -> 1.5s API Timeout Fallback -> FastAPI Backend -> SQLAlchemy (SQLite / NeonDB Postgres) -> Admin Login & Site Stats',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'FastAPI',
      'SQLAlchemy 2.0',
      'PostgreSQL (NeonDB)',
      'Tailwind CSS',
      'GSAP ScrollTrigger',
    ],
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'FastAPI',
      'SQLAlchemy 2.0',
      'PostgreSQL (NeonDB)',
      'Tailwind CSS',
      'GSAP ScrollTrigger',
    ],
    contributions: [
      'Built 18 Next.js 16 App Router pages with fast server rendering and zero layout shift.',
      'Created an async FastAPI backend with request validation, secure cookie login, and admin routes to manage site content.',
      'Set up SQLAlchemy 2.0 models that run on local SQLite in development and NeonDB PostgreSQL in production.',
      'Wrote a 5-test Pytest API suite covering health checks, projects, blog routes, contact spam checks, and site settings.',
    ],
    features: [
      'Admin panel to add or edit projects, blog posts, and profile details live',
      '1.5-second request timeout with local fallback so pages stay fast',
      'Built-in visitor analytics tracking page views, messages, and CV downloads',
      'Clean responsive layout with scroll animations and mobile navigation',
    ],
    outcomes: [
      '18 Next.js pages built and deployed',
      '5/5 automated Pytest API tests passing',
      'Full Admin CMS for live updates',
    ],
    outcome: '18 Next.js pages built and deployed · 5/5 automated Pytest API tests passing · Full Admin CMS for live updates',
    image_url: '/images/projects/ar-growth-lab-real.jpg',
    imageUrl: '/images/projects/ar-growth-lab-real.jpg',
    github_url: 'https://github.com/abdulrehman',
    githubUrl: 'https://github.com/abdulrehman',
    live_url: 'https://argrowthlab.com',
    liveUrl: 'https://argrowthlab.com',
    status: 'Completed',
    featured: true,
    year: '2026',
    domainTag: 'Full Stack & AI',
    methodology:
      'Next.js 16 frontend paired with a FastAPI backend, SQLAlchemy (SQLite and NeonDB Postgres), cookie-based login, and built-in site analytics.',
    engineeringDecisions: [
      {
        title: 'Why FastAPI sits beside Next.js instead of putting SQL in Route Handlers',
        choice: 'Dedicated FastAPI backend with Pydantic v2 validation',
        tradeoff: 'Required managing CORS headers, cookie forwarding, and a second deployment target.',
        outcome: 'Keeps data validation, rate limiting, and admin auth isolated from UI builds.',
      },
      {
        title: 'Why a 1.5s timeout fallback protects page loads',
        choice: 'AbortController 1500ms timeout paired with typed local fallback records',
        tradeoff: 'Cold backend starts can briefly show cached fallback data on the first hit.',
        outcome: 'Pages render reliably even when the API service is sleeping or offline.',
      },
      {
        title: 'Why SQLAlchemy 2.0 supports both SQLite and PostgreSQL',
        choice: 'Shared ORM models with environment-driven connection strings',
        tradeoff: 'Avoided Postgres-only column operators so local SQLite stays compatible.',
        outcome: 'Fast zero-setup local testing with Pytest and clean NeonDB Postgres deploys.',
      },
    ],
    architectureNodes: [
      {
        id: 'input',
        step: '01',
        label: 'App Router Request',
        stack: 'Next.js 16 · TypeScript',
        detail: 'Server and client components request project, blog, or settings records through fetchWithTimeout.',
        samplePayload: 'GET /api/v1/projects/ar-growth-lab-platform\nTimeout: 1500ms AbortController\nRevalidate: 60s',
      },
      {
        id: 'processing',
        step: '02',
        label: 'Validation & Auth Gate',
        stack: 'FastAPI · Pydantic v2',
        detail: 'FastAPI validates payloads with Pydantic schemas, enforces SlowAPI rate limits, and checks admin cookies.',
        samplePayload: '{\n  "title": "AR Growth Lab",\n  "slug": "ar-growth-lab-platform",\n  "status": "Completed"\n}',
      },
      {
        id: 'storage',
        step: '03',
        label: 'Relational Persistence',
        stack: 'SQLAlchemy 2.0 · NeonDB / SQLite',
        detail: 'SQLAlchemy maps normalized tables across local dev.db in SQLite and pooled PostgreSQL in production.',
        samplePayload: 'SELECT id, slug, title, featured\nFROM projects\nWHERE slug = :slug\nLIMIT 1;',
      },
      {
        id: 'output',
        step: '04',
        label: 'Normalized UI Delivery',
        stack: 'React 19 · Tailwind CSS',
        detail: 'Responses pass through normalizeProjectRecord so missing fields fall back cleanly before rendering.',
        samplePayload: '{\n  "success": true,\n  "fallbackUsed": false,\n  "renderMode": "SSR + Client Proof"\n}',
      },
    ],
  },
  {
    id: '2',
    slug: 'ai-plagiarism-document-analyzer',
    title: 'AI Plagiarism & Document Similarity Checker',
    category: 'Agentic AI & NLP',
    description:
      'Compares PDF, Word, and PowerPoint files for copied or paraphrased text and exports a clean PDF report.',
    problem:
      'Checking essays or reports manually across PDF, Word, and PowerPoint files takes too long, and simple keyword checks miss sentences that were rewritten in different words.',
    solution:
      'I built a Python and Streamlit app that reads all three file types, compares meaning with Transformer models alongside exact word matches, and generates a downloadable PDF report using ReportLab.',
    architecture:
      'File Upload (PDF / DOCX / PPTX) -> Text Cleanup & Splitting -> Transformer Similarity Check -> Match Scoring Matrix -> ReportLab PDF Report',
    technologies: [
      'Python 3.13',
      'Streamlit',
      'PyMuPDF',
      'Transformers',
      'Scikit-Learn',
      'ReportLab',
      'NumPy',
      'NLP Embeddings',
    ],
    tech: [
      'Python 3.13',
      'Streamlit',
      'PyMuPDF',
      'Transformers',
      'Scikit-Learn',
      'ReportLab',
      'NumPy',
      'NLP Embeddings',
    ],
    contributions: [
      'Built a single text extractor using PyMuPDF, python-docx, and python-pptx to clean text from mixed document formats.',
      'Combined exact word-overlap checks with Transformer similarity scores to catch both copy-pasted and reworded text.',
      'Created an automated ReportLab generator that exports a neat PDF summary with highlighted matching passages.',
      'Designed a clean Streamlit interface for batch uploads and side-by-side document comparison.',
    ],
    features: [
      'Reads PDF, DOCX, and PPTX files out of the box',
      'Catches both exact copy-paste and paraphrased sentences',
      'Highlights matching lines with clear similarity percentages',
      'Exports a shareable ReportLab PDF report in one click',
    ],
    outcomes: [
      'Supports PDF, DOCX, and PPTX files',
      'Detects verbatim and paraphrased overlap',
      'Generates instant PDF audit reports',
    ],
    outcome: 'Supports PDF, DOCX, and PPTX files · Detects verbatim and paraphrased overlap · Generates instant PDF audit reports',
    image_url: '/images/projects/ai-agent-system-real.jpg',
    imageUrl: '/images/projects/ai-agent-system-real.jpg',
    github_url: 'https://github.com/abdulrehman',
    githubUrl: 'https://github.com/abdulrehman',
    live_url: 'https://github.com/abdulrehman',
    liveUrl: 'https://github.com/abdulrehman',
    status: 'Completed',
    featured: true,
    year: '2025',
    domainTag: 'Agentic AI & NLP',
    methodology:
      'Python, Streamlit, PyMuPDF, and Transformer similarity pipeline with automated ReportLab PDF reports.',
    engineeringDecisions: [
      {
        title: 'Why PyMuPDF replaced basic PDF text readers',
        choice: 'PyMuPDF paired with python-docx and python-pptx',
        tradeoff: 'Added a compiled binary dependency instead of pure-Python parsing.',
        outcome: 'Clean multi-column extraction across PDF, Word, and PowerPoint uploads.',
      },
      {
        title: 'Why Transformer scores run alongside lexical matching',
        choice: 'Dual scoring with exact n-gram overlap and Transformer embeddings',
        tradeoff: 'Higher memory usage than keyword-only checks when loading model weights.',
        outcome: 'Flags both copy-pasted paragraphs and lightly paraphrased sentences.',
      },
      {
        title: 'Why reports export via ReportLab instead of HTML print',
        choice: 'Programmatic PDF assembly with ReportLab',
        tradeoff: 'Needed explicit coordinate and table layout logic in Python.',
        outcome: 'Produces consistent, shareable similarity reports in one click.',
      },
    ],
    architectureNodes: [
      {
        id: 'input',
        step: '01',
        label: 'Multi-Format Ingestion',
        stack: 'Streamlit · PyMuPDF · python-docx',
        detail: 'Accepts PDF, DOCX, and PPTX uploads, normalizes whitespace, and splits each file into sentence chunks.',
        samplePayload: '{\n  "files": ["draft_v2.pdf", "reference.docx"],\n  "chunks": 142,\n  "minWords": 6\n}',
      },
      {
        id: 'processing',
        step: '02',
        label: 'Dual Similarity Engine',
        stack: 'Transformers · Scikit-Learn · NumPy',
        detail: 'Computes cosine similarity across sentence embeddings alongside exact token overlap to catch rewrites.',
        samplePayload: '{\n  "cosineScore": 0.87,\n  "lexicalOverlap": 0.42,\n  "matchType": "paraphrased"\n}',
      },
      {
        id: 'storage',
        step: '03',
        label: 'Match Matrix Scoring',
        stack: 'Python 3.13 · NumPy',
        detail: 'Aggregates pair-wise sentence matrices into document-level similarity percentages and highlighted passages.',
        samplePayload: '{\n  "overallSimilarity": "34.8%",\n  "flaggedPassages": 11,\n  "highestPair": 0.93\n}',
      },
      {
        id: 'output',
        step: '04',
        label: 'Audit PDF Export',
        stack: 'ReportLab · Streamlit',
        detail: 'Compiles score breakdowns and matched excerpts into a formatted ReportLab PDF ready for download.',
        samplePayload: '{\n  "artifact": "similarity_audit_report.pdf",\n  "pages": 4,\n  "status": "ready"\n}',
      },
    ],
  },
  {
    id: '3',
    slug: 'dijkstra-pathfinding-agent-studio',
    title: 'Pathfinding & Multi-Agent Routing Visualizer',
    category: 'Data Science & Algorithms',
    description:
      'Interactive grid tool showing how Dijkstra, A*, and multi-agent routing choose paths step by step.',
    problem:
      'Reading about graph search algorithms or agent routing on paper makes it hard to see why one path beats another. Watching the search expand step by step makes the logic click right away.',
    solution:
      'I built an interactive grid visualizer where you can draw walls, add terrain weights, and step through Dijkstra, A*, and an OpenJarvis multi-agent routing simulation in real time.',
    architecture:
      'Interactive Grid Editor -> Priority Queue Search (Dijkstra & A*) -> OpenJarvis Task Router -> Step-by-Step Playback & Shortest Path',
    technologies: [
      'Python',
      'TypeScript',
      'React 19',
      'Dijkstra Algorithm',
      'A* Search',
      'OpenJarvis Agents',
      'Tailwind CSS',
      'Graph Heuristics',
    ],
    tech: [
      'Python',
      'TypeScript',
      'React 19',
      'Dijkstra Algorithm',
      'A* Search',
      'OpenJarvis Agents',
      'Tailwind CSS',
      'Graph Heuristics',
    ],
    contributions: [
      'Wrote Dijkstra and A* shortest-path engines with support for custom walls and weighted terrain tiles.',
      'Added an OpenJarvis multi-agent routing simulation showing how tasks split and hand off between steps.',
      'Built live step counters tracking visited cells, open queue size, total path cost, and playback controls.',
      'Added interactive controls for playback speed, random maze generation, and heuristic comparison.',
    ],
    features: [
      'Compare Dijkstra and A* search on the same map',
      'Draw walls and weighted terrain tiles directly on the grid',
      'Simulate multi-agent task routing and handoffs with OpenJarvis',
      'Play, pause, and step through every visited cell and shortest path',
    ],
    outcomes: [
      'Live step-by-step search playback',
      'Accurate A* and Dijkstra shortest paths',
      'Custom walls and weighted grid maps',
    ],
    outcome: 'Live step-by-step search playback · Accurate A* and Dijkstra shortest paths · Custom walls and weighted grid maps',
    image_url: '/images/projects/analytics-dashboard-real.jpg',
    imageUrl: '/images/projects/analytics-dashboard-real.jpg',
    github_url: 'https://github.com/abdulrehman',
    githubUrl: 'https://github.com/abdulrehman',
    live_url: 'https://github.com/abdulrehman',
    liveUrl: 'https://github.com/abdulrehman',
    status: 'Completed',
    featured: true,
    year: '2025',
    domainTag: 'Data Science & Algorithms',
    methodology:
      'Interactive grid visualizer for Dijkstra and A* pathfinding paired with an OpenJarvis multi-agent routing simulation.',
    engineeringDecisions: [
      {
        title: 'Why A* runs side by side with Dijkstra on one grid',
        choice: 'Shared grid state driving both weighted Dijkstra and Manhattan A*',
        tradeoff: 'Requires resetting frontier metadata cleanly between algorithm switches.',
        outcome: 'Makes the impact of admissible heuristics clear on weighted terrain.',
      },
      {
        title: 'Why playback records frames instead of mutating inside timers',
        choice: 'Pre-computed ordered frontier snapshots replayed by React state',
        tradeoff: 'Uses extra memory for large grids instead of stepping live in a loop.',
        outcome: 'Supports pause, scrub, and deterministic step-by-step inspection at any speed.',
      },
      {
        title: 'Why OpenJarvis routing uses explicit task handoffs',
        choice: 'Discrete agent states for planning, path scoring, and execution',
        tradeoff: 'More verbose state transitions than a single combined function.',
        outcome: 'Makes multi-agent task delegation and bottlenecks easy to trace visually.',
      },
    ],
    architectureNodes: [
      {
        id: 'input',
        step: '01',
        label: 'Interactive Grid State',
        stack: 'React 19 · TypeScript',
        detail: 'Captures start and end coordinates, obstacle walls, and weighted terrain tiles drawn directly on the canvas.',
        samplePayload: '{\n  "grid": "24x16",\n  "start": [2, 3],\n  "target": [20, 12],\n  "weightedTiles": 18\n}',
      },
      {
        id: 'processing',
        step: '02',
        label: 'Priority Queue Search',
        stack: 'Dijkstra · A* Heuristic',
        detail: 'Expands lowest-cost nodes using a min-heap priority queue and records every visited cell transition.',
        samplePayload: '{\n  "algorithm": "A*",\n  "openSetSize": 14,\n  "gCost": 22,\n  "fCost": 31\n}',
      },
      {
        id: 'storage',
        step: '03',
        label: 'OpenJarvis Router',
        stack: 'OpenJarvis Agents · State Graph',
        detail: 'Splits routing subtasks across simulated agents and tracks handoff queues and step counts.',
        samplePayload: '{\n  "agent": "route-planner",\n  "handoffTo": "path-verifier",\n  "stepIndex": 48\n}',
      },
      {
        id: 'output',
        step: '04',
        label: 'Step Playback & Path',
        stack: 'Tailwind CSS · Canvas UI',
        detail: 'Renders visited cells, total path cost, and reconstructed shortest-path traces with live speed controls.',
        samplePayload: '{\n  "visitedNodes": 96,\n  "pathLength": 27,\n  "totalWeight": 34\n}',
      },
    ],
  },
  {
    id: '4',
    slug: 'memory-allocation-systems-simulator',
    title: 'OS Memory Allocation & Fragmentation Simulator',
    category: 'Systems & Backend',
    description:
      'C and Python simulator comparing First-Fit, Best-Fit, and Worst-Fit memory allocation and fragmentation.',
    problem:
      'Seeing how an operating system splits memory and ends up with wasted gaps is much easier when you can feed it real workloads and watch memory blocks fill and merge.',
    solution:
      'I built a C and Python simulator that runs First-Fit, Best-Fit, and Worst-Fit allocation side by side, merges neighboring freed blocks automatically, and reports fragmentation stats live.',
    architecture:
      'Process Workload Generator -> Memory Allocator (First-Fit / Best-Fit / Worst-Fit) -> Free-Block Merger -> Live Fragmentation Stats',
    technologies: [
      'C',
      'Python',
      'Operating Systems',
      'Memory Management',
      'First-Fit / Best-Fit / Worst-Fit',
      'Data Structures',
      'Heap Diagnostics',
    ],
    tech: [
      'C',
      'Python',
      'Operating Systems',
      'Memory Management',
      'First-Fit / Best-Fit / Worst-Fit',
      'Data Structures',
      'Heap Diagnostics',
    ],
    contributions: [
      'Wrote contiguous memory allocators in C and Python for First-Fit, Best-Fit, and Worst-Fit strategies.',
      'Implemented free-block coalescing to merge neighboring freed chunks and reduce external fragmentation.',
      'Added live stats tracking wasted space, failed allocations, and overall heap usage.',
      'Built repeatable test workloads to compare how each strategy handles heavy process churn.',
    ],
    features: [
      'Simulates First-Fit, Best-Fit, and Worst-Fit memory allocation',
      'Automatically merges adjacent free blocks when processes finish',
      'Tracks internal and external fragmentation percentages live',
      'Displays a clear memory block map of used and free regions',
    ],
    outcomes: [
      'First-Fit, Best-Fit & Worst-Fit allocators',
      'Live fragmentation tracking',
      'Automatic free-block merging',
    ],
    outcome: 'First-Fit, Best-Fit & Worst-Fit allocators · Live fragmentation tracking · Automatic free-block merging',
    image_url: '/images/projects/ecommerce-store-real.jpg',
    imageUrl: '/images/projects/ecommerce-store-real.jpg',
    github_url: 'https://github.com/abdulrehman',
    githubUrl: 'https://github.com/abdulrehman',
    live_url: 'https://github.com/abdulrehman',
    liveUrl: 'https://github.com/abdulrehman',
    status: 'Active Development',
    featured: true,
    year: '2025',
    domainTag: 'Systems & Backend',
    methodology:
      'C and Python simulator comparing First-Fit, Best-Fit, and Worst-Fit memory allocation with live fragmentation stats.',
    engineeringDecisions: [
      {
        title: 'Why C handles core allocators alongside Python diagnostics',
        choice: 'C allocator routines paired with Python workload scripts',
        tradeoff: 'Maintains two language layers instead of pure Python simulation.',
        outcome: 'Mirrors real OS block-splitting mechanics while keeping charts flexible.',
      },
      {
        title: 'Why adjacent free blocks coalesce immediately on release',
        choice: 'Eager neighbor coalescing on every deallocation event',
        tradeoff: 'Adds boundary checks whenever a process exits instead of batching cleanup.',
        outcome: 'Prevents artificial external fragmentation skew across long workloads.',
      },
      {
        title: 'Why First-Fit, Best-Fit, and Worst-Fit share one trace',
        choice: 'Deterministic replay of identical allocation requests across all three policies',
        tradeoff: 'Locks random workload seeds per run so comparisons stay repeatable.',
        outcome: 'Shows exact failure rates and wasted bytes per strategy on the same workload.',
      },
    ],
    architectureNodes: [
      {
        id: 'input',
        step: '01',
        label: 'Process Workload Feed',
        stack: 'C · Python',
        detail: 'Generates deterministic sequences of process sizes, arrival ticks, and deallocation lifetimes.',
        samplePayload: '{\n  "pid": "P-14",\n  "requestedKb": 128,\n  "durationTicks": 6,\n  "heapSizeKb": 1024\n}',
      },
      {
        id: 'processing',
        step: '02',
        label: 'Contiguous Allocator',
        stack: 'First-Fit · Best-Fit · Worst-Fit',
        detail: 'Scans free-list segments using the active policy and splits matching blocks when leftover space remains.',
        samplePayload: '{\n  "strategy": "Best-Fit",\n  "selectedOffset": 384,\n  "splitRemainderKb": 32\n}',
      },
      {
        id: 'storage',
        step: '03',
        label: 'Free-Block Coalescing',
        stack: 'Doubly Linked Free List',
        detail: 'On process exit, checks neighboring segments and merges contiguous free regions into one larger block.',
        samplePayload: '{\n  "freedOffset": 256,\n  "mergedNeighbors": 2,\n  "newFreeBlockKb": 224\n}',
      },
      {
        id: 'output',
        step: '04',
        label: 'Fragmentation Telemetry',
        stack: 'Heap Diagnostics',
        detail: 'Reports external fragmentation ratio, failed allocations, and a contiguous map of active and free blocks.',
        samplePayload: '{\n  "usedKb": 704,\n  "externalFragPct": 11.4,\n  "failedRequests": 0\n}',
      },
    ],
  },
];

export function getDefaultEngineeringDecisions(
  project: Partial<ProjectItem>
): EngineeringDecision[] {
  const stackSummary = (project.technologies || project.tech || [])
    .slice(0, 3)
    .join(', ');
  const stackLabel = stackSummary || 'TypeScript, Python, SQL';
  const categoryLabel = project.category || 'Full-Stack Engineering';

  return [
    {
      title: `Why ${stackLabel} fits ${categoryLabel}`,
      choice: `Typed interfaces paired with ${stackLabel}`,
      tradeoff: 'Requires stricter schema boundaries up front before shipping features.',
      outcome: 'Catches contract mismatches early and keeps runtime behavior predictable.',
    },
    {
      title: 'Why validation runs at the service boundary',
      choice: 'Explicit input parsing with typed defaults and fallback states',
      tradeoff: 'Adds normalization code between storage records and UI components.',
      outcome: 'Prevents partial records or cold API responses from breaking page renders.',
    },
    {
      title: 'Why automated verification covers core paths',
      choice: 'End-to-end smoke checks alongside modular service functions',
      tradeoff: 'Takes extra setup time compared to manual browser testing alone.',
      outcome: 'Allows faster refactors with confidence that critical flows still hold.',
    },
  ];
}

export function getDefaultArchitectureNodes(
  project: Partial<ProjectItem>
): ArchitectureNode[] {
  const techList = project.technologies?.length
    ? project.technologies
    : project.tech || [];
  const rawStages =
    typeof project.architecture === 'string' &&
    project.architecture.includes('->')
      ? project.architecture
          .split('->')
          .map((stage) => stage.trim())
          .filter(Boolean)
      : [];

  const labels = [
    rawStages[0] || 'Client Input',
    rawStages[1] || 'Core Processing',
    rawStages[2] || 'State & Storage',
    rawStages[3] || 'Output Delivery',
  ];

  const stacks = [
    techList.slice(0, 2).join(' · ') || 'Next.js · TypeScript',
    techList.slice(2, 4).join(' · ') || 'FastAPI · Python',
    techList.slice(4, 6).join(' · ') || 'SQLAlchemy · SQL',
    techList.slice(0, 2).join(' · ') || 'Responsive UI',
  ];

  const slug = project.slug || 'case-study';
  const title = project.title || 'Project Record';

  return [
    {
      id: 'input',
      step: '01',
      label: labels[0],
      stack: stacks[0],
      detail: `Accepts structured user requests and parameters for ${title}.`,
      samplePayload: `{\n  "project": "${slug}",\n  "stage": "input",\n  "validated": true\n}`,
    },
    {
      id: 'processing',
      step: '02',
      label: labels[1],
      stack: stacks[1],
      detail:
        project.solution ||
        project.description ||
        'Runs core business rules, parsing, and schema checks.',
      samplePayload: `{\n  "stage": "processing",\n  "category": "${project.category || 'Engineering'}",\n  "ok": true\n}`,
    },
    {
      id: 'storage',
      step: '03',
      label: labels[2],
      stack: stacks[2],
      detail: 'Persists normalized state and serves cached reads with clean fallbacks.',
      samplePayload: `{\n  "record": "${slug}",\n  "persisted": true,\n  "consistency": "verified"\n}`,
    },
    {
      id: 'output',
      step: '04',
      label: labels[3],
      stack: stacks[3],
      detail: 'Returns clean structured data to the interface with minimal payload overhead.',
      samplePayload: `{\n  "status": "${project.status || 'Completed'}",\n  "delivered": true\n}`,
    },
  ];
}

export function normalizeProjectRecord(raw: any, index = 0): ProjectItem {
  if (!raw || typeof raw !== 'object') {
    return fallbackProjects[index % fallbackProjects.length];
  }

  const bySlug = fallbackProjects.find(
    (fp) =>
      fp.slug === raw.slug ||
      (raw.slug === 'argrowth-lab-website' && fp.slug === 'ar-growth-lab-platform') ||
      (raw.slug === 'ai-agent-automation' && fp.slug === 'ai-plagiarism-document-analyzer') ||
      (raw.slug === 'analytics-dashboard' && fp.slug === 'dijkstra-pathfinding-agent-studio') ||
      (raw.slug === 'ecommerce-store' && fp.slug === 'memory-allocation-systems-simulator')
  );

  const base = bySlug || fallbackProjects[index % fallbackProjects.length];
  const technologies: string[] =
    Array.isArray(raw.technologies) && raw.technologies.length > 0
      ? raw.technologies
      : Array.isArray(raw.tech) && raw.tech.length > 0
        ? raw.tech
        : base.technologies;
  const outcomes: string[] =
    Array.isArray(raw.outcomes) && raw.outcomes.length > 0
      ? raw.outcomes
      : typeof raw.outcome === 'string' && raw.outcome.trim()
        ? raw.outcome.split('·').map((s: string) => s.trim()).filter(Boolean)
        : base.outcomes;
  const img = resolveProjectImage({
    ...base,
    ...raw,
    image_url: raw.image_url ?? raw.imageUrl ?? base.image_url,
    imageUrl: raw.imageUrl ?? raw.image_url ?? base.imageUrl,
  });

  const normalizedRecord: ProjectItem = {
    id: String(raw.id || base.id),
    slug: raw.slug || base.slug,
    title: raw.title || base.title,
    category: raw.category || base.category,
    description: raw.description || base.description,
    problem: raw.problem || base.problem,
    solution: raw.solution || raw.longDesc || raw.long_desc || base.solution,
    architecture: raw.architecture || base.architecture,
    technologies,
    tech: technologies,
    contributions: Array.isArray(raw.contributions) ? raw.contributions : base.contributions,
    features: Array.isArray(raw.features) ? raw.features : base.features,
    outcomes,
    outcome: outcomes.join(' · '),
    image_url: img,
    imageUrl: img,
    github_url: raw.github_url ?? raw.githubUrl ?? base.github_url,
    githubUrl: raw.githubUrl ?? raw.github_url ?? base.githubUrl,
    live_url: raw.live_url ?? raw.liveUrl ?? base.live_url,
    liveUrl: raw.liveUrl ?? raw.live_url ?? base.liveUrl,
    status: raw.status === 'Active Development' ? 'Active Development' : 'Completed',
    featured: raw.featured ?? base.featured,
    year: raw.year || base.year,
    domainTag: raw.domainTag || raw.category || base.domainTag,
    methodology: raw.methodology || raw.solution || base.methodology,
  };

  normalizedRecord.engineeringDecisions =
    Array.isArray(raw.engineeringDecisions) && raw.engineeringDecisions.length > 0
      ? raw.engineeringDecisions
      : bySlug?.engineeringDecisions ?? getDefaultEngineeringDecisions(normalizedRecord);

  normalizedRecord.architectureNodes =
    Array.isArray(raw.architectureNodes) && raw.architectureNodes.length > 0
      ? raw.architectureNodes
      : bySlug?.architectureNodes ?? getDefaultArchitectureNodes(normalizedRecord);

  return normalizedRecord;
}

export const fallbackSkills: SkillItem[] = [
  { rank: 1, name: 'Python (3.13)', category: 'Programming Languages', slug: 'python', description: 'FastAPI backends, data cleaning scripts, and practical AI workflows.' },
  { rank: 2, name: 'TypeScript & Next.js 16', category: 'Frontend Engineering', slug: 'nextjs-typescript', description: 'App Router pages, fast server rendering, clean types, and interactive React 19 UIs.' },
  { rank: 3, name: 'FastAPI & Pydantic v2', category: 'Backend & APIs', slug: 'fastapi', description: 'Fast Python REST APIs, secure cookie login, and clean request validation.' },
  { rank: 4, name: 'PostgreSQL & SQLAlchemy 2.0', category: 'Databases & Storage', slug: 'postgresql-sqlalchemy', description: 'Database schema design, NeonDB Postgres, SQLite, and Alembic migrations.' },
  { rank: 5, name: 'Pandas, NumPy & EDA', category: 'Data Science & Analytics', slug: 'data-science', description: 'Data cleaning, exploratory analysis, and automated PDF reports with ReportLab.' },
  { rank: 6, name: 'Scikit-Learn & ML', category: 'Machine Learning', slug: 'machine-learning', description: 'Predictive models, feature prep, text similarity, and accuracy checks.' },
  { rank: 7, name: 'Agentic AI & RAG', category: 'AI Frameworks & Agents', slug: 'agentic-ai', description: 'Document search with RAG, custom AI workflows, and tool-using agents.' },
  { rank: 8, name: 'Docker, Linux & Pytest', category: 'Developer Tools & Infrastructure', slug: 'devops-tools', description: 'Docker setups, Ubuntu Linux servers, Playwright UI tests, and Pytest checks.' },
];

export const fallbackExperience: ExperienceItem[] = [
  {
    id: '01',
    period: '2024 — Present',
    company: 'AR Growth Lab',
    role: 'Founder & Lead Developer',
    type: 'Founding Practice · Karachi, PK',
    badge: 'Active · Founder',
    slug: 'ar-growth-lab',
    description:
      'Started AR Growth Lab in Karachi to build fast websites, data dashboards, and practical AI automation for clients from planning to launch.',
    bullets: [
      'Built Next.js 16 and FastAPI web apps with admin dashboards and fast page loads',
      'Created multi-format document analysis tools using Python, PyMuPDF, and Transformer models',
      'Built interactive data dashboards and reporting scripts for day-to-day business decisions',
      'Handled full project delivery including Pytest and Playwright tests and cloud deployment',
    ],
    tech: ['Next.js 16', 'TypeScript', 'FastAPI', 'Python 3.13', 'SQLAlchemy 2.0', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: '02',
    period: '2023 — Present',
    company: 'Iqra University',
    role: 'BS in Computer Science (BSCS) Undergraduate',
    type: 'Undergraduate Degree · Karachi, PK',
    badge: 'BSCS · In Progress',
    slug: 'bscs-iqra-university',
    description:
      'Studying Computer Science (BSCS) at Iqra University in Karachi and turning coursework in algorithms, operating systems, and databases into real software projects.',
    bullets: [
      'Built an OS Memory Allocation simulator in C and Python comparing First-Fit, Best-Fit, and Worst-Fit',
      'Created an interactive Dijkstra and A* pathfinding tool with live step playback and agent routing',
      'Applied relational database design, data structures, and software engineering principles directly to web builds',
    ],
    tech: ['C', 'Python', 'Data Structures & Algorithms', 'Operating Systems', 'SQL', 'Software Engineering'],
  },
  {
    id: '03',
    period: '2024 — Present',
    company: 'Applied AI & Automation',
    role: 'AI Workflows & RAG Builder',
    type: 'Applied AI · Karachi, PK',
    badge: 'AI & RAG',
    slug: 'agentic-ai-engineering',
    description:
      'Building practical AI workflows, document search (RAG) tools, tool-calling agents, and reliable FastAPI services.',
    bullets: [
      'Built multi-step AI workflows with structured validation and reliable tool calling',
      'Created document search pipelines combining semantic similarity with exact keyword checks',
      'Connected containerized Python backends to fast React 19 and Next.js 16 web interfaces',
    ],
    tech: ['Agentic AI', 'RAG Pipelines', 'FastAPI', 'Pydantic v2', 'Python', 'Vector Indexing', 'Docker'],
  },
  {
    id: '04',
    period: '2023 — 2024',
    company: 'NED Academy (PITP) & Data Science Certifications',
    role: 'Certified in Python, Data Science & Next.js',
    type: 'Professional Certifications · Karachi, PK',
    badge: 'Certified · Completed',
    slug: 'ned-academy-pitp-certifications',
    description:
      'Completed hands-on technical certifications in Python, Data Science & Machine Learning, and Next.js web development.',
    bullets: [
      'Completed NED Academy PITP certifications in Python programming and modern web development',
      'Built end-to-end data cleaning, exploratory analysis, and Scikit-Learn prediction scripts',
      'Created automated PDF reporting and chart generation workflows using Pandas, NumPy, and ReportLab',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Next.js', 'SQL', 'ReportLab'],
  },
];

export const fallbackServices: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'AI Agents & Document Search',
    slug: 'autonomous-ai-agents',
    tag: 'Applied AI',
    match: 'Core Pillar',
    description: 'Custom AI workflows, document search tools, and helpful automations with clear checks before results go out.',
    features: ['Multi-step AI workflows', 'Document search (RAG)', 'Reliable tool-calling integrations', 'Ongoing accuracy checks'],
  },
  {
    id: 'srv-2',
    title: 'Full-Stack Web Apps',
    slug: 'full-stack-web-apps',
    tag: 'Web Development',
    match: 'Core Pillar',
    description: 'Fast websites and web apps built with Next.js 16, FastAPI backends, Postgres databases, and secure login.',
    features: ['Next.js 16 App Router setup', 'Fast loading and responsive layout', 'PostgreSQL & Neon database setup', 'Clean deployment on Vercel or Linux'],
  },
  {
    id: 'srv-3',
    title: 'Data Science & Dashboards',
    slug: 'data-dashboards',
    tag: 'Data & Analytics',
    match: 'Core Pillar',
    description: 'Turning messy spreadsheets and databases into clean datasets, working ML models, and clear dashboards.',
    features: ['Data cleaning in Python & Pandas', 'Practical machine learning models', 'Interactive charts & automated reports', 'Fast SQL queries and reporting'],
  },
  {
    id: 'srv-4',
    title: 'Technical Consulting & Freelance',
    slug: 'freelance-and-consulting',
    tag: 'Direct Collaboration',
    match: 'Core Pillar',
    description: 'Direct collaboration on web builds, code reviews, backend cleanup, and getting projects over the finish line.',
    features: ['Full-stack web & Python development', 'Replies within 24 hours', 'Clean, well-documented code', 'Milestone-based delivery'],
  },
];

export const fallbackBlogPosts: BlogPostItem[] = [
  {
    id: 'cmt9x4s0x0004x5frefuszuzb',
    title: 'Why Every Business in Pakistan Needs a Professional Website in 2025',
    slug: 'why-every-business-pakistan-needs-website-2025',
    excerpt: 'Still running your business on WhatsApp? Here is exactly what you are losing every single day without a professional website — with real numbers, real examples, and a clear action plan.',
    content: '<p>Still running your business on WhatsApp? Here is exactly what you are losing every single day without a professional website — with real numbers, real examples, and a clear action plan.</p>',
    tags: ['Web Development', 'Business', 'Pakistan', 'Digital Marketing', 'SEO'],
    published: true,
    publishedAt: '2026-09-12 19:14:00.111337',
    views: 893,
    readTime: 9,
  },
  {
    id: 'cmt9x4s4p0005x5frem6ps0x9',
    title: 'Agentic AI in 2025 — What It Is, How It Works, and Why It Will Transform Every Business',
    slug: 'agentic-ai-2025-complete-guide',
    excerpt: 'AI that just chats is old. Agentic AI takes actions, makes multi-step decisions, and completes real business tasks with minimal human input. This is the most important technology shift happening right now.',
    content: '<p>AI that just chats is old. Agentic AI takes actions, makes multi-step decisions, and completes real business tasks with minimal human input. This is the most important technology shift happening right now.</p>',
    tags: ['Agentic AI', 'Artificial Intelligence', 'Business', 'Automation', 'Technology'],
    published: true,
    publishedAt: '2026-09-12 19:14:00.112273',
    views: 1249,
    readTime: 13,
  },
  {
    id: 'cmt9x4s660006x5frhru8ujaj',
    title: 'The Complete Python and Data Science Roadmap for Beginners in 2025',
    slug: 'python-data-science-complete-roadmap-2025',
    excerpt: 'Forget overwhelming 50-step roadmaps. This is the focused, practical, sequenced path from zero Python to job-ready data scientist — with specific resources, realistic timelines, and the projects that actually matter.',
    content: '<p>Forget overwhelming 50-step roadmaps. This is the focused, practical, sequenced path from zero Python to job-ready data scientist — with specific resources, realistic timelines, and the projects that actually matter.</p>',
    tags: ['Data Science', 'Python', 'Machine Learning', 'SQL', 'Tutorial', 'Career'],
    published: true,
    publishedAt: '2026-09-12 19:14:00.112273',
    views: 2342,
    readTime: 18,
  },
  {
    id: 'cmt9x4s710007x5frebfbm5va',
    title: 'Next.js vs React in 2025 — A Practical Decision Guide for Developers and Businesses',
    slug: 'nextjs-vs-react-practical-guide-2025',
    excerpt: 'React is a library. Next.js is a framework. They are not alternatives — they solve different problems at different scales. Here is the definitive guide to choosing correctly for your specific project.',
    content: '<p>React is a library. Next.js is a framework. They are not alternatives — they solve different problems at different scales. Here is the definitive guide to choosing correctly for your specific project.</p>',
    tags: ['Web Development', 'Next.js', 'React', 'JavaScript', 'Frontend', 'Tutorial'],
    published: true,
    publishedAt: '2026-09-12 19:14:00.113349',
    views: 1878,
    readTime: 14,
  },
  {
    id: 'cmt9x4s8g0008x5fr5ovwf35k',
    title: 'Building a Real AI Agent with Python and LangChain — Complete Technical Tutorial',
    slug: 'build-ai-agent-python-langchain-tutorial',
    excerpt: 'A complete, hands-on technical tutorial for building a production-ready AI agent that researches companies, finds contacts, and drafts personalized outreach. Real code, real deployment, real results.',
    content: '<p>A complete, hands-on technical tutorial for building a production-ready AI agent that researches companies, finds contacts, and drafts personalized outreach. Real code, real deployment, real results.</p>',
    tags: ['Agentic AI', 'Python', 'LangChain', 'Tutorial', 'API', 'OpenAI'],
    published: true,
    publishedAt: '2026-09-12 19:14:00.113349',
    views: 1545,
    readTime: 16,
  },
  {
    id: 'cmt9x4s8u0009x5fr43eohioy',
    title: 'From Idea to Live Website in 7 Days — The Exact Process We Use at AR Growth Lab',
    slug: 'idea-to-live-website-7-days-argrowth-process',
    excerpt: 'Most web development projects take months and deliver frustration. Ours take 7 days and deliver results. Here is the complete, honest breakdown of exactly how we do it — every step, every tool, every decision.',
    content: '<p>Most web development projects take months and deliver frustration. Ours take 7 days and deliver results. Here is the complete, honest breakdown of exactly how we do it — every step, every tool, every decision.</p>',
    tags: ['Web Development', 'Business', 'Process', 'AR Growth Lab', 'Next.js', 'Pakistan'],
    published: true,
    publishedAt: '2026-09-12 19:14:00.114272',
    views: 744,
    readTime: 11,
  },
];

export function projectToBrowseItem(p: ProjectItem): BrowseItem {
  return {
    id: p.id,
    type: 'project',
    title: p.title,
    slug: p.slug,
    description: p.description,
    category: p.category || 'Full Stack & AI',
    year: p.year || '2025',
    match: p.status,
    tech: p.technologies || p.tech || [],
    liveUrl: p.live_url || p.liveUrl,
    githubUrl: p.github_url || p.githubUrl,
    imageUrl: resolveProjectImage(p),
    featured: p.featured,
  };
}

export function skillToBrowseItem(s: SkillItem): BrowseItem {
  return {
    id: `skill-${s.rank}`,
    type: 'skill',
    title: s.name,
    slug: s.slug,
    description: s.description || `${s.name} applied in ${s.category}.`,
    category: s.category,
    match: 'Production Verified',
    tech: [s.category],
    rank: s.rank,
  };
}

export function experienceToBrowseItem(e: ExperienceItem): BrowseItem {
  return {
    id: `exp-${e.id}`,
    type: 'experience',
    title: `${e.company} — ${e.role}`,
    slug: e.slug,
    description: e.description,
    category: e.type,
    badge: e.badge,
    year: e.period,
    bullets: e.bullets,
    tech: e.tech,
  };
}

export function serviceToBrowseItem(s: ServiceItem): BrowseItem {
  return {
    id: s.id,
    type: 'service',
    title: s.title,
    slug: s.slug,
    description: s.description,
    category: s.tag,
    match: s.match,
    bullets: s.features,
    tech: s.features.slice(0, 3),
  };
}

export interface SiteMetricItem {
  label: string;
  value: string;
  sub?: string;
  numericValue?: number;
  suffix?: string;
}

export interface SiteSkillCategory {
  label: string;
  tag: string;
  description: string;
  skills: string[];
}

export interface SiteSettingsData {
  id?: string;
  name: string;
  role: string;
  headline: string;
  tagline: string;
  subtitle: string;
  availabilityText: string;
  available: boolean;
  degree: string;
  company: string;
  avatarUrl: string;
  resumeUrl: string;
  bioParagraphs: string[];
  metrics: SiteMetricItem[];
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  websiteUrl: string;
  skills: SiteSkillCategory[];
  experience: ExperienceItem[];
  updatedAt?: string | null;
}

export const defaultSiteSettings: SiteSettingsData = {
  id: 'singleton',
  name: 'Abdul Rehman Tahir',
  role: 'AI Systems, Data Science & Full-Stack Engineer',
  headline: "Hi, I'm Abdul Rehman",
  tagline: 'Building fast web apps, data tools, and practical AI systems.',
  subtitle:
    'Computer Science student at Iqra University in Karachi and founder of AR Growth Lab. Building Next.js apps, data tools, and practical AI workflows.',
  availabilityText: 'Available for Web & AI Projects',
  available: true,
  degree: 'BSCS — Iqra University',
  company: 'AR Growth Lab',
  avatarUrl: '/images/profile.jpg',
  resumeUrl: '/cv.pdf',
  bioParagraphs: [
    'I am Abdul Rehman Tahir, a Computer Science student at Iqra University in Karachi and the founder of AR Growth Lab. I build websites, data tools, and practical AI automations.',
    'I focus on shipping clean, working software — fast Next.js frontends, reliable FastAPI backends, document analysis scripts, and automated tests before launch.',
  ],
  metrics: [
    { label: 'Iqra University', value: 'BSCS', sub: 'Computer Science · Karachi', numericValue: 4, suffix: ' Yrs' },
    { label: 'Core Domains', value: '8', sub: 'AI · Data · Web · Systems', numericValue: 8, suffix: '' },
    { label: 'Direct SLA', value: '< 24h', sub: 'Founder Response', numericValue: 24, suffix: 'h' },
    { label: 'API Verification', value: '5/5', sub: 'Pytest Suite Passing', numericValue: 5, suffix: '/5' },
  ],
  email: 'officialargrowthlab@gmail.com',
  phone: '+92 349 8295647',
  whatsapp: 'https://wa.me/923498295647',
  location: 'Karachi, Pakistan',
  githubUrl: 'https://github.com/abdulrehman',
  linkedinUrl: 'https://linkedin.com/in/abdulrehman',
  twitterUrl: 'https://twitter.com/abdulrehman_dev',
  instagramUrl: 'https://instagram.com/argrowthlab',
  websiteUrl: 'https://argrowthlab.com',
  skills: [
    {
      label: 'Programming Languages',
      tag: 'Core Foundations',
      description: 'Systems, backend, analytical, and frontend languages used across full-stack platforms and OS simulators.',
      skills: ['Python (3.13)', 'TypeScript', 'JavaScript (ES2026)', 'C', 'SQL', 'HTML5 / CSS3'],
    },
    {
      label: 'Frontend Engineering',
      tag: 'Next.js 16 & Motion',
      description: 'Server-rendered App Router architectures, 3D WebGL scenes, and scroll-synchronized timelines.',
      skills: ['Next.js 16 (App Router & Turbopack)', 'React 19', 'Tailwind CSS', 'GSAP (ScrollTrigger)', 'Framer Motion', 'Three.js / React Three Fiber'],
    },
    {
      label: 'Backend & APIs',
      tag: 'Python & FastAPI',
      description: 'Clean REST APIs, request validation, and secure login sessions.',
      skills: ['FastAPI', 'RESTful Architecture', 'Pydantic v2', 'Uvicorn Async ASGI', 'JWT / OAuth2 Authentication', 'Streamlit'],
    },
    {
      label: 'Databases & Storage',
      tag: 'Persistence & ORM',
      description: 'Relational database modeling, async ORM queries, schema migrations, and semantic vector indexing.',
      skills: ['PostgreSQL (NeonDB)', 'SQLite', 'SQLAlchemy 2.0 ORM', 'Alembic Migrations', 'Vector Indexing'],
    },
  ],
  experience: fallbackExperience,
};

export function blogToBrowseItem(b: BlogPostItem): BrowseItem {
  return {
    id: b.id,
    type: 'blog',
    title: b.title,
    slug: b.slug,
    description: b.excerpt,
    category: b.tags?.[0] || 'Article',
    tags: b.tags || [],
    tech: b.tags || [],
    duration: `${b.readTime || 9} min`,
    readTime: b.readTime || 9,
    publishedAt: b.publishedAt,
    imageUrl: b.coverImage,
  };
}
