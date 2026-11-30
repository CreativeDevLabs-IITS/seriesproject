import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../hooks/useReducedMotion";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, textarea, select, [data-cursor-hover]";

export default function CustomCursor() {
  const wrapRef = useRef(null);
  const iconRef = useRef(null);
  const swayTween = useRef(null);
  const [enabled, setEnabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
  );
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine)");
    const onChange = (e) => setEnabled(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    const followSpeed = reducedMotion ? 0 : 0.3;
    const setX = gsap.quickTo(wrapRef.current, "x", { duration: followSpeed, ease: "power3" });
    const setY = gsap.quickTo(wrapRef.current, "y", { duration: followSpeed, ease: "power3" });

    if (!reducedMotion) {
      swayTween.current = gsap.to(iconRef.current, {
        rotation: 14,
        duration: 1.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }

    const onMove = (e) => {
      setX(e.clientX);
      setY(e.clientY);
    };

    const onOver = (e) => {
      if (e.target.closest?.(INTERACTIVE_SELECTOR)) setHovering(true);
    };
    const onOut = (e) => {
      if (e.target.closest?.(INTERACTIVE_SELECTOR)) setHovering(false);
    };
    const onLeaveWindow = () => {
      gsap.to(wrapRef.current, { opacity: 0, duration: 0.2 });
    };
    const onEnterWindow = () => {
      gsap.to(wrapRef.current, { opacity: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mouseleave", onLeaveWindow);
    document.addEventListener("mouseenter", onEnterWindow);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeaveWindow);
      document.removeEventListener("mouseenter", onEnterWindow);
      swayTween.current?.kill();
    };
  }, [enabled, reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed left-0 top-0 z-[200] -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <img
        ref={iconRef}
        src="/assets/cursor/bouquet.webp"
        alt=""
        width={220}
        height={220}
        draggable={false}
        className={`select-none transition-[width,height,filter] duration-300 ease-out ${
          hovering
            ? "w-14 drop-shadow-[0_6px_14px_rgba(184,121,98,0.5)]"
            : "w-10 drop-shadow-[0_3px_8px_rgba(56,43,37,0.35)]"
        }`}
      />
    </div>
  );
}
