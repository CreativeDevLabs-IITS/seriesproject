import OrnamentDivider from "./OrnamentDivider";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className = "",
}) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";
  const isDark = tone === "dark";

  return (
    <div className={`flex flex-col ${alignment} gap-4 ${className}`}>
      {eyebrow && (
        <span
          className={`font-body text-xs sm:text-sm tracking-[0.3em] uppercase ${
            isDark ? "text-rose" : "text-terracotta"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-4xl sm:text-5xl md:text-6xl text-balance ${
          isDark ? "text-ivory" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      <OrnamentDivider className={`w-full max-w-[220px] ${isDark ? "text-sand" : "text-taupe"}`} />
      {description && (
        <p
          className={`font-body text-base sm:text-lg max-w-xl text-balance leading-relaxed ${
            isDark ? "text-champagne" : "text-mocha"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
