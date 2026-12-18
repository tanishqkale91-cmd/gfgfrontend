import { Navigate, createBrowserRouter } from "react-router";
import HomePage from "../App";
import DomainPage from "../DomainPage";
import EventPage from "../EventPage";
import EventsPage from "../EventsPage";
import HackathonCalendarPage from "../HackathonCalendarPage";
import ProjectPage from "../ProjectPage";
import { domainDetails } from "../domainData";
import { eventDetails } from "../eventData";
import { projectDetails } from "../projectData";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/events",
    Component: EventsPage,
  },
  {
    // ROUTE: /events/hackathon-calendar — Mounted under /events in the main site router.
    path: "/events/hackathon-calendar",
    Component: HackathonCalendarPage,
  },
  ...Object.values(domainDetails).map((domain) => ({
    path: `/domains/${domain.slug}`,
    element: <DomainPage domain={domain} />,
  })),
  ...eventDetails
    .filter((event) => event.slug !== "hackathon-calendar")
    .map((event) => ({
      path: `/events/${event.slug}`,
      element: <EventPage event={event} index={eventDetails.indexOf(event)} />,
    })),
  ...projectDetails.map((project) => ({
    path: `/builds/${project.slug}`,
    element: <ProjectPage project={project} />,
  })),
  {
    path: "*",
    element: <Navigate replace to="/" />,
  },
]);
