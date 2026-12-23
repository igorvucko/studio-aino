import { Link } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState } from "react";
import { InquiryForm } from "@/components/site/InquiryForm";
import { registerStorySeek } from "@/lib/story-scroll";
import { services } from "@/lib/studio";

export function Experience() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add("is-live");
    setLive(true);

    let dead = false;
    let dispose = () => {};
    let unregister = () => {};

    void (async () => {
      const { mountDigitalScene } = await import("./digital-scene");
      if (dead) return;
      const handle = await mountDigitalScene(root, canvas);
      if (dead) {
        handle.dispose();
        return;
      }
      dispose = handle.dispose;
      unregister = registerStorySeek(handle.seek);
    })();

    return () => {
      dead = true;
      unregister();
      dispose();
    };
  }, []);

  return (
    <div id="story">
      <section
        ref={rootRef}
        className={live ? "scene-pin is-live" : "scene-pin"}
        aria-label="A website being rebuilt"
      >
        <canvas ref={canvasRef} />
        <div className="scene-copy">
          <p className="beat" data-beat="intro" id="impression">
            <span className="text-xs tracking-widest text-accent uppercase">Studio Aino</span>
            <strong>An ordinary website, in real space.</strong>
          </p>
          <p className="beat" data-beat="turn" id="disconnect">
            <strong>Scroll turns it. Stop, and it holds.</strong>
          </p>
          <p className="beat" data-beat="apart" id="design">
            <strong>Then the page comes apart.</strong>
          </p>
          <p className="beat" data-beat="rebuild" id="screens">
            <strong>And comes back as a place.</strong>
          </p>
          <p className="beat" data-beat="finale" id="perform">
            <span className="text-xs tracking-widest text-accent uppercase">Studio Aino</span>
            <strong>Your business deserves more than a website.</strong>
          </p>
        </div>
        <div className="scene-fallback">
          <p className="text-xs tracking-widest text-accent uppercase">Studio Aino</p>
          <h1 className="mt-4 max-w-3xl text-5xl md:text-7xl">Your business deserves more than a website.</h1>
          <p className="mt-4 max-w-xl text-muted">
            Design, build, and the care that keeps a site fast. The motion version of this page is a single
            scroll-controlled 3D scene.
          </p>
          <img src="/media/table.jpg" alt="" className="mt-8 h-72 w-full max-w-3xl object-cover" />
        </div>
        <span id="transform" className="sr-only" />
        <span id="build" className="sr-only" />
      </section>

      <section id="close" className="bg-bg px-5 py-28 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-widest text-accent uppercase">Your next chapter</p>
            <h2 className="mt-4 text-5xl md:text-7xl">Let's build something worth remembering.</h2>
            <ul className="mt-10 grid gap-5">
              {services.map((service) => (
                <li key={service.name} className="border-t border-line pt-4">
                  <p className="text-xl">{service.name}</p>
                  <p className="text-sm text-muted">{service.detail}</p>
                </li>
              ))}
            </ul>
            <Link to="/work" className="mt-8 inline-block border border-line px-5 py-3 text-sm">
              Explore our work
            </Link>
          </div>
          <div className="border border-line bg-raised p-6 md:p-8">
            <p className="mb-6 font-display text-3xl">Start your project</p>
            <InquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
