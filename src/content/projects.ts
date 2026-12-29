import { profile } from "./profile";

// Native image elements and full-size links need the same prefix as Next's assets.
export function projectAsset(path: string) {
  return path.startsWith("/")
    ? (process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "") + path
    : path;
}

export const topics = [
  "Overview",
  "Responsibilities",
  "Technologies",
  "Engineering",
] as const;
export type Topic = (typeof topics)[number];
type ProjectCopy = { sections: { title?: string; text: string }[] };
type Details = Partial<Record<Topic, string | string[] | ProjectCopy>>;
type RecordBase = {
  id: string;
  title: string;
  shortTitle?: string;
  caption: string;
  draft: boolean;
  details: Details;
  samples?: Partial<Record<Topic, string | string[]>>;
};
type Professional = RecordBase & {
  category: "Professional";
  status: "Confidential";
  media?: never;
  gallery?: never;
  demo?: never;
};
export type ScreenshotPair = {
  title: string;
  alt: string;
  desktop: string;
  mobile: string;
};
export type Personal = RecordBase & {
  category: "Personal";
  status: "In progress" | "Unconfirmed" | "Released";
  gallery?: ScreenshotPair[];
  media?: { src: string; alt: string };
  demo?: `https://${string}`;
};
export type Project = Professional | Personal;
export const projects: Project[] = [
  {
    id: "workforce-operations-platform",
    title: "Workforce Platform Operations",
    caption: "2024–Present",
    category: "Professional",
    status: "Confidential",
    draft: false,
    details: {
      Overview: {
        sections: [
          {
            text: "This enterprise workforce management platform brings scheduling, attendance, time tracking, tasks and approvals into one place. Teams can follow a shift from the initial schedule through to the hours recorded in operational reports.",
          },
          {
            text: "A shift can cross midnight, span time zones or receive updates from several people at once. The platform keeps those changes in sync, routes approvals by role and notifies people in real time. Interactive dashboards help teams explore the results.",
          },
        ],
      },
      Responsibilities: {
        sections: [
          {
            title: "Frontend leadership",
            text: "I led frontend development and took ownership of the application architecture. I chose the frontend stack, set coding standards and made technical decisions about how the team would implement new features.",
          },
          {
            title: "Requirements and planning",
            text: "I worked directly with stakeholders to understand their business requirements, translate them into technical specifications and coordinate implementation across the frontend team.",
          },
          {
            title: "Shared components and team development",
            text: "I designed reusable components, custom hooks and shared services so developers could use the same patterns across modules. I also reviewed code, mentored developers and introduced improvements to our engineering process.",
          },
          {
            title: "Production support and releases",
            text: "I investigated and fixed production issues and helped manage deployments and releases. When a change extended beyond the frontend, I occasionally contributed to backend APIs, database queries and business logic.",
          },
        ],
      },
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
      Engineering: {
        sections: [
          {
            title: "Scheduling across time zones",
            text: "An overnight shift starts on one date and ends on the next. Scheduling and time tracking account for the local time zone and the change of date when calculating how long an employee worked.",
          },
          {
            title: "Multi-step approvals",
            text: "The interface uses each person’s permissions and the current approval step to determine which actions to show. Decisions in one workflow can affect what happens next in a related workflow.",
          },
          {
            title: "Real-time updates",
            text: "Socket.IO delivers event-driven notifications and keeps activity changes in sync across open sessions. People can see updates as they happen without refreshing the page.",
          },
          {
            title: "Concurrent activity and background jobs",
            text: "PostgreSQL transactions and concurrency controls keep records consistent when several people update the same activity. The backend caches frequently used data and processes asynchronous jobs in the background.",
          },
          {
            title: "Interactive reporting",
            text: "Teams use advanced filters to narrow down operational data, explore trends in interactive dashboard charts and generate reports.",
          },
          {
            title: "Frontend architecture",
            text: "Reusable React components provide a common UI across the Next.js application. Custom hooks share stateful behavior between screens, and application services centralize communication with the NestJS APIs.",
          },
          {
            title: "Testing and monitoring",
            text: "The team combines automated frontend and backend tests with structured input validation and code reviews. Error monitoring helps developers investigate issues that surface in production.",
          },
        ],
      },
    },
  },
  {
    id: "dental-benefits-intake",
    title: "Dental Benefits Intake",
    caption: "2023–2024",
    category: "Professional",
    status: "Confidential",
    draft: true,
    details: {
      Overview:
        "A confidential tool for collecting information to check dental coverage.",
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
    id: "reporting-interface",
    title: "Reporting Interface",
    caption: "2022–2023",
    category: "Professional",
    status: "Confidential",
    draft: true,
    details: { Overview: "A confidential tool for viewing reports." },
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
    id: "cadence",
    title: "Cadence — Personal Fitness Journal",
    shortTitle: "Cadence",
    caption: "2026",
    category: "Personal",
    status: "Released",
    draft: false,
    demo: "https://emom-app.vercel.app/",
    gallery: [
      {
        title: "Training overview",
        alt: "Monthly training totals, daily minutes and a breakdown by muscle group.",
        desktop: "/projects/cadence/desktop-overview.jpg",
        mobile: "/projects/cadence/mobile-overview.jpg",
      },
      {
        title: "Log a workout",
        alt: "Workout form with muscle group selection, date, duration and optional notes.",
        desktop: "/projects/cadence/desktop-log.jpg",
        mobile: "/projects/cadence/mobile-log.jpg",
      },
      {
        title: "Muscle group trends",
        alt: "Weekly training minutes and training days for a selected muscle group over 90 days.",
        desktop: "/projects/cadence/desktop-muscles.jpg",
        mobile: "/projects/cadence/mobile-muscles.jpg",
      },
      {
        title: "Activity heatmap",
        alt: "The last training date for each muscle group and a calendar shaded by daily activity.",
        desktop: "/projects/cadence/desktop-activity.jpg",
        mobile: "/projects/cadence/mobile-activity.jpg",
      },
    ],
    details: {
      Overview: {
        sections: [
          {
            text: "Cadence is a personal fitness journal for tracking workouts and spotting patterns over time. Each entry records a muscle group, date and duration. The dashboard shows how often you train, how much time you spend and which muscle groups you work most.",
          },
          {
            text: "A calendar heatmap makes gaps and streaks easy to see. Weekly charts and comparisons with earlier periods show how your routine changes, even when you log several sessions on the same day.",
          },
        ],
      },
      Responsibilities: {
        sections: [
          {
            title: "Product and architecture",
            text: "I designed and built Cadence independently, from the initial concept and interface to the backend and database. I chose the stack, defined the application architecture and set development conventions.",
          },
          {
            title: "Responsive experience",
            text: "I built reusable components and navigation that adapts from a desktop sidebar to a mobile tab bar. I added light and dark themes that remember each user’s preference.",
          },
          {
            title: "Training analytics",
            text: "I wrote the calculations for training frequency, total duration, muscle group distribution and historical comparisons. I built the interactive heatmap and charts that present those results.",
          },
          {
            title: "Accounts and storage",
            text: "I implemented authentication, session management, server-side validation and per-account data access. I designed the relational schema, managed migrations and wrote utilities to transform historical workout data.",
          },
          {
            title: "Testing",
            text: "I wrote automated tests for the calculations, including repeated entries, empty histories, leap years and workouts at calendar boundaries.",
          },
        ],
      },
      Technologies: {
        sections: [
          { title: "Frontend", text: "Next.js, React, TypeScript" },
          {
            title: "UI and styling",
            text: "Tailwind CSS, HeroUI, Lucide React",
          },
          { title: "Visualization", text: "Recharts, custom activity heatmap" },
          { title: "Backend", text: "Node.js, Next.js Server Actions" },
          { title: "Database", text: "PostgreSQL, Prisma" },
          { title: "Authentication", text: "Auth.js, Argon2" },
          { title: "Validation", text: "Zod" },
          { title: "Testing", text: "Node.js Test Runner, Node.js Assert" },
          { title: "Development tools", text: "ESLint, Turbopack, npm" },
        ],
      },
      Engineering: {
        sections: [
          {
            title: "Counting workouts and training days",
            text: "Two workouts on the same day contribute both durations but count as one training day. Shared TypeScript utilities apply that distinction to totals, rolling comparisons and historical trends.",
          },
          {
            title: "Activity calendar and charts",
            text: "The custom heatmap groups workouts by day, shades each cell by intensity and reveals details in a tooltip. Responsive Recharts visualizations compare training time and frequency across muscle groups and reporting periods.",
          },
          {
            title: "Server rendering and updates",
            text: "The Next.js App Router and React Server Components load data through a shared server-side layer. Filters live in the URL, repeated calculations are memoized, and Server Actions revalidate affected views after changes.",
          },
          {
            title: "Account privacy",
            text: "Auth.js manages sessions, Argon2 hashes passwords and Zod validates inputs on the server. The application rate-limits requests and scopes database operations to the signed-in account.",
          },
          {
            title: "Relational data",
            text: "Prisma models the relationships between accounts and workouts in PostgreSQL. Composite indexes support queries, and versioned migrations track schema changes.",
          },
          {
            title: "Calendar edge cases",
            text: "Unit tests check how totals and comparisons behave when a period has no entries, includes February 29 or crosses a month or year boundary.",
          },
        ],
      },
    },
  },
  {
    id: "red-tide",
    title: "Red Tide",
    caption: "2026–Present",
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
  {
    id: "metierpick",
    title: "Metierpick",
    caption: "2022 · Capstone",
    category: "Personal",
    status: "Unconfirmed",
    draft: false,
    demo: profile.capstoneUrl,
    details: {
      Overview: {
        sections: [
          {
            text: "Metierpick helps secondary school students explore career paths based on their strengths in areas such as language, mathematics and visualization.",
          },
          { title: "Capstone title", text: profile.capstone },
        ],
      },
      Engineering: {
        sections: [
          {
            title: "Career recommendations",
            text: "A decision tree uses students’ responses to identify their strongest attributes and suggest career paths to consider.",
          },
          {
            title: "Enrollment map",
            text: "The interactive map groups enrollment by location and college program. Students can compare how many people in different areas enrolled in programs related to their suggested careers.",
          },
        ],
      },
    },
  },
];

export function resolveProject(id?: string) {
  if (id === "workout-journal") id = "cadence";
  const key =
    id === "workforce-platform-operations" || id === "workforce"
      ? "workforce-operations-platform"
      : id;
  return projects.find((project) => project.id === key);
}
