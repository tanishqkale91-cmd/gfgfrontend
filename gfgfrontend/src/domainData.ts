import type { Builder } from "./App";
import memberOne from "./assets/team/member-1.jpg";
import memberTwo from "./assets/team/member-2.jpg";
import memberThree from "./assets/team/member-3.jpg";
import memberFour from "./assets/team/member-4.jpg";

export type DomainDetail = {
  slug: string;
  title: string;
  code: string;
  description: string;
  members: Builder[];
};

export const domainDetails: Record<string, DomainDetail> = {
  technical: {
    slug: "technical",
    title: "TECHNICAL",
    code: "TECH",
    description: "Builders shipping products, infrastructure, open source and intelligent systems.",
    members: [
      {
        name: "SHARDUL PATHAK",
        course: "CSE / 2ND YEAR",
        role: "OPEN SOURCE BUILDER",
        contributions: 37,
        level: "07",
        stack: "REACT / NODE / GITHUB",
        image: memberOne,
      },
      {
        name: "SARVESH HARDAS",
        course: "IT / 3RD YEAR",
        role: "BACKEND BUILDER",
        contributions: 32,
        level: "06",
        stack: "RUST / GO / LINUX",
        image: memberTwo,
      },
      {
        name: "VARAD RAUT",
        course: "AI / 3RD YEAR",
        role: "ML EXPLORER",
        contributions: 26,
        level: "05",
        stack: "PYTHON / PYTORCH / DATA",
        image: memberFour,
      },
    ],
  },
  graphics: {
    slug: "graphics",
    title: "GRAPHICS",
    code: "GFX",
    description: "Visual thinkers shaping identity, interfaces and every chapter touchpoint.",
    members: [
      {
        name: "NEHA IYER",
        course: "IT / 2ND YEAR",
        role: "DESIGN ENGINEER",
        contributions: 22,
        level: "04",
        stack: "FIGMA / REACT / MOTION",
        image: memberThree,
      },
      {
        name: "AARYA DESHMUKH",
        course: "CSE / 2ND YEAR",
        role: "VISUAL DESIGNER",
        contributions: 20,
        level: "04",
        stack: "FIGMA / BRAND / TYPE",
      },
      {
        name: "RIYA SEN",
        course: "DESIGN / 1ST YEAR",
        role: "GRAPHIC DESIGNER",
        contributions: 17,
        level: "03",
        stack: "ILLUSTRATOR / PS / CANVA",
      },
    ],
  },
  media: {
    slug: "media",
    title: "MEDIA",
    code: "MEDIA",
    description: "Storytellers documenting the people, process and energy behind every build.",
    members: [
      {
        name: "MEERA KULKARNI",
        course: "CSE / 2ND YEAR",
        role: "CONTENT PRODUCER",
        contributions: 24,
        level: "05",
        stack: "VIDEO / PHOTO / EDIT",
      },
      {
        name: "OM PATIL",
        course: "IT / 2ND YEAR",
        role: "VIDEO EDITOR",
        contributions: 19,
        level: "04",
        stack: "PREMIERE / AE / STORY",
      },
      {
        name: "SANA KHAN",
        course: "AI / 2ND YEAR",
        role: "TECHNICAL WRITER",
        contributions: 19,
        level: "04",
        stack: "BLOGS / DOCS / SOCIAL",
      },
    ],
  },
  "public-relation": {
    slug: "public-relation",
    title: "PUBLIC RELATION",
    code: "PR",
    description: "Connectors building partnerships, chapter visibility and community trust.",
    members: [
      {
        name: "ANANYA JOSHI",
        course: "CSE / 2ND YEAR",
        role: "PUBLIC RELATION LEAD",
        contributions: 28,
        level: "06",
        stack: "OUTREACH / PARTNERS / PRESS",
      },
      {
        name: "DEV MALHOTRA",
        course: "BBA / 2ND YEAR",
        role: "COMMUNITY OUTREACH",
        contributions: 21,
        level: "04",
        stack: "SOCIAL / CAMPUS / NETWORK",
      },
      {
        name: "ISHA NAIR",
        course: "IT / 1ST YEAR",
        role: "PARTNERSHIP BUILDER",
        contributions: 16,
        level: "03",
        stack: "EMAIL / EVENTS / RELATIONS",
      },
    ],
  },
  management: {
    slug: "management",
    title: "MANAGEMENT",
    code: "MGMT",
    description: "Operators aligning people, timelines and resources to keep the chapter moving.",
    members: [
      {
        name: "ARJUN RAO",
        course: "CSE / 3RD YEAR",
        role: "OPERATIONS LEAD",
        contributions: 21,
        level: "04",
        stack: "PLANNING / OPS / PEOPLE",
      },
      {
        name: "KAVYA SHAH",
        course: "BBA / 2ND YEAR",
        role: "EVENT MANAGER",
        contributions: 20,
        level: "04",
        stack: "EVENTS / BUDGET / LOGISTICS",
      },
      {
        name: "NIKHIL JAIN",
        course: "IT / 2ND YEAR",
        role: "PROGRAM COORDINATOR",
        contributions: 18,
        level: "03",
        stack: "ROADMAP / TEAMS / DELIVERY",
      },
    ],
  },
};
