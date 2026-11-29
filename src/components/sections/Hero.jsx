import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { couple, hero, wedding, photos } from "../../data/wedding";

export default function Hero() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const imageWrapRef = useRef(null);
  const overlayRef = useRef(null);
  const eyebrowRef = useRef(null);
  const namesRef = useRef(null);
  const subtitleRef = useRef(null);
  const dateRef = useRef(null);
  const scrollHintRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [imageWrapRef.current, overlayRef.current, eyebrowRef.current, namesRef.current, subtitleRef.current, dateRef.current, scrollHintRef.current],
          { opacity: 1, clipPath: "inset(0% 0 0 0)", x: 0, y: 0, scale: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.set(imageWrapRef.current, { clipPath: "inset(100% 0 0 0)" })
        .set(namesRef.current.children, { y: 40, opacity: 0 })
        .set([eyebrowRef.current, subtitleRef.current], { opacity: 0, y: 14 })
        .set(dateRef.current, { opacity: 0, y: 10 })
        .set(scrollHintRef.current, { opacity: 0 })
        .to(imageWrapRef.current, { clipPath: "inset(0% 0 0 0)", duration: 1.6, ease: "power4.inOut" }, 0.1)
        .to(overlayRef.current, { opacity: 1, duration: 1.2 }, 0.2)
        .to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.9 }, 1.0)
        .to(namesRef.current.children, { y: 0, opacity: 1, duration: 1, stagger: 0.15 }, 1.2)
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.9 }, 1.6)
        .to(dateRef.current, { opacity: 1, y: 0, duration: 1 }, 2.1)
        .to(scrollHintRef.current, { opacity: 1, duration: 0.8 }, 2.6);

      gsap.to(imageRef.current, {
        scale: 1.12,
        duration: 18,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[640px] w-full items-end justify-center overflow-hidden bg-espresso md:items-center md:justify-end"
    >
      <div ref={imageWrapRef} className="absolute inset-0">
        <img
          ref={imageRef}
          src={photos.heroPrimary.src}
          alt={photos.heroPrimary.alt}
          className="h-full w-full object-cover object-[12%_6%]"
          fetchPriority="high"
        />
      </div>

      <div
        ref={overlayRef}
        className="absolute inset-0 opacity-0 bg-gradient-to-b from-espresso/35 via-espresso/15 to-espresso/85 md:bg-gradient-to-r md:from-transparent md:via-espresso/10 md:to-espresso/40"
        aria-hidden="true"
      />
      <div className="absolute inset-0 grain" aria-hidden="true" />

      <div className="relative z-10 mx-5 mb-10 flex max-w-xl flex-col items-center border border-ivory/25 bg-espresso/55 px-6 py-6 text-center text-ivory shadow-[0_30px_80px_-35px_rgba(0,0,0,0.65)] backdrop-blur-[3px] sm:mx-auto sm:mb-20 sm:px-16 sm:py-12 md:mx-0 md:mr-10 md:mb-0 md:max-w-sm md:px-10 md:py-10 lg:mr-20 lg:max-w-md">
        <span ref={eyebrowRef} className="font-body text-[10px] sm:text-sm tracking-[0.3em] sm:tracking-[0.35em] uppercase text-champagne">
          {hero.eyebrow}
        </span>

        <h1
          ref={namesRef}
          className="mt-3 font-display text-3xl sm:mt-5 sm:text-6xl md:text-5xl lg:text-6xl leading-[1.05] italic"
        >
          <span className="block">{couple.groom}</span>
          <span className="my-0.5 block font-script text-lg not-italic text-rose sm:my-1 sm:text-3xl">&amp;</span>
          <span className="block">{couple.bride}</span>
        </h1>

        <p ref={subtitleRef} className="mt-3 font-serif text-sm italic text-champagne sm:mt-5 sm:text-xl">
          {hero.subtitle}
        </p>

        <div ref={dateRef} className="mt-4 flex flex-col items-center gap-2 sm:mt-6 sm:gap-3">
          <div className="ornament text-sand w-full max-w-[180px] sm:max-w-[220px]" aria-hidden="true" />
          <p className="font-body text-[10px] tracking-[0.25em] uppercase text-ivory sm:text-sm sm:tracking-[0.3em]">
            {wedding.dateLabelShort}
          </p>
        </div>
      </div>

      <div
        ref={scrollHintRef}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-ivory/80"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase">{hero.scrollHint}</span>
        <ChevronDown size={18} className={reducedMotion ? "" : "animate-bounce"} />
      </div>
    </section>
  );
}
