export type HackathonMode = "Online" | "Offline" | "Hybrid";

export interface Hackathon {
  title: string;
  organiser: string;
  deadline: string;
  type: HackathonMode;
  link: string;
  prizePool?: string;
}

export const december2026Hackathons: Hackathon[] = [];

export async function loadHackathons(): Promise<Hackathon[]> {
  return december2026Hackathons;
}
