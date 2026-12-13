// ---------------------------------------------------------------------------
// All editable portfolio content lives in this file.
// Replace the placeholder values below with your own details — nothing else
// in the codebase needs to change for basic customization.
// ---------------------------------------------------------------------------

export const personalInfo = {
  fullName: "Milen Antony",
  initials: "MA",
  tagline:
    "Fresher software engineer building reliable backend systems, cloud-native apps, and AI-powered products.",
  aboutBio: [
    "I'm Milen Antony, a data science intern who builds with Python. I enjoy making information easier to find, organize, and use.",
    "I built PaperX to bring academic search and AI-assisted summaries together. AgriConnect gave me experience with a different kind of problem: helping farmers maintain produce listings and giving visitors a way to find what’s available.",
    "I'm looking for opportunities in applied AI and Python backend development, where I can keep building practical software and deepen my engineering skills.",
  ],
  location: "Kerala, India",
  email: "",
  phone: "+91 7356757903",
  roles: [
    "Python Developer",
    "Backend Developer",
    "React Developer",
    "AI/ML Engineer",
    "Cloud Enthusiast",
  ],
  resumeUrl: "/milen_antony_resume.pdf",
  avatarUrl: "/milen.webp",
  socials: {
    github: "https://github.com/milenantony",
    linkedin: "https://www.linkedin.com/in/milen-antony",
    portfolioRepo: "https://github.com/milenantony/portfolio",
  },
};

export const aboutHighlights = [
  {
    title: "Backend-first mindset",
    description:
      "Comfortable designing REST APIs with Django, DRF, FastAPI, and Spring Boot, with an eye for clean data models.",
  },
  {
    title: "Cloud-native curiosity",
    description:
      "Deploying and containerizing apps with Docker, Kubernetes, and AWS — learning the ops side, not just the code.",
  },
  {
    title: "AI & Generative AI",
    description:
      "Building with LLM APIs, prompt engineering, and RAG fundamentals to ship genuinely useful AI features.",
  },
  {
    title: "Always shipping, always learning",
    description:
      "I default to building small, real projects over tutorials — and write down what I learn along the way.",
  },
];

export type SkillCategory = {
  id: string;
  label: string;
  description: string;
  skills: string[];
  image?: string;
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    image: "/skills/programming.webp",
    label: "Programming",
    description: "Core languages I write and think in.",
    skills: ["Python", "Core Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "backend",
    image: "/skills/backend.webp",
    label: "Backend",
    description: "Frameworks for building APIs and services.",
    skills: ["FastAPI", "Django", "Django REST Framework", "Spring Boot", "Spring AI", "Node.js"],
  },
  {
    id: "frontend",
    image: "/skills/frontend.webp",
    label: "Frontend",
    description: "Building fast, accessible interfaces.",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "ai-ml",
    image: "/skills/ai-ml.webp",
    label: "AI / ML",
    description: "Applied AI and generative tooling.",
    skills: [
      "Generative AI",
      "Prompt Engineering",
      "Large Language Models",
      "AI Integrations",
      "RAG Fundamentals",
      "Codex",
    ],
  },
  {
    id: "cloud-devops",
    image: "/skills/cloud-devops.webp",
    label: "Cloud & DevOps",
    description: "Shipping and running software in production.",
    skills: ["AWS", "Docker", "Kubernetes", "Linux", "Git", "GitHub", "CI/CD Fundamentals"],
  },
  {
    id: "databases",
    image: "/skills/databases.webp",
    label: "Databases",
    description: "Modeling and querying relational data.",
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    id: "soft-skills",
    image: "/skills/soft-skills.webp",
    label: "Soft Skills",
    description: "How I work with people and ambiguity.",
    skills: [
      "Problem Solving",
      "Communication",
      "Team Collaboration",
      "Adaptability",
      "Time Management",
      "Quick Learning",
    ],
  },
];

// Flat list used by the tech cloud visualization
export const techCloud = [
  "Python",
  "Java",
  "TypeScript",
  "JavaScript",
  "SQL",
  "FastAPI",
  "Django",
  "DRF",
  "Spring Boot",
  "Spring AI",
  "React",
  "Next.js",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
  "AWS",
  "Docker",
  "Kubernetes",
  "Linux",
  "Git",
  "GitHub",
  "CI/CD",
  "MySQL",
  "PostgreSQL",
  "LLMs",
  "RAG",
  "Prompt Engineering",
  "Node.js",
  "MongoDB",
  "Codex",
];

export type Project = {
  slug: string;
  name: string;
  title: string;
  status: "In Development" | "Completed" | "Proposed";
  description: string;
  features: string[];
  stack: string[];
  githubUrl?: string;
  cover?: { src: string; alt: string };
  study?: {
    problem: string;
    architecture: string[];
    future: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "repopulse",
    cover: { src: "/projects/repopulse-cover.webp", alt: "Graphite dashboard tiles with a violet line chart" },
    name: "RepoPulse",
    title: "GitHub Repository Intelligence",
    status: "Completed",
    description: "Assess a public GitHub repository before adopting it or contributing, with a health score and recommendations linked to GitHub evidence.",
    features: [
      "Repository health scoring and contribution checklists",
      "Recommendations linked to public GitHub activity",
      "Guest analysis and saved runs for signed-in users",
      "Background analysis with progress updates"
    ],
    stack: ["Next.js", "Django", "PostgreSQL", "Redis", "Celery", "GitHub MCP", "CrewAI", "Gemini API"],
    study: {
      problem: "Evaluating an unfamiliar repository means piecing together evidence from several parts of GitHub. RepoPulse brings that evidence into a single report for prospective users and contributors.",
      architecture: [
        "Next.js provides the interface, and Django handles analysis requests and access to saved reports.",
        "Celery and Redis run signed-in analyses in the background. PostgreSQL stores evidence and reports.",
        "GitHub MCP supplies public repository evidence for rule-based scoring. CrewAI and Gemini can add findings and recommendations."
      ],
      future: [
        "Add scheduled monitoring to track changes in repository health over time.",
        "Explore repository Q&A with answers grounded in retrieved project content."
      ]
    },
    githubUrl: "https://github.com/milenantony/RepoPulse"
  },
  {
    slug: "paperx",
    cover: { src: "/projects/paperx-cover.webp", alt: "Blue magnifying glass on a stack of academic papers" },
    name: "PaperX",
    title: "AI Research Automation System",
    status: "Completed",
    description: "Find, organize, and summarize academic papers with AI assistance.",
    features: [
      "Academic paper discovery through arXiv and Semantic Scholar",
      "Gemini-powered research assistance",
      "AI-assisted search query refinement",
      "Research job management",
      "Paper storage and retrieval",
      "Research summary generation",
      "React frontend",
      "FastAPI backend",
      "PostgreSQL persistence",
      "Automated testing"
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Gemini API",
      "SQLAlchemy",
      "Pytest"
    ],
    study: {
      problem: "Finding papers across academic indexes and organizing them for review takes time. PaperX brings discovery, storage, and research summaries into one workflow.",
      architecture: [
        "React provides the research interface.",
        "FastAPI handles research requests and integrates with arXiv, Semantic Scholar, and Gemini.",
        "SQLAlchemy connects the backend to PostgreSQL for persistence."
      ],
      future: [
        "Explore retrieval-augmented generation and vector embeddings.",
        "Evaluate research-gap analysis and more advanced agent orchestration."
      ]
    },
    githubUrl: "https://github.com/milenantony/ai-research-automation"
  },
  {
    slug: "agriconnect",
    cover: { src: "/projects/agriconnect-cover.webp", alt: "Wooden crate of tomatoes and leafy greens" },
    name: "AgriConnect",
    title: "Farm Produce Marketplace",
    status: "Completed",
    description: "A marketplace for farmers to manage produce listings and shoppers to discover them.",
    features: [
      "Produce search and category filtering",
      "Farmer profiles and product management",
      "Administrator inventory overview",
      "Low-stock notifications and broadcast requests"
    ],
    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Socket.IO"
    ],
    study: {
      problem: "Local farmers need a place to publish and update produce listings, while shoppers need a straightforward way to find what is available.",
      architecture: [
        "React and Bootstrap provide the marketplace and the farmer and administrator dashboards.",
        "Express.js and Node.js handle accounts, listings, and inventory requests.",
        "MongoDB stores application data, and Socket.IO supports real-time notifications."
      ],
      future: [
        "Consider adding automated checks for listing, search, and notification flows."
      ]
    },
    githubUrl: "https://github.com/milenantony/agriconnect-mern-app."
  },
  {
    slug: "ragx",
    cover: { src: "/projects/ragx-cover.webp", alt: "Translucent purple magnifying glass resting on a stack of documents" },
    name: "RagX",
    title: "Document Intelligence and Search",
    status: "Proposed",
    description: "A planned document workspace for searching PDFs and asking questions with citations that open the original source page.",
    features: [
      "PDF uploads and OCR for scanned pages",
      "Keyword and semantic search across uploaded documents",
      "Document Q&A with page-level citations",
      "Saved conversations and workspace access controls"
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "pgvector", "Tesseract", "Gemini API", "Ollama"]
  },
  {
    slug: "skillpath",
    cover: { src: "/projects/skillpath-cover.webp", alt: "Folded paper map with blue route markers" },
    name: "SkillPath AI",
    title: "Personalized Career Roadmap Platform",
    status: "Proposed",
    description: "A planned AI tool for personalized learning roadmaps and interview preparation.",
    features: [
      "Personalized AI learning roadmaps",
      "Skill-gap analysis",
      "Curated learning resources",
      "Interview preparation",
      "Learning progress tracking",
      "RAG-based resource recommendations"
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "LLMs",
      "RAG"
    ]
  },
  {
    slug: "techpulse",
    cover: { src: "/projects/readx-cover.webp", alt: "Folded newspapers under a translucent blue panel" },
    name: "ReadX",
    title: "Intelligent Technology News Platform",
    status: "In Development",
    description: "A technology news reader for developers and computer science students, with source-backed briefs and optional AI article summaries.",
    features: [
      "Technology news and source-backed company briefs",
      "Article search and filters by topic, technology, or publisher",
      "Discovery of popular GitHub projects and engineering blogs",
      "Personalized feeds and article bookmarks",
      "Trends in technology news coverage",
      "Gemini summaries for eligible articles when configured"
    ],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Vite",
      "Gemini API"
    ],
    githubUrl: "https://github.com/milenantony/ReadX"
  }
];

export const timeline = [
  {
    year: "2026",
    period: "August 2026 – Present",
    title: "Data Science Intern",
    organization: "SMEC Technologies",
    type: "Experience",
    description: "Developing practical experience in Python, data preprocessing, exploratory data analysis, and machine learning through technical training and project-based learning."
  },
  {
    year: "2024–2026",
    period: "2024–2026",
    title: "Master of Computer Applications",
    organization: "Kristu Jyoti College of Management and Technology",
    type: "Education",
    description: "Mahatma Gandhi University"
  }
];

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  category: string;
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    id: "microsoft-ai-ml",
    name: "Foundation of AI and Machine Learning",
    issuer: "Microsoft",
    date: "Nov 2025",
    category: "AI / ML",
  },
  {
    id: "oracle-oci-data-science",
    name: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    issuer: "Oracle",
    date: "Nov 2025",
    category: "Data Science",
  },
  {
    id: "oracle-vector-search",
    name: "Oracle AI Vector Search Certified Professional",
    issuer: "Oracle",
    date: "Oct 2025",
    category: "Vector Search",
  },
  {
    id: "oracle-oci-ai-foundations",
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "Oct 2025",
    category: "AI / ML",
  },
  // {
  //   id: "oracle-oci-foundations",
  //   name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
  //   issuer: "Oracle",
  //   date: "Oct 2025",
  //   category: "Cloud",
  // },
  {
    id: "oracle-oci-genai",
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    date: "Oct 2025",
    category: "Generative AI",
  },
  // {
  //   id: "oracle-data-platform",
  //   name: "Oracle Data Platform 2025 Certified Foundations Associate",
  //   issuer: "Oracle",
  //   date: "Oct 2025",
  //   category: "Data Platforms",
  // },
  {
    id: "nptel-dbms",
    name: "Database Management Systems",
    issuer: "NPTEL",
    date: "Sep 2025",
    category: "Databases",
  },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const footerQuote = {
  text: "Code is the closest thing we have to a superpower — use it to build things that matter.",
  author: "Anonymous developer wisdom",
};
