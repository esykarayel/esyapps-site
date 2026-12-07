import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  spark: (
    <>
      <path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z" />
      <path d="M18.5 15.5v5M16 18h5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <circle cx="8.5" cy="10" r="1.6" />
      <path d="M21 15.5l-4.5-4.5L8 19" />
    </>
  ),
  wave: <path d="M3 11v2M7 8v8M11 4v16M15 9v6M19 6.5v11" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18" />
    </>
  ),
  bolt: <path d="M13 2.5L4.5 14H11l-1 7.5L18.5 10H12z" />,
  heart: (
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
  ),
  moon: <path d="M20 14.2A8.2 8.2 0 1 1 9.8 4 6.6 6.6 0 0 0 20 14.2z" />,
  cycle: (
    <path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9M18.5 3v4.5H14M5.5 21v-4.5H10" />
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.4l6 3.6-6 3.6z" />
    </>
  ),
  wind: (
    <path d="M3 9h10.5A2.75 2.75 0 1 0 10.8 6M3 13.5h15a2.75 2.75 0 1 1-2.7 3.2M3 18h7" />
  ),
  yarn: (
    <>
      <circle cx="11.5" cy="11.5" r="8" />
      <path d="M5 7.5c4.5 0 9.5 3 11.5 8.5M3.8 12.8c4-1 9 1 11.4 5.6M8.5 4.2c4.2 1.6 8.3 5.2 9.8 9.3M17.5 17.5L21 21" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.6" />
      <rect x="13" y="13" width="7" height="7" rx="1.6" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15.5" r="4" />
      <path d="M11 12.5L20 3.5M16.5 7l3 3M13.5 10l2 2" />
    </>
  ),
  trophy: (
    <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3.2 3.8M16 6h3a3 3 0 0 1-3.2 3.8M12 13v4M8.5 20h7M10 17h4" />
  ),
  swap: <path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" />,
  offline: (
    <path d="M3.5 3.5l17 17M9 6.8A5.2 5.2 0 0 1 17.2 10a4 4 0 0 1 3 6M6.5 9.3A4.5 4.5 0 0 0 7.5 18H16" />
  ),
  hand: (
    <>
      <circle cx="11" cy="8" r="2.2" />
      <path d="M11 3v1M6.8 4.8l.7.7M15.2 4.8l-.7.7M5 9h1M16 9h1" />
      <path d="M11 10.2V17l-2-1.5a1.3 1.3 0 0 0-1.8 1.8L10.5 21h6l1.5-5.2a2 2 0 0 0-1.4-2.5L13 12.3" />
    </>
  ),
  star: (
    <path d="M12 3.2l2.7 5.5 6.1.900-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.9z" />
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
      <path d="M9 12l2.2 2.2L15.2 10" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.4l2.7 2.7L16 9.6" />
    </>
  ),
  ring: (
    <>
      <circle cx="12" cy="12" r="8.5" opacity=".35" />
      <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" strokeWidth="2.6" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
};

export default function Icon({ name }: { name: string }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] ?? paths.spark}
    </svg>
  );
}
