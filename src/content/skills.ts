export const disciplines = [
  { name: "Languages", icon: "code", tools: ["JavaScript", "TypeScript"] },
  {
    name: "Frontend",
    icon: "window",
    tools: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Mantine UI"],
  },
  {
    name: "Backend",
    icon: "server",
    tools: ["Node.js", "Express.js", "NestJS", "REST API development"],
  },
  {
    name: "Data",
    icon: "data",
    tools: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Firebase"],
  },
  { name: "UI/UX", icon: "pen", tools: ["Figma", "Adobe XD"] },
  {
    name: "Collaboration",
    heading: "Development & collaboration",
    icon: "branch",
    tools: ["Git", "GitHub", "GitLab", "Bitbucket", "Jira", "Notion"],
  },
  {
    name: "AI",
    heading: "AI-assisted development",
    icon: "ai",
    tools: [
      "Claude",
      "OpenAI Codex",
      "Prompt design",
      "Code review",
      "Debugging",
      "Test generation",
    ],
  },
  {
    name: "Learning",
    heading: "Continuously improving",
    icon: "book",
    tools: ["Docker", "DevOps", "CI/CD pipelines", "Architectural Design"],
  },
] as const;
