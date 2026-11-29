import SiPython from "@icons-pack/react-simple-icons/icons/SiPython";
import SiOpenjdk from "@icons-pack/react-simple-icons/icons/SiOpenjdk";
import SiTypescript from "@icons-pack/react-simple-icons/icons/SiTypescript";
import SiJavascript from "@icons-pack/react-simple-icons/icons/SiJavascript";
import SiFastapi from "@icons-pack/react-simple-icons/icons/SiFastapi";
import SiDjango from "@icons-pack/react-simple-icons/icons/SiDjango";
import SiSpringboot from "@icons-pack/react-simple-icons/icons/SiSpringboot";
import SiSpring from "@icons-pack/react-simple-icons/icons/SiSpring";
import SiReact from "@icons-pack/react-simple-icons/icons/SiReact";
import SiNextdotjs from "@icons-pack/react-simple-icons/icons/SiNextdotjs";
import SiTailwindcss from "@icons-pack/react-simple-icons/icons/SiTailwindcss";
import SiHtml5 from "@icons-pack/react-simple-icons/icons/SiHtml5";
import SiCss from "@icons-pack/react-simple-icons/icons/SiCss";
import SiDocker from "@icons-pack/react-simple-icons/icons/SiDocker";
import SiKubernetes from "@icons-pack/react-simple-icons/icons/SiKubernetes";
import SiLinux from "@icons-pack/react-simple-icons/icons/SiLinux";
import SiGit from "@icons-pack/react-simple-icons/icons/SiGit";
import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import SiGithubactions from "@icons-pack/react-simple-icons/icons/SiGithubactions";
import SiMysql from "@icons-pack/react-simple-icons/icons/SiMysql";
import SiPostgresql from "@icons-pack/react-simple-icons/icons/SiPostgresql";
import SiNodedotjs from "@icons-pack/react-simple-icons/icons/SiNodedotjs";
import SiMongodb from "@icons-pack/react-simple-icons/icons/SiMongodb";
import SiClaudecode from "@icons-pack/react-simple-icons/icons/SiClaudecode";
import { Brain, Cloud, Code2, Database, MessageSquare, Search, Terminal } from "lucide-react";

const logos: Record<string, React.ElementType> = {
  "Python": SiPython,
  "Java": SiOpenjdk,
  "TypeScript": SiTypescript,
  "JavaScript": SiJavascript,
  "FastAPI": SiFastapi,
  "Django": SiDjango,
  "Spring Boot": SiSpringboot,
  "Spring AI": SiSpring,
  "React": SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "HTML5": SiHtml5,
  "CSS3": SiCss,
  "Docker": SiDocker,
  "Kubernetes": SiKubernetes,
  "Linux": SiLinux,
  "Git": SiGit,
  "GitHub": SiGithub,
  "CI/CD": SiGithubactions,
  "MySQL": SiMysql,
  "PostgreSQL": SiPostgresql,
  "Node.js": SiNodedotjs,
  "MongoDB": SiMongodb,
  "Claude Code": SiClaudecode,
  "SQL": Database,
  "DRF": SiDjango,
  "React.js": SiReact,
  "Django REST Framework": SiDjango,
  "Core Java": SiOpenjdk,
  "AWS": Cloud,
  "LLMs": Brain,
  "Large Language Models": Brain,
  "RAG": Search,
  "RAG Fundamentals": Search,
  "Prompt Engineering": MessageSquare,
  "Codex": Terminal,
  "Generative AI": Brain,
  "AI Integrations": Brain,
  "CI/CD Fundamentals": SiGithubactions,
};

export function SkillLogo({ name, showFallback = false }: { name: string; showFallback?: boolean }) {
  const Icon = logos[name] ?? (showFallback ? Code2 : undefined);

  return Icon ? <Icon aria-hidden="true" className="size-3.5 shrink-0 text-[var(--color-accent)]" /> : null;
}
