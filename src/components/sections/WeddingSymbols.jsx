import { useEffect, useRef } from "react";
import { BookOpen, Coins, Feather, Flame, Gem, Infinity as InfinityIcon } from "lucide-react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { symbols } from "../../data/wedding";
import SectionHeading from "../common/SectionHeading";
import OrnamentDivider from "../common/OrnamentDivider";

const ICONS = {
  BookOpen,
  Gem,
  Coins,
  Feather,
  Infinity: InfinityIcon,
  Flame,
};

export default function WeddingSymbols() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = sectionRef.current.querySelectorAll("[data-reveal]");
      if (reducedMotion) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(targets, { opacity: 0, y: 28 });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="symbols" ref={sectionRef} className="relative bg-champagne/40 px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div data-reveal>
          <SectionHeading eyebrow={symbols.eyebrow} title={symbols.heading} description={symbols.intro} />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {symbols.items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.title}
                data-reveal
                className="flex flex-col items-center gap-4 border border-taupe/30 bg-ivory px-8 py-10 text-center shadow-[0_20px_50px_-30px_rgba(56,43,37,0.35)]"
              >
                <Icon className="text-terracotta" size={28} strokeWidth={1.25} />
                <h3 className="font-display text-xl text-espresso sm:text-2xl">{item.title}</h3>
                <OrnamentDivider className="w-full max-w-[120px] text-taupe" />
                <p className="font-body text-sm leading-relaxed text-mocha">{item.meaning}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
