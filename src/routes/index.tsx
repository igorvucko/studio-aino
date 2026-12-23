import { createFileRoute } from "@tanstack/react-router";
import { Experience } from "@/components/experience/Experience";
import { Chrome } from "@/components/site/Chrome";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <Chrome chapter />
      <main>
        <Experience />
      </main>
      <footer className="border-t border-line px-5 py-8 text-sm text-muted md:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p>Studio Aino</p>
          <p>Design and development, under one roof.</p>
        </div>
      </footer>
    </>
  );
}
