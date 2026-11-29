import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { couple, wedding, closing, photos } from "../../data/wedding";

export default function Closing() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = contentRef.current.querySelectorAll("[data-reveal]");
      if (reducedMotion) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(targets, { opacity: 0, y: 24 });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
      });

      gsap.fromTo(
        imageRef.current,
        { scale: 1.15 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="closing"
      ref={sectionRef}
      className="relative flex min-h-[90vh] items-end justify-center overflow-hidden bg-espresso px-5 pb-16 pt-24 sm:pb-24 md:items-center md:justify-end md:pb-0"
    >
      <img
        ref={imageRef}
        src={photos.closingPrimary.src}
        alt={photos.closingPrimary.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-[20%_7%] opacity-90"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 via-45% to-transparent md:bg-gradient-to-r md:from-transparent md:via-espresso/15 md:to-espresso/55"
        aria-hidden="true"
      />
      <div className="absolute inset-0 grain" aria-hidden="true" />

      <div
        ref={contentRef}
        className="relative z-10 mx-5 flex max-w-xl flex-col items-center border border-ivory/25 bg-espresso/60 px-6 py-6 text-center text-ivory shadow-[0_30px_80px_-35px_rgba(0,0,0,0.65)] backdrop-blur-[3px] sm:mx-auto sm:px-14 sm:py-12 md:mx-0 md:mr-10 md:max-w-sm md:px-10 md:py-10 lg:mr-20 lg:max-w-md"
      >
        <p data-reveal className="font-serif text-base italic leading-relaxed text-champagne sm:text-2xl">
          {closing.message}
        </p>

        <div data-reveal className="ornament my-4 w-full max-w-[160px] text-sand sm:my-6 sm:max-w-[200px]" aria-hidden="true" />

        <h2 data-reveal className="font-display text-2xl italic sm:text-4xl md:text-3xl lg:text-4xl">
          {couple.fullNames}
        </h2>

        <p data-reveal className="mt-3 font-body text-[10px] tracking-[0.25em] uppercase text-sand sm:mt-4 sm:text-sm sm:tracking-[0.3em]">
          {wedding.dateLabelShort}
        </p>

        <p data-reveal className="mt-5 font-body text-[10px] tracking-[0.2em] uppercase text-ivory/90 sm:mt-8 sm:text-sm sm:tracking-[0.25em]">
          {closing.line}
        </p>
      </div>
    </section>
  );
}
