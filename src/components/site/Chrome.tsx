import { Link } from "@tanstack/react-router";
import { seekStory } from "@/lib/story-scroll";
import { chapters } from "@/lib/studio";

export function Chrome({ chapter = false }: { chapter?: boolean }) {
  return (
    <>
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ivory focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to story
      </a>
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between px-5 md:px-8">
        <Link to="/" className="font-display text-2xl tracking-tight text-fg">
          Studio Aino
        </Link>
        <nav className="flex items-center gap-5 text-sm text-fg">
          <Link to="/work" className="text-muted hover:text-fg">
            Work
          </Link>
          <a href="/#close" className="bg-accent px-4 py-2 text-bg">
            <span className="md:hidden">Start</span>
            <span className="hidden md:inline">Start your project</span>
          </a>
        </nav>
      </header>
      {chapter ? (
        <nav
          aria-label="Chapters"
          className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 md:flex"
        >
          {chapters.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              data-chapter={item.id}
              onClick={(event) => {
                if (item.id === "close") return;
                if (seekStory(item.id)) event.preventDefault();
              }}
              className="group flex items-center justify-end gap-3 text-muted data-[current=true]:text-fg"
            >
              <span className="hidden text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 group-focus:opacity-100">
                {item.label}
              </span>
              <span className="text-xs tabular-nums">{item.index}</span>
            </a>
          ))}
        </nav>
      ) : null}
    </>
  );
}
