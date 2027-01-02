const strokes = {
  workforce:
    "m12 2 10 5-10 5L2 7Zm-3 5 3-1.5L15 7l-3 1.5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  cycle:
    "M4 9a8 8 0 0 1 14-3l2 3m0-5v5h-5m5 6a8 8 0 0 1-14 3l-2-3m0 5v-5h5M12 8q-3 4-3 5a3 3 0 1 0 6 0q0-1-3-5Z",
  training: "M2 9v6m3-9v12m14-12v12m3-9v6M5 12h4l2-4 2 8 2-4h4",
  form: "M5 2h10l5 5v15H5zM15 2v6h5M9 8h2m-2 4h7m-7 4 2 2 4-4",
  report: "M3 3v18h18M7 17v-4m5 4V9m5 8V5",
  menu: "M2 5h20M2 12h16M2 19h20",
  profile:
    "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z",
  experience: "M2 6h20v15H2zM8 6V3h8v3M2 10l7 3h6l7-3M11 12h2v3h-2z",
  projects: "M2 5h8l2 3h10v12H2ZM2 11h20",
  education: "M1 9 12 4l11 5-11 5ZM6 12v5q6 5 12 0v-5m4-2v7",
  contact: "M2 5h20v14H2ZM2 6l10 8L22 6",
  copy: "M8 8h13v13H8zM16 5V3H3v13h2",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  check: "m4 12 5 5L20 6",
  skills: "m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5",
  location:
    "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  next: "M4 12h16m-7-7 7 7-7 7",
  external: "M14 4h6v6M20 4 10 14M10 5H4v15h15v-6",
  prev: "M20 12H4m7-7-7 7 7 7",
  close: "m5 5 14 14m0-14L5 19",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
  code: "m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  ai: "M3 7l6 6-6 6m9 0h9M17 2q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5Z",
  window: "M2 4h20v16H2zM2 9h20M6 6.5h.2M9 6.5h.2M8 9v11",
  server: "M2 4h20v6H2zM2 14h20v6H2zM6 7h1m-1 10h1M15 7h4m-4 10h4",
  data: "M21 6a9 3 0 1 1-18 0 9 3 0 1 1 18 0ZM3 6v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0",
  pen: "M3 21 6 6l10 3 2 8ZM3 21l8-8m1-9 8 8 3-3-8-8z",
  branch:
    "M5 8a3 3 0 1 0-.1 0ZM5 22a3 3 0 1 0-.1 0ZM19 8a3 3 0 1 0-.1 0ZM5 8v8m14-8q0 6-6 6t-6 3",
  book: "M2 4q6-1 10 2 4-3 10-2v15q-6-1-10 2-4-3-10-2ZM12 6v15",
  award: "M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM9 12 6 21l6-3 6 3-3-9",
  expand: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  shrink: "M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3",
};

export function Glyph({
  name,
  size = 20,
}: {
  name: keyof typeof strokes;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={strokes[name]} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <svg
      aria-label="AKR"
      role="img"
      viewBox="0 0 112 36"
      width="92"
      fill="currentColor"
    >
      <path d="M0 34 20 2h8l9 32h-9l-6-22L9 34zm14 0 7-11 3 11Z" />
      <path
        d="M38 34 44 2h9l-6 32zm12-17L68 2h12L60 18l13 16H62L50 20Z"
        fill="var(--aqua)"
      />
      <path d="m75 34 4-21h20l2-4H78l9-7h20l4 5-3 11-8 3 8 13H98l-8-14h-4l-3 14Z" />
    </svg>
  );
}
