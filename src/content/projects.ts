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
            text: "This enterprise platform brings employee scheduling, attendance, time tracking, task management and approvals into one place. Teams can track work in progress and review the results in operational reports.",
          },
          {
            text: "The platform routes requests through multiple approval steps based on each person’s role. Real-time notifications keep teams informed as work changes, and interactive dashboards let them explore the records behind each summary.",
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
      Technologies: {
        sections: [
          { title: "Frontend", text: "Next.js App Router, React, TypeScript" },
          {
            title: "UI and styling",
            text: "Tailwind CSS, shadcn/ui, Radix UI",
          },
          { title: "State management", text: "Zustand, React Context" },
          { title: "Forms and validation", text: "React Hook Form, Zod" },
          { title: "API calls and live updates", text: "Axios, Socket.IO" },
          { title: "Dates and time zones", text: "Moment Timezone, date-fns" },
          { title: "Data visualization", text: "Recharts" },
          { title: "Backend", text: "Node.js, NestJS, REST APIs" },
          { title: "Database", text: "PostgreSQL, TypeORM, SQL" },
          {
            title: "Caching and background jobs",
            text: "Redis, Bull, NestJS Schedule",
          },
          {
            title: "Testing",
            text: "Vitest, React Testing Library, Jest, Supertest",
          },
          {
            title: "Releases and monitoring",
            text: "Docker, Bitbucket Pipelines, Sentry",
          },
        ],
      },
      Engineering: {
        sections: [
          {
            title: "Shared frontend architecture",
            text: "I designed reusable React components and custom hooks so the team could share interface patterns across scheduling, attendance and task management. Shared services use Axios interceptors to handle API requests consistently across the Next.js application.",
          },
          {
            title: "Multi-step approvals and access control",
            text: "A decision in one workflow can change which actions are available in another. The interface accounts for both the current approval step and the user’s role. NestJS guards and CASL enforce permissions on the server.",
          },
          {
            title: "Live activity updates",
            text: "When one person updates an activity, others can see the change without refreshing their screens. NestJS gateways use Socket.IO to deliver activity updates and notifications to connected clients.",
          },
          {
            title: "Interactive reporting",
            text: "SQL joins and aggregations turn individual records into operational summaries. Teams can filter the data, compare trends in interactive charts built with Recharts and export reports.",
          },
          {
            title: "Form validation and data quality",
            text: "React Hook Form and Zod flag invalid entries in the browser. The NestJS API validates requests independently with class-validator. Time tracking also accounts for local time zones when calculating durations.",
          },
          {
            title: "Concurrent edits",
            text: "When several people update the same activity, TypeORM transactions keep related database changes together. PostgreSQL row locks make competing writes wait until the transaction holding the lock finishes.",
          },
          {
            title: "Scheduled work and retries",
            text: "NestJS Schedule runs recurring tasks. Bull queues jobs in Redis so workers can process them outside the API request, delay execution or retry a failed job.",
          },
          {
            title: "Regression testing and production support",
            text: "The team tests user interactions with Vitest and React Testing Library and checks API behavior with Jest and Supertest. I investigated production issues and helped coordinate releases, with Sentry providing error reports for troubleshooting.",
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
    title: "Red Tide — Menstrual Cycle & Wellness Tracker",
    shortTitle: "Red Tide",
    caption: "2026–Present",
    category: "Personal",
    status: "In progress",
    draft: false,
    details: {
      Overview: {
        sections: [
          {
            text: "Red Tide is a mobile-first journal for tracking menstrual cycles and daily well-being. People can record flow, symptoms, mood and sleep, then use the calendar to see how those observations change across cycles.",
          },
          {
            text: "Red Tide Together lets someone invite a trusted partner, preview exactly what the partner will see and share selected entries in a read-only view. They can pause sharing or revoke access at any time.",
          },
          {
            text: "The app installs on a phone’s home screen and syncs entries across devices. Users can set reminders, compare past cycles and choose which parts of their journal to include in a PDF report.",
          },
        ],
      },
      Responsibilities: {
        sections: [
          {
            title: "Sole author and developer",
            text: "I designed and built Red Tide independently. I chose the stack, designed the PostgreSQL schema and defined the API contract between the Next.js frontend and the NestJS backend.",
          },
          {
            title: "Daily check-ins and analytics",
            text: "I built the guided check-in, monthly and yearly calendars, and charts for cycle length, recurring symptoms and mood. I wrote the calculations that estimate the next period from the user’s history.",
          },
          {
            title: "Partner sharing and privacy",
            text: "I developed Red Tide Together, from invitations by link, code or QR code to sharing previews and permission checks. I also implemented authentication, personal data export, selective record deletion and account deletion.",
          },
          {
            title: "Mobile experience",
            text: "I built the installable web app, device registration and scheduled reminders. I designed a way for users to compare conflicting edits when they update the same journal entry on two devices.",
          },
          {
            title: "Testing and recovery",
            text: "I wrote unit, integration and end-to-end tests for the frontend and API. I also tested database recovery to check that restoring an older backup respects later decisions to revoke access.",
          },
        ],
      },
      Technologies: {
        sections: [
          { title: "Frontend", text: "Next.js 16, React 19, TypeScript" },
          { title: "UI and motion", text: "Tailwind CSS 4, Radix UI, Motion, Vaul" },
          { title: "Forms and validation", text: "React Hook Form, Zod" },
          { title: "State and data fetching", text: "TanStack Query, Zustand" },
          { title: "Charts and reports", text: "Recharts, custom React calendars, jsPDF" },
          { title: "Backend", text: "Node.js, NestJS 11, Express, REST" },
          { title: "API contracts", text: "OpenAPI 3.1, NestJS Swagger, Redocly CLI, Ajv" },
          { title: "Database", text: "PostgreSQL, Prisma ORM 6, SQL, JSONB" },
          { title: "Authentication", text: "Supabase Auth, Google OAuth, JWT, JOSE" },
          { title: "PWA and notifications", text: "Service workers, Web Push API, VAPID" },
          { title: "Automated testing", text: "Vitest, Playwright, Jest, Supertest" },
          { title: "Development environment", text: "Docker, Docker Compose, pnpm" },
        ],
      },
      Engineering: {
        sections: [
          {
            title: "Renewing consent after an edit",
            text: "Red Tide Together checks both the categories a partner can see and consent for each journal entry. If someone edits a shared symptom, the new value stays private until they approve sharing it again. A mood they shared in the same entry keeps its own permission.",
          },
          {
            title: "Resolving edits across devices",
            text: "Each save includes the version of the entry the user started editing. If another device has saved a newer version, the API rejects the stale update. The user can compare both versions, keep local edits or bring in newer values before saving again.",
          },
          {
            title: "Interpreting incomplete records",
            text: "A check-in marked symptom-free counts as an observation. A skipped question stays unknown. The charts show how much of each cycle was recorded, and the calendar distinguishes estimated period dates from recorded dates.",
          },
          {
            title: "Keeping private entries out of the offline cache",
            text: "The service worker handles app updates and leaves private journal responses out of its cache. The interface indicates when the device is offline. A separate demo mode stores only fictional entries locally.",
          },
          {
            title: "Scheduling reminders",
            text: "Background workers schedule check-ins and period reminders in the user’s time zone, respect quiet hours and track delivery across registered devices. Partner notifications also depend on current sharing permissions.",
          },
          {
            title: "Building reports on the device",
            text: "Users select a date range and choose among seven report sections. The browser generates the PDF with jsPDF, so someone can include cycle statistics and symptom patterns while leaving out personal notes.",
          },
          {
            title: "Preserving revocations during recovery",
            text: "An older backup can contain a partner connection that the user has since revoked. The recovery process reconciles sharing permissions before restoring access, and automated tests exercise that scenario.",
          },
          {
            title: "Keeping the frontend and API in sync",
            text: "The two repositories maintain matching OpenAPI definitions for 22 REST operations. Redocly validates the contract, Supertest exercises the API and Playwright tests the browser against the running backend.",
          },
        ],
      },
    },
  },
  {
    id: "metierpick",
    title: profile.capstoneName,
    caption: profile.capstoneCaption,
    category: "Personal",
    status: "Released",
    draft: false,
    demo: profile.capstoneUrl,
    gallery: [
      {
        title: "Enrollment map",
        alt: "Map of Mindanao with provinces shaded by historical enrollment in Social Studies.",
        desktop: "/projects/metierpick/desktop-map.jpg",
        mobile: "/projects/metierpick/mobile-map.jpg",
      },
      {
        title: "Student assessment",
        alt: "Assessment questions with a five-point scale from Never to Always.",
        desktop: "/projects/metierpick/desktop-assessment.jpg",
        mobile: "/projects/metierpick/mobile-assessment.jpg",
      },
      {
        title: "Suggested programs",
        alt: "Three recommended college programs and an interactive map of Mindanao.",
        desktop: "/projects/metierpick/desktop-results.jpg",
        mobile: "/projects/metierpick/mobile-results.jpg",
      },
      {
        title: "Program details",
        alt: "Social Science Education program description and a button to explore its enrollment map.",
        desktop: "/projects/metierpick/desktop-program.jpg",
        mobile: "/projects/metierpick/mobile-program.jpg",
      },
      {
        title: "Intelligence categories",
        alt: "Illustrated guide to the eight intelligence categories covered by the assessment.",
        desktop: "/projects/metierpick/desktop-traits.jpg",
        mobile: "/projects/metierpick/mobile-traits.jpg",
      },
    ],
    details: {
      Overview: {
        sections: [
          {
            text: "Metierpick helps students explore college programs that match their self-reported strengths. I led this undergraduate capstone project in 2022 and was its sole developer.",
          },
          {
            text: "Students answer 80 questions based on Howard Gardner’s theory of multiple intelligences. A decision tree ensemble uses their strongest categories to suggest programs.",
          },
          {
            text: "Students can select a recommendation to see how enrollment varied across Mindanao. The interactive map draws on historical records from the Philippine Commission on Higher Education (CHED).",
          },
          { title: "Capstone title", text: profile.capstone },
        ],
      },
      Responsibilities: {
        sections: [
          {
            title: profile.capstoneRole,
            text: "I chose the technology stack, designed the application architecture and implemented the full student experience, from the questionnaire to the recommendation dashboard and enrollment map.",
          },
          {
            title: "Assessment and recommendations",
            text: "I built the questionnaire, wrote the scoring and ranking logic and integrated the classifier that turns a student’s highest-rated attributes into a shortlist of college programs.",
          },
          {
            title: "Enrollment data and mapping",
            text: "I processed 1,739 historical CHED enrollment records and matched them to provincial boundaries. I built an interactive map so students could compare enrollment for each recommended program.",
          },
          {
            title: "Student accounts and results",
            text: "I implemented sign-in and assessment history with Firebase. I also built the dashboard where students can revisit their scores, compare categories and read about recommended programs.",
          },
        ],
      },
      Technologies: {
        sections: [
          { title: "Frontend", text: "JavaScript, React, Material UI" },
          { title: "State and routing", text: "Redux, React Router" },
          { title: "Assessment", text: "SurveyJS" },
          {
            title: "Machine learning",
            text: "Decision tree ensemble, information gain, entropy",
          },
          {
            title: "Interactive maps",
            text: "Leaflet, React Leaflet, GeoJSON, OpenStreetMap",
          },
          { title: "Charts", text: "Chart.js, react-chartjs-2" },
          {
            title: "Accounts and storage",
            text: "Firebase Authentication, Cloud Firestore",
          },
          { title: "Deployment", text: "GitHub Pages" },
        ],
      },
      Engineering: {
        sections: [
          {
            title: "From 80 answers to eight scores",
            text: "Ten questions contribute to each of eight intelligence categories. The scoring algorithm ranks all eight scores and passes the strongest attributes to the classifier. Students can compare all eight categories on their dashboard.",
          },
          {
            title: "Recommending college programs",
            text: "The browser runs an ensemble of 10 decision trees trained on 278 college program mappings. Each tree uses information gain to choose which attribute to split on. The application combines the predictions and applies filtering rules to produce a shortlist.",
          },
          {
            title: "Connecting recommendations to the map",
            text: "The assessment determines which programs appear on the shortlist. When a student picks one, Redux shares that selection with the map, which filters the historical CHED records by program.",
          },
          {
            title: "Mapping enrollment across Mindanao",
            text: "I matched enrollment records from six regions to 27 provincial map features in GeoJSON. React Leaflet draws the boundaries over OpenStreetMap tiles and shades each area according to enrollment in the selected program.",
          },
          {
            title: "Revisiting past assessments",
            text: "Firebase Authentication identifies the signed-in student. Cloud Firestore stores each assessment and supports filtered, ordered queries so students can reopen earlier results and review the category breakdown in Chart.js.",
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
