import { useEffect, useRef } from "react";
import { Compass, Lightbulb, Megaphone, PenTool, TrendingUp } from "lucide-react";

const storySteps = [
  { number: "01", title: "Understand", icon: Lightbulb, scatterX: -112, scatterY: 72, rotation: -13 },
  { number: "02", title: "Strategize", icon: Compass, scatterX: 36, scatterY: -82, rotation: 11 },
  { number: "03", title: "Create", icon: PenTool, scatterX: 118, scatterY: 47, rotation: -8 },
  { number: "04", title: "Connect", icon: Megaphone, scatterX: -74, scatterY: -54, rotation: 9 },
  { number: "05", title: "Grow", icon: TrendingUp, scatterX: 81, scatterY: -35, rotation: -11 },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function StudioScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const stage = section.querySelector<HTMLElement>(".scroll-story-stage");
    const words = Array.from(section.querySelectorAll<HTMLElement>("[data-story-word]"));
    const tiles = Array.from(section.querySelectorAll<HTMLElement>("[data-story-tile]"));
    const progress = section.querySelector<HTMLElement>("[data-story-progress]");
    const staticMotion = window.matchMedia("(max-width: 720px), (prefers-reduced-motion: reduce)");
    let frame = 0;
    let active = false;

    const resetForStaticMotion = () => {
      if (!active) return;
      active = false;
      delete section.dataset["scrollActive"];
      words.forEach((word) => {
        word.style.removeProperty("opacity");
        word.style.removeProperty("transform");
      });
      tiles.forEach((tile) => tile.style.removeProperty("transform"));
      if (progress) progress.style.width = "100%";
    };

    const renderFrame = () => {
      frame = 0;
      if (staticMotion.matches) {
        resetForStaticMotion();
        return;
      }

      if (!active) {
        active = true;
        section.dataset["scrollActive"] = "true";
      }

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const stickyOffset = stage?.offsetTop ?? 0;
      const travel = Math.max(1, section.offsetHeight - (stage?.offsetHeight ?? window.innerHeight));
      const amount = clamp((window.scrollY - (sectionTop - stickyOffset)) / travel);

      words.forEach((word, index) => {
        const revealStart = index === 0 ? -0.3 : 0.16 + (index - 1) * 0.35;
        const reveal = clamp((amount - revealStart) / 0.2);
        word.style.opacity = String(reveal);
        word.style.transform = `translate3d(0, ${(1 - reveal) * 18}px, 0)`;
      });

      tiles.forEach((tile) => {
        const scatterX = Number(tile.dataset["scatterX"] ?? 0);
        const scatterY = Number(tile.dataset["scatterY"] ?? 0);
        const rotation = Number(tile.dataset["rotation"] ?? 0);
        const spread = 1 - amount;
        tile.style.transform = `translate3d(${scatterX * spread}px, ${scatterY * spread}px, 0) rotate(${rotation * spread}deg) scale(${0.88 + amount * 0.12})`;
      });

      if (progress) progress.style.width = `${amount * 100}%`;
    };

    const scheduleFrame = () => {
      if (!frame) frame = window.requestAnimationFrame(renderFrame);
    };

    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", scheduleFrame, { passive: true });
    staticMotion.addEventListener("change", scheduleFrame);
    scheduleFrame();

    return () => {
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", scheduleFrame);
      staticMotion.removeEventListener("change", scheduleFrame);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="scroll-story" aria-label="How Theos Digital brings ideas to life">
      <div className="scroll-story-stage">
        <div className="scroll-story-inner">
          <div className="scroll-story-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> OUR THINKING, IN MOTION</p>
            <h2>
              <span data-story-word>Great digital work begins with people.</span>
              <span data-story-word>We turn insight into ideas,</span>
              <span data-story-word>experiences and growth.</span>
            </h2>
            <p className="scroll-story-description">A thoughtful process brings strategy, creativity, and digital marketing together—so every part of your brand moves in the same direction.</p>
            <a className="scroll-story-link" href="#approach">Explore our approach <TrendingUp size={17} /></a>
          </div>

          <div className="scroll-story-visual">
            <div className="scroll-story-tiles" aria-label="Our process: understand, strategize, create, connect, and grow">
              {storySteps.map((step) => {
                const StepIcon = step.icon;
                return (
                  <article
                    className="scroll-story-tile"
                    key={step.number}
                    data-story-tile
                    data-scatter-x={step.scatterX}
                    data-scatter-y={step.scatterY}
                    data-rotation={step.rotation}
                  >
                    <span className="scroll-story-tile-number">{step.number}</span>
                    <StepIcon className="scroll-story-tile-icon" size={27} strokeWidth={1.6} aria-hidden="true" />
                    <span className="scroll-story-tile-title">{step.title}</span>
                  </article>
                );
              })}
            </div>
            <div className="scroll-story-caption"><span>FIVE STEPS · ONE SHARED DIRECTION</span><span>THEOS DIGITAL</span></div>
          </div>

          <div className="scroll-story-progress" aria-hidden="true"><span data-story-progress /></div>
        </div>
      </div>
    </section>
  );
}