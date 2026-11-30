import { forwardRef } from "react";

const BouquetIcon = forwardRef(function BouquetIcon(
  { size = 24, className = "", strokeWidth = 1.3, ...rest },
  ref
) {
  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.55">
        <path d="M14 15 L10.5 24.5" />
        <path d="M14 15 L14 25" />
        <path d="M14 15 L17.5 24.5" />
      </g>
      <path
        d="M9.5 18.5 L18.5 16.5"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity="0.75"
      />
      <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" opacity="0.9">
        <circle cx="9.5" cy="9" r="2.1" />
        <circle cx="14" cy="5.5" r="2.1" />
        <circle cx="18.5" cy="9" r="2.1" />
        <circle cx="14" cy="11.5" r="1.9" />
      </g>
      <g fill="currentColor">
        <circle cx="9.5" cy="9" r="0.65" />
        <circle cx="14" cy="5.5" r="0.65" />
        <circle cx="18.5" cy="9" r="0.65" />
        <circle cx="14" cy="11.5" r="0.6" />
      </g>
    </svg>
  );
});

export default BouquetIcon;
