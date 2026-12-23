import { Link } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState } from "react";
import { InquiryForm } from "@/components/site/InquiryForm";
import { registerStorySeek } from "@/lib/story-scroll";
import { services } from "@/lib/studio";

const marks: Record<string, string> = {
  impression: "intro",
  disconnect: "apart",
  transform: "rebuild",
  design: "inside",
  screens: "devices",
  build: "architecture",
  perform: "finale",
};

export function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [motionOn, setMotionOn] = useState(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.querySelector(".world")?.classList.add("is-motion");
    setMotionOn(true);

    let dead = false;
    let revert: (() => void) | undefined;
    let unregister = () => {};

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const wide = window.matchMedia("(min-width: 768px)").matches;
        const d = wide ? 1 : 0.46;
        const w0 = wide ? 860 : Math.min(340, window.innerWidth - 28);
        const h0 = wide ? 500 : 420;

        gsap.set(".browser", { width: w0, height: h0, transformOrigin: "50% 50%" });
        gsap.set(".beat", { autoAlpha: 0 });
        gsap.set(".b-intro", { autoAlpha: 1 });
        if (!wide) gsap.set(".rig", { y: -28 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".world",
            start: "top top",
            end: wide ? "+=640%" : "+=430%",
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: () => markChapter(tl),
          },
        });

        const titleHome = wide ? "2.5rem" : "1.55rem";
        const titlePhone = wide ? "1.2rem" : "1rem";

        tl.addLabel("intro", 0);
        tl.fromTo(
          ".browser",
          { rotateY: -38, rotateX: 16, z: wide ? -320 : -140, scale: 0.78 },
          { rotateY: 18, rotateX: 4, z: wide ? -40 : -10, scale: 1, duration: 1.15 },
          0,
        );
        tl.fromTo(".rig", { x: wide ? 70 : 0, y: wide ? -36 : -20 }, { x: wide ? 40 : 0, y: wide ? -36 : -20, duration: 1.15 }, 0);
        tl.set(".browser", { overflow: "visible" }, 0);

        tl.addLabel("approach", 1.15);
        tl.to(".browser", { rotateY: 0, rotateX: 0, z: wide ? 90 : 30, scale: 1.08, duration: 0.9 }, "approach");

        tl.addLabel("through", 2.05);
        tl.to(".rig", { x: 0, duration: 0.45 }, "through");
        tl.to(
          ".browser",
          { scale: wide ? 2.25 : 1.48, z: wide ? 280 : 90, rotateY: -8, duration: 1.05 },
          "through",
        );
        tl.to(".chrome-bar", { y: -36, autoAlpha: 0.15, duration: 0.7 }, "through");

        tl.addLabel("reveal", 3.1);
        tl.to(".browser", { scale: 1, z: 0, rotateY: 0, duration: 0.7 }, "reveal");
        tl.to(".chrome-bar", { y: 0, autoAlpha: 1, duration: 0.45 }, "reveal");

        tl.addLabel("apart", 3.8);
        tl.to(".g-nav", { x: -190 * d, y: -120 * d, z: 180, rotateY: -32, duration: 1.25 }, "apart");
        tl.to(".g-title", { x: 150 * d, y: -60 * d, z: 240, rotateX: 24, duration: 1.25 }, "apart");
        tl.to(".g-copy", { x: -80 * d, y: 50 * d, z: 100, rotateZ: -8, duration: 1.25 }, "apart");
        tl.to(".c1", { x: -160 * d, y: 150 * d, z: 140, rotateZ: 14, duration: 1.25 }, "apart");
        tl.to(".c2", { y: 200 * d, z: 200, rotateX: 32, duration: 1.25 }, "apart");
        tl.to(".c3", { x: 170 * d, y: 120 * d, z: 160, rotateY: 24, duration: 1.25 }, "apart");
        tl.to(".url-a", { autoAlpha: 0, y: -16, duration: 0.5 }, "apart+=0.4");

        tl.addLabel("rebuild", 5.15);
        tl.to(".g-piece", { autoAlpha: 0, duration: 0.45 }, "rebuild");
        tl.to(".browser", { backgroundColor: "#141210", duration: 1.15 }, "rebuild");
        tl.fromTo(
          ".p-photo",
          { x: -170 * d, y: 30 * d, z: 220, rotateY: -26, autoAlpha: 0 },
          { x: 0, y: 0, z: 0, rotateY: 0, autoAlpha: 1, duration: 1.35 },
          "rebuild",
        );
        tl.fromTo(
          ".p-kicker",
          { x: 80 * d, y: -90 * d, z: 160, autoAlpha: 0 },
          { x: 0, y: 0, z: 0, autoAlpha: 1, duration: 1.15 },
          "rebuild+=0.1",
        );
        tl.fromTo(
          ".p-title",
          { x: 140 * d, y: -20 * d, z: 200, rotateX: -16, autoAlpha: 0 },
          { x: 0, y: 0, z: 0, rotateX: 0, autoAlpha: 1, duration: 1.25 },
          "rebuild+=0.15",
        );
        tl.fromTo(
          ".p-copy",
          { x: 40 * d, y: 80 * d, z: 80, autoAlpha: 0 },
          { x: 0, y: 0, z: 0, autoAlpha: 1, duration: 1.1 },
          "rebuild+=0.2",
        );
        tl.fromTo(
          ".p-cta",
          { x: -60 * d, y: 110 * d, z: 140, autoAlpha: 0 },
          { x: 0, y: 0, z: 0, autoAlpha: 1, duration: 1.1 },
          "rebuild+=0.25",
        );
        tl.to(".url-b", { autoAlpha: 1, duration: 0.4 }, "rebuild+=0.45");

        tl.addLabel("inside", 6.6);
        tl.to(".browser", { scale: wide ? 1.7 : 1.28, z: wide ? 150 : 50, duration: 1 }, "inside");
        tl.to(".p-photo", { scale: 1.2, duration: 1 }, "inside");
        tl.to(".p-title", { z: 50, duration: 1 }, "inside");

        tl.addLabel("pullback", 7.65);
        tl.to(".browser", { scale: 1, z: 0, duration: 0.55 }, "pullback");
        tl.to(".p-photo", { scale: 1, duration: 0.55 }, "pullback");
        tl.to(".p-title", { z: 0, duration: 0.55 }, "pullback");

        tl.addLabel("devices", 8.25);
        tl.set(".browser", { overflow: "hidden" }, "devices");
        tl.to(
          ".browser",
          { width: wide ? 500 : 250, height: wide ? 620 : 460, borderRadius: 20, rotateY: -16, duration: 0.75 },
          "devices",
        );
        tl.to(".p-photo", { width: "100%", height: "42%", duration: 0.75 }, "devices");
        tl.to(".p-kicker, .p-title, .p-copy, .p-cta", { left: "7%", duration: 0.75 }, "devices");
        tl.to(".p-kicker", { top: "48%", duration: 0.75 }, "devices");
        tl.to(".p-title", { top: "56%", width: "86%", fontSize: titlePhone, duration: 0.75 }, "devices");
        tl.to(".p-copy", { top: "74%", width: "86%", duration: 0.75 }, "devices");
        tl.to(".p-cta", { top: "86%", duration: 0.75 }, "devices");

        tl.to(
          ".browser",
          { width: wide ? 280 : 196, height: wide ? 540 : 390, borderRadius: 32, rotateY: 0, duration: 0.75 },
          "devices+=0.75",
        );

        tl.addLabel("architecture", 9.85);
        tl.set(".browser", { overflow: "visible" }, "architecture");
        tl.to(".browser", { width: wide ? 760 : 310, height: h0, borderRadius: 12, rotateY: 0, duration: 0.55 }, "architecture");
        tl.to(".p-photo", { width: "46%", height: "100%", z: 80, y: -8, duration: 0.8 }, "architecture");
        tl.to(".p-kicker, .p-title, .p-copy, .p-cta", { left: "52%", duration: 0.7 }, "architecture");
        tl.to(".p-kicker", { top: "16%", z: 36, duration: 0.8 }, "architecture");
        tl.to(".p-title", { top: "26%", width: "42%", z: 48, fontSize: titleHome, duration: 0.8 }, "architecture");
        tl.to(".p-copy", { top: "50%", width: "40%", z: 12, duration: 0.8 }, "architecture");
        tl.to(".p-cta", { top: "72%", z: -36, duration: 0.8 }, "architecture");
        tl.to(".arch-lines, .arch-notes", { autoAlpha: 1, duration: 0.35 }, "architecture+=0.2");

        tl.addLabel("finale", 11.05);
        tl.set(".browser", { overflow: "hidden" }, "finale");
        tl.to(".arch-lines, .arch-notes", { autoAlpha: 0, duration: 0.25 }, "finale");
        tl.to(".p-photo, .p-kicker, .p-title, .p-copy, .p-cta", { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, duration: 0.4 }, "finale");
        tl.to(".browser", { width: w0, height: h0, borderRadius: 12, rotateY: 0, rotateX: 0, duration: 0.4 }, "finale");
        tl.to(".browser", { scale: wide ? 0.62 : 0.78, z: wide ? -210 : -80, rotateY: -14, rotateX: 8, duration: 0.9 }, "finale+=0.35");
        tl.to(".rig", { x: wide ? 200 : 0, y: 0, duration: 0.9 }, "finale+=0.35");
        tl.fromTo(".finale-mark", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, "finale+=0.5");

        show(tl, ".b-gap", 3.7, 1.3);
        show(tl, ".b-rebuild", 5.15, 1.3);
        show(tl, ".b-inside", 6.6, 1.15);
        show(tl, ".b-devices", 8.4, 1.2);
        show(tl, ".b-arch", 9.95, 0.95);
        tl.to(".b-intro", { autoAlpha: 0, duration: 0.3 }, 1.85);

        const seek = (id: string) => {
          const label = marks[id];
          const st = tl.scrollTrigger;
          if (!label || !st) return;
          const time = tl.labels[label] ?? 0;
          const progress = time / tl.duration();
          const y = st.start + (st.end - st.start) * progress;
          window.scrollTo({ top: y, behavior: "auto" });
        };
        unregister = registerStorySeek(seek);

        const hash = window.location.hash.replace("#", "");
        if (hash && marks[hash]) {
          requestAnimationFrame(() => seek(hash));
        }
      }, root);

      revert = () => ctx.revert();
      if (dead) {
        ctx.revert();
        unregister();
      } else {
        ScrollTrigger.refresh();
      }
    })();

    return () => {
      dead = true;
      unregister();
      revert?.();
    };
  }, []);

  return (
    <div ref={rootRef} id="story">
      <section className={motionOn ? "world is-motion" : "world"} aria-label="Studio Aino story">
        <div className="cam">
          <div className="rig">
            <div className="browser">
              <div className="chrome-bar">
                <span className="dots" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="url url-a">northline-services.example</span>
                <span className="url url-b">harbour-and-rye.example</span>
              </div>
              <div className="sheet">
                <p className="piece g-piece g-nav">Home · About · Services · Contact</p>
                <h3 className="piece g-piece g-title">Welcome to our company</h3>
                <p className="piece g-piece g-copy">
                  We offer a wide range of solutions for all your needs. A generic page — not a client.
                </p>
                <div className="piece g-piece g-card c1">Services</div>
                <div className="piece g-piece g-card c2">About us</div>
                <div className="piece g-piece g-card c3">Get a quote</div>
                <img className="piece p-piece p-photo" src="/media/table.jpg" alt="" />
                <p className="piece p-piece p-kicker">Conceptual</p>
                <h3 className="piece p-piece p-title">Harbour & Rye</h3>
                <p className="piece p-piece p-copy">Supper, late light, a table worth staying for.</p>
                <span className="piece p-piece p-cta">Reserve</span>
              </div>
            </div>
          </div>
        </div>

        <svg className="arch-lines" viewBox="0 0 100 100" aria-hidden="true">
          <line x1="8" y1="22" x2="92" y2="18" />
          <line x1="12" y1="48" x2="88" y2="42" />
          <line x1="18" y1="74" x2="84" y2="68" />
        </svg>
        <ul className="arch-notes">
          <li>Surface — the pages people see</li>
          <li>Structure — navigation and content</li>
          <li>Foundation — speed, search, security</li>
        </ul>

        <div className="beats">
          <article className="beat b-intro" id="impression">
            <p className="text-xs tracking-widest text-accent uppercase">Studio Aino</p>
            <h2 className="mt-3">You built something exceptional.</h2>
            <p className="mt-3 text-ivory">Does the world see it?</p>
          </article>
          <article className="beat b-gap" id="disconnect">
            <p className="text-xs tracking-widest text-accent uppercase">The ordinary site</p>
            <h2 className="mt-3">A page is parts.</h2>
            <p className="mt-3 text-muted">Watch the frame, the type, and the buttons leave each other.</p>
          </article>
          <article className="beat b-rebuild" id="transform">
            <p className="text-xs tracking-widest text-accent uppercase">The same object</p>
            <h2 className="mt-3">Now it becomes a place.</h2>
          </article>
          <article className="beat b-inside" id="design">
            <p className="text-xs tracking-widest text-accent uppercase">Design</p>
            <h2 className="mt-3">Step into the picture.</h2>
          </article>
          <article className="beat b-devices" id="screens">
            <p className="text-xs tracking-widest text-accent uppercase">Every screen</p>
            <h2 className="mt-3">One site. Then the hand.</h2>
          </article>
          <article className="beat b-arch" id="build">
            <p className="text-xs tracking-widest text-accent uppercase">Underneath</p>
            <h2 className="mt-3">Engineered, not decorated.</h2>
          </article>
          <article className="beat b-finale" id="perform">
            <p className="text-xs tracking-widest text-accent uppercase">For the business</p>
            <h2 className="mt-3">Clear, fast, and worth contacting.</h2>
          </article>
        </div>

        <div className="finale-mark">
          <strong>Studio Aino</strong>
          <p className="mt-3 max-w-md text-lg text-ivory">Your business deserves more than a website.</p>
        </div>
      </section>

      <section id="close" className="bg-bg px-5 py-28 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-widest text-accent uppercase">08 — Your next chapter</p>
            <h2 className="mt-4 text-5xl md:text-7xl">Let's build something worth remembering.</h2>
            <ul className="mt-10 grid gap-5">
              {services.map((service) => (
                <li key={service.name} className="service-line border-t border-line pt-4">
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

function show(
  tl: { fromTo: Function; to: Function },
  sel: string,
  at: number,
  hold: number,
) {
  tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.28, ease: "none" }, at);
  tl.to(sel, { autoAlpha: 0, duration: 0.25, ease: "none" }, at + hold);
}

function markChapter(tl: { time: () => number; labels: Record<string, number> }) {
  const time = tl.time();
  let current = "impression";
  for (const [id, label] of Object.entries(marks)) {
    if (time + 0.05 >= (tl.labels[label] ?? 0)) current = id;
  }
  document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => {
    if (el.getAttribute("data-chapter") === current) el.dataset.current = "true";
    else delete el.dataset.current;
  });
}
