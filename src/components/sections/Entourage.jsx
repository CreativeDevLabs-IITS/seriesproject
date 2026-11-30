import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { entourage } from "../../data/wedding";
import SectionHeading from "../common/SectionHeading";
import OrnamentDivider from "../common/OrnamentDivider";

function BlockHeading({ children }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <h3 className="font-display text-xl text-espresso sm:text-2xl">{children}</h3>
      <OrnamentDivider className="w-full max-w-[140px] text-taupe" />
    </div>
  );
}

function NameRow({ role, name }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {role && (
        <span className="font-body text-[11px] uppercase tracking-[0.2em] text-terracotta">
          {role}
        </span>
      )}
      <span className="font-serif text-lg italic text-espresso sm:text-xl">{name}</span>
    </div>
  );
}

function PairRow({ pair, role }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      {role && (
        <span className="font-body text-[11px] uppercase tracking-[0.2em] text-terracotta">
          {role}
        </span>
      )}
      <span className="font-serif text-base italic text-espresso sm:text-lg">
        {pair[0]} <span className="text-taupe not-italic">&amp;</span> {pair[1]}
      </span>
    </div>
  );
}

function NamesList({ names }) {
  return (
    <ul className="flex flex-col items-center gap-3">
      {names.map((name) => (
        <li key={name} className="font-serif text-base italic text-espresso sm:text-lg">
          {name}
        </li>
      ))}
    </ul>
  );
}

export default function Entourage() {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = sectionRef.current.querySelectorAll("[data-reveal]");
      if (reducedMotion) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(targets, { opacity: 0, y: 24 });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="entourage" ref={sectionRef} className="relative bg-ivory px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div data-reveal>
          <SectionHeading
            eyebrow="With Gratitude"
            title={entourage.heading}
            description={entourage.intro}
          />
        </div>

        {/* Parents */}
        <div data-reveal className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-6 border border-taupe/30 bg-champagne/30 px-8 py-10">
            <BlockHeading>Parents of the Groom</BlockHeading>
            <div className="flex flex-col gap-5">
              {entourage.parents.groom.map((p) => (
                <NameRow key={p.name} role={p.role} name={p.name} />
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center gap-6 border border-taupe/30 bg-champagne/30 px-8 py-10">
            <BlockHeading>Parents of the Bride</BlockHeading>
            <div className="flex flex-col gap-5">
              {entourage.parents.bride.map((p) => (
                <NameRow key={p.name} role={p.role} name={p.name} />
              ))}
            </div>
          </div>
        </div>

        {/* Best Man & Maid of Honor */}
        <div data-reveal className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-4">
            <BlockHeading>Best Man</BlockHeading>
            <span className="font-serif text-xl italic text-espresso sm:text-2xl">
              {entourage.bestMan}
            </span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <BlockHeading>Maid of Honor</BlockHeading>
            <span className="font-serif text-xl italic text-espresso sm:text-2xl">
              {entourage.maidOfHonor}
            </span>
          </div>
        </div>

        {/* Groomsmen & Bridesmaids */}
        <div data-reveal className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-6">
            <BlockHeading>Groomsmen</BlockHeading>
            <NamesList names={entourage.groomsmen} />
          </div>
          <div className="flex flex-col items-center gap-6">
            <BlockHeading>Bridesmaids</BlockHeading>
            <NamesList names={entourage.bridesmaids} />
          </div>
        </div>

        {/* Flower Girls */}
        <div data-reveal className="mt-16 flex flex-col items-center gap-6">
          <BlockHeading>Flower Girls</BlockHeading>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {entourage.flowerGirls.map((name) => (
              <span key={name} className="font-serif text-lg italic text-espresso sm:text-xl">
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Little Ones */}
        <div data-reveal className="mt-16 flex flex-col items-center gap-8">
          <BlockHeading>Our Little Ones</BlockHeading>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {entourage.littleOnes.map((item) => (
              <NameRow key={item.name} role={item.role} name={item.name} />
            ))}
          </div>
        </div>

        {/* Aisle Candle */}
        <div data-reveal className="mt-16 flex flex-col items-center gap-8">
          <BlockHeading>Aisle Candle</BlockHeading>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {entourage.aisleCandle.map((pair) => (
              <PairRow key={pair.join("-")} pair={pair} />
            ))}
          </div>
        </div>

        {/* Principal Sponsors */}
        <div data-reveal className="mt-16 flex flex-col items-center gap-8">
          <BlockHeading>Principal Sponsors</BlockHeading>
          <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            {entourage.principalSponsors.map((pair) => (
              <PairRow key={pair.join("-")} pair={pair} />
            ))}
          </div>
        </div>

        {/* Secondary Sponsors */}
        <div data-reveal className="mt-16 flex flex-col items-center gap-8">
          <BlockHeading>Secondary Sponsors</BlockHeading>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {entourage.secondarySponsors.map((item) => (
              <PairRow key={item.role} role={item.role} pair={item.pair} />
            ))}
          </div>
        </div>

        {/* Offertory */}
        <div data-reveal className="mt-16 flex flex-col items-center gap-6">
          <BlockHeading>Offertory</BlockHeading>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {entourage.offertory.map((name) => (
              <span key={name} className="font-serif text-lg italic text-espresso sm:text-xl">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
