import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Chrome } from "@/components/site/Chrome";
import { projects } from "@/lib/studio";

export const Route = createFileRoute("/work/$slug")({
  component: CaseStudy,
});

function CaseStudy() {
  const { slug } = Route.useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw notFound();

  return (
    <>
      <Chrome />
      <main className="px-5 pt-28 pb-24 md:px-8">
        <article className="mx-auto max-w-3xl">
          <p className="text-xs tracking-widest text-accent uppercase">{project.category}</p>
          <h1 className="mt-4 text-5xl md:text-7xl">{project.title}</h1>
          <p className="mt-8 text-xl text-ivory">{project.summary}</p>
          <p className="mt-6 text-muted">{project.role}</p>
          {project.slug === "evidencija-szb" ? (
            <p className="mt-6 text-muted">
              There is no public demo. The case is described without internal screens, credentials, or private data.
            </p>
          ) : null}
          {project.href ? (
            <a href={project.href} className="mt-10 inline-block bg-accent px-5 py-3 text-sm text-bg" rel="noreferrer">
              {project.linkLabel}
            </a>
          ) : null}
          <p className="mt-16">
            <Link to="/work" className="text-sm text-muted hover:text-fg">
              All work
            </Link>
          </p>
        </article>
      </main>
    </>
  );
}
