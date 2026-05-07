import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Message Scheduler – Schedule Messages Across Timezones",
  description: "Bot that schedules and sends Discord messages at optimal times for global team communication."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eb43c17d-9417-4fdd-a850-5dd31f722c2d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
