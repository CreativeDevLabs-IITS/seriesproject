import { useEffect, useRef, useState } from "react";
import { gsap } from "../../lib/gsap";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { gallery } from "../../data/wedding";
import SectionHeading from "../common/SectionHeading";

export default function Gallery() {
  const sectionRef = useRef(null);
  const pinWrapRef = useRef(null);
  const trackRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const panels = gsap.utils.toArray(track.children);

      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - pinWrapRef.current.offsetWidth),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrapRef.current,
          start: "top top",
          end: () => "+=" + (track.scrollWidth - pinWrapRef.current.offsetWidth),
          scrub: true,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (panels.length - 1));
            setActive(index);
          },
        },
      });

      return () => tween.scrollTrigger?.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heading = sectionRef.current.querySelector("[data-reveal]");
      if (reducedMotion) {
        gsap.set(heading, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(heading, { opacity: 0, y: 26 });
      gsap.to(heading, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section id="gallery" ref={sectionRef} className="relative bg-espresso px-5 py-24 sm:py-32">
        <div data-reveal className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Captured Moments"
            title="A Gallery of Us"
            description="A few more frames from the season leading up to our forever."
            tone="dark"
          />
        </div>
        <div className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scrollbar-none">
          {gallery.map((photo) => (
            <div
              key={photo.src}
              className="h-[60vh] w-[85vw] flex-shrink-0 snap-center overflow-hidden sm:w-[60vw] md:w-[42vw]"
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" ref={sectionRef} className="relative bg-espresso">
      <div className="px-5 pt-24 sm:pt-32">
        <div data-reveal className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Captured Moments"
            title="A Gallery of Us"
            description="A few more frames from the season leading up to our forever."
            tone="dark"
          />
        </div>
      </div>

      <div ref={pinWrapRef} className="relative mt-16 h-screen w-full overflow-hidden">
        <div ref={trackRef} className="flex h-full w-max will-change-transform">
          {gallery.map((photo, index) => (
            <div key={photo.src} className="relative h-full w-screen flex-shrink-0">
              <img
                src={photo.src}
                alt={photo.alt}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 text-ivory">
          <span className="font-body text-xs tracking-[0.3em]">
            {String(active + 1).padStart(2, "0")}
          </span>
          <span className="h-px w-10 bg-ivory/40" aria-hidden="true" />
          <span className="font-body text-xs tracking-[0.3em] text-ivory/60">
            {String(gallery.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
