import { createFileRoute, Link } from "@tanstack/react-router";
import { Chrome } from "@/components/site/Chrome";
import { projects } from "@/lib/studio";

export const Route = createFileRoute("/work")({
  component: Work,
});

function Work() {
  return (
    <>
      <Chrome />
      <main className="px-5 pt-28 pb-24 md:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs tracking-widest text-accent uppercase">Selected work</p>
          <h1 className="mt-4 max-w-3xl text-5xl md:text-7xl">Proof, not promises.</h1>
          <p className="mt-6 max-w-xl text-muted">
            Two real projects. No invented results, no borrowed awards.
          </p>
          <div className="mt-16 grid gap-16">
            {projects.map((project) => (
              <article key={project.slug} className="border-t border-line pt-8">
                <p className="text-sm text-accent">{project.category}</p>
                <h2 className="mt-3 text-4xl md:text-6xl">
                  <Link to="/work/$slug" params={{ slug: project.slug }} className="hover:text-accent">
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-4 max-w-xl text-muted">{project.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
