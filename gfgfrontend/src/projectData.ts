export type ProjectDetail = {
  id: string;
  slug: string;
  name: string;
  status: number;
  stack: string[];
  description: string;
  commits: number;
  people: number;
  problem: string;
  build: string;
  outcome: string;
};

export const projectDetails: ProjectDetail[] = [
  {
    id: "001",
    slug: "geekstober-fest",
    name: "GEEKSTOBER FEST",
    status: 100,
    stack: ["REACT", "NODE", "MONGODB", "GITHUB"],
    description: "A month of guided open-source issues, reviews and maintainer sessions.",
    commits: 284,
    people: 37,
    problem:
      "New contributors often struggle to find approachable issues, understand maintainer expectations and move their first pull request through review.",
    build:
      "The chapter created a month-long contribution system with curated issues, weekly maintainer sessions, review checkpoints and public progress records.",
    outcome:
      "The program shipped a repeatable open-source pathway that helped chapter members move from their first issue to meaningful reviewed contributions.",
  },
  {
    id: "002",
    slug: "campus-api",
    name: "CAMPUS API",
    status: 82,
    stack: ["TYPESCRIPT", "POSTGRES", "DOCKER"],
    description: "A documented API for campus schedules, services and public data.",
    commits: 169,
    people: 18,
    problem:
      "Useful campus information is distributed across disconnected documents, notice boards and systems that are difficult for student builders to reuse.",
    build:
      "The team designed a typed, documented API with normalized campus records, containerized local development and contributor-ready issue workflows.",
    outcome:
      "The API now provides a dependable foundation for future chapter tools while the team completes remaining datasets and production hardening.",
  },
];
