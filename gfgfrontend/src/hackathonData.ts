export type HackathonMode = "Online" | "Offline" | "Hybrid";

export type Hackathon = {
  deadline: string;
  title: string;
  type: HackathonMode;
  organiser: string;
  prizePool: string;
  link: string;
};

// DATA SOURCE: Google Sheets CSV export — columns:
// Registration deadline date, Title, Type, Organised By, Price Pool, Link
const GOOGLE_SHEETS_CSV_URL = import.meta.env.VITE_HACKATHON_CALENDAR_CSV_URL ?? "";

const registrationDirectory = "https://unstop.com/hackathons";

export const december2026Hackathons: Hackathon[] = [
  {
    deadline: "2026-12-03",
    title: "CodeElitePune-HackWithPune",
    organiser: "HackWithPune",
    prizePool: "₹30,000",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-05",
    title: "Kiroween 2026",
    organiser: "Kiro",
    prizePool: "$1,000,000",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-08",
    title: "SLAY HACKS 2026",
    organiser: "cite & slayy",
    prizePool: "$4,500",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-09",
    title: "Reddit's Game of the Day Hackathon",
    organiser: "Reddit",
    prizePool: "$35,000",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-11",
    title: "Hack The Hardware",
    organiser: "SVPCET, Nagpur",
    prizePool: "₹70,000",
    type: "Offline",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-12",
    title: "Merry Shipmas Bengaluru: Christmas AI Hackathon",
    organiser: "NERDCONF",
    prizePool: "",
    type: "Hybrid",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-14",
    title: "AI Agent Development & Enhancement Hackathon",
    organiser: "Proton Solutions",
    prizePool: "",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-14",
    title: "Agentic Arena",
    organiser: "SVPCET, Nagpur",
    prizePool: "₹40,000",
    type: "Offline",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-16",
    title: "CodeUnited India - National Hackathon",
    organiser: "HackWithPune",
    prizePool: "₹30,000",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-19",
    title: "Junction 2027",
    organiser: "AID Nagpur",
    prizePool: "₹1,75,000",
    type: "Offline",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-20",
    title: "AWS Winter League 2026",
    organiser: "RGUKT",
    prizePool: "$10,000 USD",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-24",
    title: "TryHackingMe Hackathon",
    organiser: "BuildX",
    prizePool: "₹30,000",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-25",
    title: "CodePulse 48 - National Hackathon",
    organiser: "WeCodeCoders",
    prizePool: "₹30,000",
    type: "Online",
    link: registrationDirectory,
  },
  {
    deadline: "2026-12-26",
    title: "UNIVION: CHRONOS DE NOVO",
    organiser: "SIEEDS",
    prizePool: "",
    type: "Hybrid",
    link: registrationDirectory,
  },
];

function parseCsvRow(row: string) {
  const values: string[] = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < row.length; index += 1) {
    const character = row[index];
    if (character === '"') {
      if (quoted && row[index + 1] === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      values.push(value.trim());
      value = "";
    } else {
      value += character;
    }
  }

  values.push(value.trim());
  return values;
}

function normalizeMode(value: string): HackathonMode {
  const normalized = value.toLowerCase();
  if (normalized === "offline") return "Offline";
  if (normalized === "hybrid") return "Hybrid";
  return "Online";
}

function parseSheetCsv(csv: string): Hackathon[] {
  const [headerRow, ...rows] = csv.trim().split(/\r?\n/);
  if (!headerRow) return [];

  const headers = parseCsvRow(headerRow);
  const column = (name: string) => headers.indexOf(name);

  return rows
    .map(parseCsvRow)
    .map((values) => ({
      deadline: values[column("Registration deadline date")] ?? "",
      title: values[column("Title")] ?? "",
      type: normalizeMode(values[column("Type")] ?? ""),
      organiser: values[column("Organised By")] ?? "",
      prizePool: values[column("Price Pool")] ?? "",
      link: values[column("Link")] || registrationDirectory,
    }))
    .filter((event) => event.deadline && event.title);
}

export async function loadHackathons() {
  if (!GOOGLE_SHEETS_CSV_URL) return december2026Hackathons;

  try {
    const response = await fetch(GOOGLE_SHEETS_CSV_URL);
    if (!response.ok) throw new Error(`Sheet request failed: ${response.status}`);
    const events = parseSheetCsv(await response.text());
    return events.length ? events : december2026Hackathons;
  } catch {
    return december2026Hackathons;
  }
}
