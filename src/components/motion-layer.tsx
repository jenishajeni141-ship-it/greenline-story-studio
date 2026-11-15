import { useEffect, useRef } from "react";

const REVEAL = ".section-heading, .about-body, .purpose-card, .purpose-stat, .service-item, .team-card, .project-card, .hero-copy > *, form, .footer-main";
const TILT = ".purpose-card, .service-item, .team-card, .project-card, .hero-image-wrap";

/** Page-wide motion: scroll progress, cursor glow, scroll reveals, 3D tilt and hero parallax. */
export function MotionLayer() {
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    revealEls.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${(i % 4) * 90}ms`);
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target))),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealEls.forEach((el) => io.observe(el));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      document.documentElement.style.setProperty("--scroll-y", String(window.scrollY));
    };
    const onMove = (e: PointerEvent) => {
      if (glow.current) glow.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
      document.documentElement.style.setProperty("--mx", String(e.clientX / window.innerWidth - 0.5));
      document.documentElement.style.setProperty("--my", String(e.clientY / window.innerHeight - 0.5));
    };

    const tiltCleanups: Array<() => void> = [];
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>(TILT).forEach((el) => {
        el.classList.add("tilt");
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.setProperty("--rx", `${-y * 10}deg`);
          el.style.setProperty("--ry", `${x * 12}deg`);
          el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
          el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
        };
        const leave = () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        tiltCleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      tiltCleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div ref={bar} className="scroll-progress" aria-hidden="true" />
      <div ref={glow} className="cursor-glow" aria-hidden="true" />
    </>
  );
}

/** Floating 3D shapes layered around the hero photo. */
export function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="cube"><span /><span /><span /><span /><span /><span /></div>
      <div className="ring" />
      <div className="float-chip chip-a">+248% leads</div>
      <div className="float-chip chip-b">Brand · Video · UX</div>
    </div>
  );
}

export function Marquee() {
  const words = ["Branding", "UI/UX Design", "Video Production", "Lead Generation", "Social Media", "Web Development", "Strategy"];
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((w, i) => <span key={i}>{w}<b>✦</b></span>)}
      </div>
    </div>
  );
}
