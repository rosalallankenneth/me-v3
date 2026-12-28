export const topics = [
  "Overview",
  "Responsibilities",
  "Technologies",
  "Engineering",
] as const;
export type Topic = (typeof topics)[number];
type Details = Partial<Record<Topic, string | string[]>>;
type RecordBase = {
  id: string;
  title: string;
  draft: boolean;
  details: Details;
  samples?: Details;
};
type Professional = RecordBase & {
  category: "Professional";
  status: "Confidential";
  media?: never;
  demo?: never;
};
export type Personal = RecordBase & {
  category: "Personal";
  status: "In progress" | "Unconfirmed" | "Released";
  media?: { src: string; alt: string };
  demo?: `https://${string}`;
};
export type Project = Professional | Personal;
export const projects: Project[] = [
  {
    id: "workforce-operations-platform",
    title: "Workforce Platform Operations",
    category: "Professional",
    status: "Confidential",
    draft: false,
    details: {
      Overview:
        "An enterprise web application that brings workforce scheduling, activity management, approvals and reporting together in one platform.",
      Responsibilities:
        "I led frontend development, including technical direction, implementation decisions and requirements analysis. I also contributed to backend development.",
      Technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Zustand",
        "NestJS",
        "PostgreSQL",
        "TypeORM",
        "Redis",
        "Socket.IO",
      ],
      Engineering: [
        "Reusable frontend architecture",
        "Complex interfaces",
        "State management",
        "API integration",
        "Time-sensitive workflows",
        "Interactive reporting",
        "Real-time updates",
        "Transactional consistency",
        "Asynchronous processing",
      ],
    },
  },
  {
    id: "dental-eligibility-forms",
    title: "Dental Eligibility Forms",
    category: "Professional",
    status: "Confidential",
    draft: true,
    details: {
      Overview: "A confidential project focused on dental eligibility forms.",
    },
    samples:
      process.env.NODE_ENV === "development"
        ? {
            Overview:
              "A fictional form moves from draft to validation and review.",
            Responsibilities:
              "Example scope includes grouping fields and writing guidance for incomplete entries.",
            Technologies: ["TypeScript", "React", "HTML forms"],
            Engineering:
              "A demo form flags missing fields and links the review summary to each correction.",
          }
        : undefined,
  },
  {
    id: "reports-dashboard",
    title: "Reports Dashboard",
    category: "Professional",
    status: "Confidential",
    draft: true,
    details: { Overview: "A confidential reporting dashboard." },
    samples:
      process.env.NODE_ENV === "development"
        ? {
            Overview:
              "Filters narrow an illustrative report to a period and category.",
            Responsibilities:
              "Example scope includes arranging filters and designing readable summary tables.",
            Technologies: ["TypeScript", "React", "SQL"],
            Engineering:
              "A sample query groups fictional entries by category before presenting a summary.",
          }
        : undefined,
  },
  {
    id: "workout-journal",
    title: "Workout Journal",
    category: "Personal",
    status: "Unconfirmed",
    draft: true,
    details: { Overview: "A personal software project." },
    samples:
      process.env.NODE_ENV === "development"
        ? {
            Overview:
              "Log a workout and revisit past training sessions in a journal.",
            Responsibilities:
              "Example scope includes designing the session editor and history view.",
            Technologies: ["TypeScript", "React", "IndexedDB"],
            Engineering:
              "A mock session groups exercises into sets and preserves their order during edits.",
          }
        : undefined,
  },
  {
    id: "red-tide",
    title: "Red Tide",
    category: "Personal",
    status: "In progress",
    draft: true,
    details: {
      Overview:
        "A personal menstrual cycle tracking app with a mobile-first interface.",
      Technologies: ["TypeScript", "Next.js", "NestJS", "PostgreSQL"],
    },
    samples:
      process.env.NODE_ENV === "development"
        ? {
            Overview: "A calendar shows an illustrative cycle at a glance.",
            Responsibilities:
              "Example scope includes prototyping touch interactions for calendar navigation.",
            Technologies:
              "An illustrative date picker uses native browser date inputs.",
            Engineering:
              "In a prototype, calendar entries use local dates to avoid shifts across time zones.",
          }
        : undefined,
  },
];

export function resolveProject(id?: string) {
  const key =
    id === "workforce-platform-operations" || id === "workforce"
      ? "workforce-operations-platform"
      : id;
  return projects.find((project) => project.id === key);
}
