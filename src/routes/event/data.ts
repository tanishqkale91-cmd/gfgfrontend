export type EventDetail = {
  slug: string;
  title: string;
  type: string;
  meta: string;
  overview: string;
  dateTime: string;
  location: string;
  registration: string;
  status: "OPEN" | "CLOSED";
  image: string;
};

export const eventDetails: EventDetail[] = [
  {
    slug: "upcoming-event",
    title: "UPCOMING\nEVENT",
    type: "NEXT CHAPTER SESSION",
    meta: "DETAILS / VENUE / REGISTRATION",
    overview:
      "Everything you need for the chapter's next workshop, meetup or build session. Join builders from across campus for a focused day of practical learning, collaborative problem-solving and project shipping.",
    dateTime: "02 DEC 2025 / 11:00 AM",
    location: "INNOVATION LAB / CAMPUS",
    registration: "128 BUILDERS",
    status: "OPEN",
    image: "/assets/events/upcoming-event.jpg",
  },
  {
    slug: "hackathon-calendar",
    title: "HACKATHON\nCALENDAR",
    type: "DATES. DEADLINES. REGISTRATIONS.",
    meta: "12 HACKATHONS / ONE CALENDAR",
    overview:
      "A maintained list of hackathons, deadlines and registration links. The chapter brings teams together to review briefs, find collaborators, prepare submissions and move from first commit to final demo.",
    dateTime: "15 NOV 2025 / 09:00 AM",
    location: "MAIN AUDITORIUM / CAMPUS",
    registration: "240 BUILDERS",
    status: "OPEN",
    image: "/assets/events/hackathon-calendar.jpg",
  },
  {
    slug: "blogs",
    title: "BLOGS",
    type: "NOTES FROM OUR BUILDERS",
    meta: "TUTORIALS / PROJECTS / OPINIONS",
    overview:
      "Technical notes, project breakdowns and lessons written by chapter members. This editorial session helps builders turn experiments, failures and shipped work into useful stories for the wider developer community.",
    dateTime: "20 DEC 2025 / 05:00 PM",
    location: "MEDIA LAB / ONLINE",
    registration: "64 WRITERS",
    status: "OPEN",
    image: "/assets/events/blogs.jpg",
  },
];
