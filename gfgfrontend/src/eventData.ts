import blogsImage from "./assets/events/blogs.jpg";
import hackathonImage from "./assets/events/hackathon-calendar.jpg";
import upcomingImage from "./assets/events/upcoming-event.jpg";

export type EventDetail = {
  slug: string;
  date: string;
  month: string;
  title: string;
  type: string;
  meta: string;
  overview: string;
  cta: string;
  stamp: string;
  tone: string;
  dateTime: string;
  location: string;
  registration: string;
  status: "OPEN" | "CLOSED";
  image: string;
};

export const eventDetails: EventDetail[] = [
  {
    slug: "upcoming-event",
    date: "02",
    month: "DEC",
    title: "UPCOMING\nEVENT",
    type: "NEXT CHAPTER SESSION",
    meta: "DETAILS / VENUE / REGISTRATION",
    overview:
      "Everything you need for the chapter's next workshop, meetup or build session. Join builders from across campus for a focused day of practical learning, collaborative problem-solving and project shipping.",
    cta: "VIEW EVENT",
    stamp: "REGISTRATION OPEN",
    tone: "paper",
    dateTime: "02 DEC 2025 / 11:00 AM",
    location: "INNOVATION LAB / CAMPUS",
    registration: "128 BUILDERS",
    status: "OPEN",
    image: upcomingImage,
  },
  {
    slug: "hackathon-calendar",
    date: "15",
    month: "NOV",
    title: "HACKATHON\nCALENDAR",
    type: "DATES. DEADLINES. REGISTRATIONS.",
    meta: "12 HACKATHONS / ONE CALENDAR",
    overview:
      "A maintained list of hackathons, deadlines and registration links. The chapter brings teams together to review briefs, find collaborators, prepare submissions and move from first commit to final demo.",
    cta: "VIEW CALENDAR",
    stamp: "DEADLINE TRACKER",
    tone: "green",
    dateTime: "15 NOV 2025 / 09:00 AM",
    location: "MAIN AUDITORIUM / CAMPUS",
    registration: "240 BUILDERS",
    status: "OPEN",
    image: hackathonImage,
  },
  {
    slug: "blogs",
    date: "20",
    month: "DEC",
    title: "BLOGS",
    type: "NOTES FROM OUR BUILDERS",
    meta: "TUTORIALS / PROJECTS / OPINIONS",
    overview:
      "Technical notes, project breakdowns and lessons written by chapter members. This editorial session helps builders turn experiments, failures and shipped work into useful stories for the wider developer community.",
    cta: "READ BLOGS",
    stamp: "LATEST WRITING",
    tone: "dark",
    dateTime: "20 DEC 2025 / 05:00 PM",
    location: "MEDIA LAB / ONLINE",
    registration: "64 WRITERS",
    status: "OPEN",
    image: blogsImage,
  },
];
