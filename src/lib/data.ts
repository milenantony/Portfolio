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
  shortBio:
    "I'm a motivated, fresh-out-of-college software engineer who enjoys turning ambiguous problems into clean, well-tested systems — from REST APIs to retrieval-augmented AI features.",
  location: "Kerala, India",
  email: "milenantony16@example.com",
  phone: "+91 7356757903",
  roles: [
    "Python Developer",
    "Backend Developer",
    "React Developer",
    "AI/ML Engineer",
    "Cloud Enthusiast",
  ],
  resumeUrl: "/resume-placeholder.pdf",
  avatarUrl: "/milen.jpg",
  socials: {
    github: "https://github.com/milenantony",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
    portfolioRepo: "https://github.com/yourusername/portfolio",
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
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    description: "Core languages I write and think in.",
    skills: ["Python", "Core Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Frameworks for building APIs and services.",
    skills: ["FastAPI", "Django", "Django REST Framework", "Spring Boot", "Spring AI"],
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Building fast, accessible interfaces.",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    description: "Applied AI and generative tooling.",
    skills: [
      "Generative AI",
      "Prompt Engineering",
      "Large Language Models",
      "AI Integrations",
      "RAG Fundamentals",
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    description: "Shipping and running software in production.",
    skills: ["AWS", "Docker", "Kubernetes", "Linux", "Git", "GitHub", "CI/CD Fundamentals"],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Modeling and querying relational data.",
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    id: "soft-skills",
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
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  category: "Backend" | "Frontend" | "Cloud" | "AI/ML" | "Full Stack";
};

export const projects: Project[] = [
  {
    slug: "ai-chat-application",
    title: "AI Chat Application",
    description:
      "A real-time chat app with an LLM-powered assistant, built on a FastAPI backend and a React front end.",
    image: "/projects/ai-chat.svg",
    tech: ["FastAPI", "React", "WebSockets", "OpenAI API", "PostgreSQL"],
    features: [
      "Streaming AI responses over WebSockets",
      "Conversation history with PostgreSQL persistence",
      "Token-aware prompt construction",
    ],
    githubUrl: "https://github.com/yourusername/ai-chat-application",
    liveUrl: "https://ai-chat-demo.example.com",
    category: "AI/ML",
  },
  {
    slug: "django-task-management-api",
    title: "Django REST Task Management API",
    description:
      "A multi-tenant task management API with role-based permissions, built with Django REST Framework.",
    image: "/projects/task-api.svg",
    tech: ["Django", "DRF", "PostgreSQL", "JWT", "Docker"],
    features: [
      "Role-based access control for teams and projects",
      "Filterable, paginated REST endpoints",
      "Dockerized for one-command local setup",
    ],
    githubUrl: "https://github.com/yourusername/django-task-api",
    liveUrl: "https://task-api-demo.example.com",
    category: "Backend",
  },
  {
    slug: "aws-cloud-deployment",
    title: "AWS Cloud Deployment Project",
    description:
      "Infrastructure-as-code deployment of a containerized web app across EC2, RDS, and S3 on AWS.",
    image: "/projects/aws-deploy.svg",
    tech: ["AWS", "EC2", "RDS", "S3", "Terraform"],
    features: [
      "Reproducible infra defined with Terraform",
      "Zero-downtime rolling deployments",
      "CloudWatch-based monitoring and alerts",
    ],
    githubUrl: "https://github.com/yourusername/aws-cloud-deployment",
    liveUrl: "https://aws-demo.example.com",
    category: "Cloud",
  },
  {
    slug: "dockerized-fullstack-app",
    title: "Dockerized Full Stack Application",
    description:
      "A full stack e-commerce demo with a Next.js front end and a Django API, fully containerized with Docker Compose.",
    image: "/projects/docker-fullstack.svg",
    tech: ["Next.js", "Django", "Docker Compose", "PostgreSQL", "Nginx"],
    features: [
      "Single-command local dev environment",
      "Nginx reverse proxy in front of API and web services",
      "Shared environment config across services",
    ],
    githubUrl: "https://github.com/yourusername/dockerized-fullstack-app",
    liveUrl: "https://fullstack-demo.example.com",
    category: "Full Stack",
  },
  {
    slug: "kubernetes-microservices-demo",
    title: "Kubernetes Microservices Demo",
    description:
      "A small set of cooperating microservices deployed on Kubernetes, demonstrating service discovery and scaling.",
    image: "/projects/k8s-microservices.svg",
    tech: ["Kubernetes", "Docker", "FastAPI", "Helm", "Redis"],
    features: [
      "Helm charts for repeatable deployments",
      "Horizontal pod autoscaling under load",
      "Redis-backed inter-service messaging",
    ],
    githubUrl: "https://github.com/yourusername/k8s-microservices-demo",
    liveUrl: "https://k8s-demo.example.com",
    category: "Cloud",
  },
  {
    slug: "react-nextjs-dashboard",
    title: "React + Next.js Dashboard",
    description:
      "An analytics dashboard with live charts, dark mode, and server-rendered data fetching via the Next.js App Router.",
    image: "/projects/dashboard.svg",
    tech: ["Next.js", "React", "TypeScript", "Recharts", "Tailwind CSS"],
    features: [
      "Server components for fast first paint",
      "Composable, reusable chart components",
      "Fully responsive, keyboard-accessible UI",
    ],
    githubUrl: "https://github.com/yourusername/nextjs-dashboard",
    liveUrl: "https://dashboard-demo.example.com",
    category: "Frontend",
  },
  {
    slug: "spring-boot-rest-api",
    title: "Spring Boot REST API",
    description:
      "A production-style REST API for inventory management, with layered architecture and integration tests.",
    image: "/projects/spring-api.svg",
    tech: ["Spring Boot", "Java", "MySQL", "JUnit", "Maven"],
    features: [
      "Layered controller / service / repository design",
      "Integration tests with an in-memory database",
      "OpenAPI documentation auto-generated from code",
    ],
    githubUrl: "https://github.com/yourusername/spring-boot-rest-api",
    liveUrl: "https://spring-api-demo.example.com",
    category: "Backend",
  },
  {
    slug: "ai-document-assistant",
    title: "AI Document Assistant",
    description:
      "An LLM-powered assistant that answers questions over your own documents using retrieval-augmented generation.",
    image: "/projects/ai-document-assistant.svg",
    tech: ["Python", "LangChain", "Vector DB", "FastAPI", "React"],
    features: [
      "RAG pipeline over uploaded PDFs and docs",
      "Source-cited answers with page references",
      "Pluggable LLM provider configuration",
    ],
    githubUrl: "https://github.com/yourusername/ai-document-assistant",
    liveUrl: "https://doc-assistant-demo.example.com",
    category: "AI/ML",
  },
];

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  category: string;
  credentialUrl: string;
};

export const certifications: Certification[] = [
  {
    id: "aws-cp",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2025",
    category: "AWS",
    credentialUrl: "https://www.credly.com/badges/your-credential-id",
  },
  {
    id: "docker-essentials",
    name: "Docker Essentials: A Developer Introduction",
    issuer: "IBM / Coursera",
    date: "2025",
    category: "Docker",
    credentialUrl: "https://www.coursera.org/verify/your-credential-id",
  },
  {
    id: "k8s-fundamentals",
    name: "Kubernetes for Developers",
    issuer: "Linux Foundation",
    date: "2025",
    category: "Kubernetes",
    credentialUrl: "https://training.linuxfoundation.org/certification/verify/",
  },
  {
    id: "python-pro",
    name: "Python Professional Certificate",
    issuer: "Python Institute",
    date: "2024",
    category: "Python",
    credentialUrl: "https://www.credential.net/your-credential-id",
  },
  {
    id: "react-dev",
    name: "Meta React Developer Professional Certificate",
    issuer: "Meta / Coursera",
    date: "2024",
    category: "React",
    credentialUrl: "https://www.coursera.org/verify/professional-cert/your-id",
  },
  {
    id: "genai-fundamentals",
    name: "Generative AI Fundamentals",
    issuer: "DeepLearning.AI",
    date: "2025",
    category: "AI/ML",
    credentialUrl: "https://www.deeplearning.ai/certificate/your-id",
  },
  {
    id: "linux-essentials",
    name: "Linux Essentials",
    issuer: "Linux Professional Institute",
    date: "2024",
    category: "Linux",
    credentialUrl: "https://lpi.org/verify/your-credential-id",
  },
  {
    id: "sql-databases",
    name: "SQL for Data Science",
    issuer: "UC Davis / Coursera",
    date: "2024",
    category: "Databases",
    credentialUrl: "https://www.coursera.org/verify/your-credential-id",
  },
];

export const currentlyLearning = [
  {
    title: "Advanced AWS",
    description: "Going deeper on networking, IAM, and cost-optimized architectures.",
  },
  {
    title: "Kubernetes",
    description: "Operators, custom resources, and production cluster patterns.",
  },
  {
    title: "Spring AI",
    description: "Wiring LLM-powered features into the Spring ecosystem.",
  },
  {
    title: "Generative AI",
    description: "Evaluation, fine-tuning basics, and responsible deployment.",
  },
  {
    title: "AI Agents",
    description: "Tool-using agents and multi-step task orchestration.",
  },
  {
    title: "LLM Applications",
    description: "Designing reliable products on top of foundation models.",
  },
  {
    title: "Vector Databases",
    description: "Embeddings, indexing strategies, and retrieval quality.",
  },
  {
    title: "RAG Systems",
    description: "Chunking, re-ranking, and grounding answers in real sources.",
  },
];

export const githubStats = {
  username: "milenantony",
  profileUrl: "https://github.com/milenantony",
  highlights: [
    { label: "Public Repositories", value: 28 },
    { label: "Contributions (last year)", value: 540 },
    { label: "Stars Earned", value: 76 },
    { label: "Longest Streak (days)", value: 34 },
  ],
};

export type BlogPost = {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "Designing REST APIs that don't fall apart at scale",
    excerpt:
      "Notes on pagination, versioning, and error contracts I wish I'd known before my first production API.",
    date: "Coming soon",
    readTime: "6 min read",
    tag: "Backend",
  },
  {
    title: "What RAG actually solves (and what it doesn't)",
    excerpt:
      "A practical look at retrieval-augmented generation, grounded in a real document-assistant build.",
    date: "Coming soon",
    readTime: "8 min read",
    tag: "AI/ML",
  },
  {
    title: "From Docker Compose to Kubernetes: a fresher's path",
    excerpt: "The mental model shift that finally made Kubernetes click for me.",
    date: "Coming soon",
    readTime: "5 min read",
    tag: "Cloud",
  },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Currently Learning", href: "#learning" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const footerQuote = {
  text: "Code is the closest thing we have to a superpower — use it to build things that matter.",
  author: "Anonymous developer wisdom",
};
