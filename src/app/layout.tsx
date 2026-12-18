import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "GeeksforGeeks Campus Body RBU", description: "A community of builders." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
