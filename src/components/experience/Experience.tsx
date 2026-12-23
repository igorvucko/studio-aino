import { Link } from "@tanstack/react-router";
import { useLayoutEffect, useRef } from "react";
import { InquiryForm } from "@/components/site/InquiryForm";
import { services } from "@/lib/studio";

export function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let dead = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const ctx = gsap.context(() => {
        const desktop = window.matchMedia("(min-width: 768px)").matches;
        const span = desktop ? "+=150%" : "+=85%";

        const pin = (id: string) => {
          const trigger = root.querySelector(`#${id}`);
          if (!trigger) return null;
          return {
            trigger,
            start: "top top",
            end: span,
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
          };
        };

        const ch1 = gsap.timeline({ scrollTrigger: pin("impression") ?? undefined });
        ch1
          .fromTo(".mark", { scale: 1, y: 0 }, { scale: 1.14, y: -28, duration: 1 }, 0)
          .fromTo(".line-b", { y: 16 }, { y: 0, duration: 0.6 }, 0.25);

        const ch2 = gsap.timeline({ scrollTrigger: pin("disconnect") ?? undefined });
        ch2
          .fromTo(".browser", { scale: 0.94, rotateX: 8, y: 16 }, { scale: 1, rotateX: 0, y: 0, duration: 0.4 }, 0)
          .to(".g-nav", { y: -28, x: -10, duration: 0.5 }, 0.4)
          .to(".g-title", { x: 22, duration: 0.5 }, 0.42)
          .to(".g-cards", { y: 48, duration: 0.55 }, 0.45);

        const ch3 = gsap.timeline({ scrollTrigger: pin("transform") ?? undefined });
        ch3.fromTo(".after-hero", { scale: 1.08 }, { scale: 1, duration: 1 }, 0);

        const ch4 = gsap.timeline({ scrollTrigger: pin("design") ?? undefined });
        ch4.fromTo(".detail-photo", { scale: 1.08 }, { scale: 1, duration: 1 }, 0);

        const ch5 = gsap.timeline({ scrollTrigger: pin("build") ?? undefined });
        ch5
          .to(".layer-visual", { y: -28, duration: 0.7 }, 0.2)
          .to(".layer-base", { y: 28, duration: 0.7 }, 0.2);

        const ch6 = gsap.timeline({ scrollTrigger: pin("screens") ?? undefined });
        ch6
          .fromTo(
            ".device",
            { maxWidth: desktop ? 860 : 340 },
            { maxWidth: desktop ? 460 : 260, duration: 0.45 },
            0.2,
          )
          .to(".device", { maxWidth: desktop ? 260 : 190, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, duration: 0.45 }, 0.55);

        const ch7 = gsap.timeline({ scrollTrigger: pin("perform") ?? undefined });
        ch7.fromTo(".value", { y: 12 }, { y: 0, stagger: 0.08, duration: 0.4 }, 0.1);

        gsap.from(".service-line", {
          scrollTrigger: {
            trigger: "#close",
            start: "top 80%",
            end: "top 40%",
            scrub: true,
          },
          y: 16,
          stagger: 0.04,
        });
      }, root);

      revert = () => ctx.revert();
      if (dead) ctx.revert();
      else ScrollTrigger.refresh();
    })();

    return () => {
      dead = true;
      revert?.();
    };
  }, []);

  return (
    <div ref={rootRef} id="story">
      <section id="impression" className="stage bg-bg">
        <div className="mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-16 md:px-8 md:pb-24">
          <p className="kicker mb-6 text-xs tracking-widest text-accent uppercase">Studio Aino · Croatia</p>
          <h1 className="line-a max-w-5xl text-5xl text-fg md:text-8xl">
            You built something exceptional.
          </h1>
          <p className="line-b mt-6 max-w-xl text-2xl text-ivory md:text-4xl">Does the world see it?</p>
          <div className="mark pointer-events-none absolute top-24 right-8 hidden w-56 overflow-hidden border border-line md:block">
            <img src="/media/paper.jpg" alt="" className="h-72 w-full object-cover" />
          </div>
        </div>
      </section>

      <section id="disconnect" className="stage bg-bg" style={{ perspective: "1200px" }}>
        <div className="mx-auto flex h-full max-w-5xl flex-col justify-center px-5 md:px-8">
          <p className="mb-6 text-xs tracking-widest text-accent uppercase">02 — The gap</p>
          <h2 className="mb-8 max-w-3xl text-4xl md:text-6xl">
            An exceptional business deserves an exceptional digital presence.
          </h2>
          <div className="browser origin-center border border-line bg-dull text-dull-fg shadow-none">
            <div className="flex items-center gap-2 border-b border-line/40 px-4 py-3">
              <span className="size-2 rounded-full bg-muted" />
              <span className="size-2 rounded-full bg-muted" />
              <span className="size-2 rounded-full bg-muted" />
              <span className="ml-3 text-xs">northline-services.example</span>
            </div>
            <div className="before-layer p-5 md:p-8">
              <p className="g-nav mb-6 text-xs tracking-widest uppercase">Home · About · Services · Contact</p>
              <p className="g-title font-display text-3xl md:text-5xl">Welcome to our company</p>
              <p className="g-copy mt-3 max-w-lg text-sm">
                We offer a wide range of solutions for all your needs. Conceptual example — not a client.
              </p>
              <div className="g-cards mt-6 grid gap-3 md:grid-cols-3">
                {["Services", "About us", "Get a quote"].map((label) => (
                  <div key={label} className="border border-dull-fg/20 p-4 text-sm">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="transform" className="stage bg-bg">
        <div className="mx-auto flex h-full max-w-5xl flex-col justify-center px-5 md:px-8">
          <p className="mb-6 text-xs tracking-widest text-accent uppercase">03 — Transformation</p>
          <h2 className="mb-8 max-w-3xl text-4xl md:text-6xl">
            What if your website could change the way people see your business?
          </h2>
          <div className="overflow-hidden border border-line bg-raised">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-xs text-muted">
              harbour-and-rye.example
            </div>
            <div className="after-layer grid md:grid-cols-2">
              <img src="/media/table.jpg" alt="" className="after-hero h-56 w-full object-cover md:h-80" />
              <div className="after-copy flex flex-col justify-end p-6 md:p-8">
                <p className="text-xs tracking-widest text-accent uppercase">Conceptual</p>
                <p className="mt-3 font-display text-4xl">Harbour & Rye</p>
                <p className="mt-3 text-muted">Supper, late light, a table worth staying for.</p>
                <span className="mt-6 w-fit bg-accent px-4 py-2 text-sm text-bg">Reserve</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="design" className="stage bg-bg">
        <div className="mx-auto grid h-full max-w-6xl content-center gap-8 px-5 md:grid-cols-12 md:px-8">
          <div className="specimen md:col-span-5">
            <p className="text-xs tracking-widest text-accent uppercase">04 — Design</p>
            <h2 className="mt-4 text-4xl md:text-6xl">Every detail has a purpose.</h2>
            <p className="mt-4 max-w-md text-muted">
              Type, space, and image decide whether a visitor understands the offer in a few seconds.
            </p>
          </div>
          <div className="md:col-span-7">
            <img src="/media/bowl.jpg" alt="Stoneware bowl in warm side light" className="detail-photo mb-4 h-48 w-full object-cover md:h-56" />
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ["Type", "A voice, not a default"],
                ["Space", "Room to read the offer"],
                ["Action", "One clear next step"],
              ].map(([title, body]) => (
                <div key={title} className="system-row border-t border-line pt-3">
                  <p className="text-lg">{title}</p>
                  <p className="text-sm text-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="build" className="stage bg-bg">
        <div className="mx-auto flex h-full max-w-5xl flex-col justify-center px-5 md:px-8">
          <p className="text-xs tracking-widest text-accent uppercase">05 — Beneath the surface</p>
          <h2 className="mt-4 max-w-3xl text-4xl md:text-6xl">Beautiful on the surface. Capable underneath.</h2>
          <div className="mt-10 grid gap-3">
            {[
              ["layer layer-visual", "Surface", "The pages people actually see."],
              ["layer layer-structure", "Structure", "Navigation, content, and a layout that holds together."],
              ["layer layer-base", "Foundation", "Speed, search, security, and a site that can grow."],
            ].map(([cls, title, body]) => (
              <div key={title} className={`${cls} border border-line bg-raised px-5 py-4 md:px-6`}>
                <p className="text-xl">{title}</p>
                <p className="text-sm text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="screens" className="stage bg-bg">
        <div className="mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-5 text-center md:px-8">
          <p className="text-xs tracking-widest text-accent uppercase">06 — Every screen</p>
          <h2 className="mt-4 max-w-3xl text-4xl md:text-6xl">One experience. Every device.</h2>
          <div className="device mt-10 w-full overflow-hidden border border-line bg-raised text-left">
            <img src="/media/stone.jpg" alt="" className="h-36 w-full object-cover md:h-44" />
            <div className="p-4">
              <p className="font-display text-2xl">The same story</p>
              <p className="mt-1 text-sm text-muted">Rearranged for the hand, the lap, and the desk.</p>
            </div>
          </div>
          <p className="device-note mt-4 text-sm text-muted">Desktop, then tablet, then phone — one composition.</p>
        </div>
      </section>

      <section id="perform" className="stage bg-bg">
        <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-5 md:px-8">
          <p className="text-xs tracking-widest text-accent uppercase">07 — For the business</p>
          <h2 className="mt-4 max-w-3xl text-4xl md:text-6xl">
            A website should do more than look good.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              ["Clarity", "A visitor knows what you do before they scroll away."],
              ["A path", "Navigation that leads to a conversation, not a dead end."],
              ["Speed", "Pages that feel immediate on a phone."],
              ["Care", "Readable type, working contrast, and a form that can be used."],
            ].map(([title, body]) => (
              <div key={title} className="value border-t border-line pt-4">
                <p className="text-2xl">{title}</p>
                <p className="mt-2 text-muted">{body}</p>
              </div>
            ))}
          </div>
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
