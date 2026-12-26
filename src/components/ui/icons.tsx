import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { fill: "none", stroke: "currentColor", "aria-hidden": true } as const;

/** The Intrfaze symbol, cropped to its drawn bounds (the source file has 12.6 of padding). */
export const LogoMark = (props: IconProps) => (
  <svg viewBox="12.6 12.6 142.8 142.8" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12.6 12.6H155.4V46.2H46.2V77.7H111.3V111.3H12.6V12.6Z" />
    <path d="M121.8 56.7H155.4V155.4H12.6V121.8H121.8V56.7Z" />
  </svg>
);

export const ArrowUpRight = (props: IconProps) => (
  <svg viewBox="0 0 18 22" width="9" height="11" strokeWidth="1.6" {...base} {...props}>
    <path d="M1 21 17 1M1 1h16v20" />
  </svg>
);

export const ArrowUpRightSmall = (props: IconProps) => (
  <svg viewBox="0 0 8 8" width="8" height="8" strokeWidth="1.2" {...base} {...props}>
    <path d="M.6 7.4 7.2.8M1.4.8h5.8v5.8" />
  </svg>
);

export const ArrowDown = (props: IconProps) => (
  <svg viewBox="0 0 8 10" width="8" height="10" strokeWidth="1.2" {...base} {...props}>
    <path d="M4 0v9M.5 5.5 4 9l3.5-3.5" />
  </svg>
);

export const Chevron = (props: IconProps) => (
  <svg viewBox="0 0 10 6" width="10" height="6" strokeWidth="1.5" {...base} {...props}>
    <path d="m.8.8 4.2 4.2L9.2.8" />
  </svg>
);

export const Check = (props: IconProps) => (
  <svg viewBox="0 0 12 10" width="12" height="10" strokeWidth="2.4" {...base} {...props}>
    <path d="m.9 5 3.4 3.4L11.1 1.2" />
  </svg>
);

export const PlayDisc = (props: IconProps) => (
  <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" {...props}>
    <circle cx="14" cy="14" r="14" fill="currentColor" />
    <path d="M11.5 10v8l7.5-4z" fill="#fff" />
  </svg>
);

export const QuoteMark = (props: IconProps) => (
  <svg viewBox="0 0 94 71" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M0 33 14 0h23L26 33h15v38H0zM52 33 66 0h23L78 33h15v38H52z" />
  </svg>
);

/** Plus that collapses into a minus when an ancestor <details> is open. */
export const ToggleIcon = ({ size }: { size: number }) => (
  <svg
    viewBox="0 0 18 18"
    width={size}
    height={size}
    strokeWidth={size > 14 ? 1.2 : 1.8}
    className="shrink-0 max-tablet:[stroke-width:2.4]"
    {...base}
  >
    <path d="M0 9h18" />
    <path
      d="M9 0v18"
      className="origin-center transition-transform duration-200 ease-ui group-open:scale-y-0"
    />
  </svg>
);

export const FramerMark = (props: IconProps) => (
  <svg viewBox="0 0 10 15" width="10" height="15" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M0 0h10v5H5zM0 5h5l5 5H5v5l-5-5z" />
  </svg>
);

export const XMark = (props: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
  </svg>
);

export const InstagramMark = (props: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" strokeWidth="2" {...base} {...props}>
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.4" />
    <circle cx="17.6" cy="6.4" r=".6" fill="currentColor" />
  </svg>
);
