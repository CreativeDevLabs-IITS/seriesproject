export default function OrnamentDivider({ className = "", ...rest }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true" {...rest}>
      <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" fill="none">
        <g stroke="currentColor" strokeWidth="1" opacity="0.75">
          <circle cx="12" cy="7.2" r="2" />
          <circle cx="16.8" cy="12" r="2" />
          <circle cx="12" cy="16.8" r="2" />
          <circle cx="7.2" cy="12" r="2" />
        </g>
        <circle cx="12" cy="12" r="1.4" fill="currentColor" opacity="0.85" />
      </svg>
    </div>
  );
}
