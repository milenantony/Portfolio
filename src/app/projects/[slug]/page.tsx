import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github } from "lucide-react";
import { projects } from "@/lib/data";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return { title: project.name, description: project.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="section-shell pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-4xl">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-medium hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to projects
        </Link>

        <header className="mt-8">
          <p className="inline-flex rounded-full bg-[var(--color-bg-soft)] px-3 py-1 text-xs font-medium">
            {project.status}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-2 text-lg font-medium">{project.title}</p>
          <p className="mt-3 text-[var(--color-muted)]">{project.description}</p>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-semibold hover:border-[var(--color-accent)]"
            >
              <Github className="size-4" aria-hidden="true" /> Source code
            </a>
          )}
        </header>

        {project.cover && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl sm:aspect-[21/9]">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(min-width: 960px) 896px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)]">
          <section className="glass rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-semibold">Features</h2>
            <DetailList items={project.features} />
          </section>
          <section className="glass rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-semibold">Tech stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <li key={technology} className="rounded-md bg-[var(--color-bg-soft)] px-2.5 py-1 text-sm">
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {project.study && (
          <section className="glass mt-4 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-semibold">Case study</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{project.study.problem}</p>
            <h3 className="mt-5 font-semibold">Architecture</h3>
            <DetailList items={project.study.architecture} />
            <h3 className="mt-5 font-semibold">Future work</h3>
            <DetailList items={project.study.future} />
          </section>
        )}
      </div>
    </article>
  );
}

function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-muted)]">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
