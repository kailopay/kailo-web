import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";

import { DashboardProviders } from "@/components/dashboard/providers";

import "@/app/dashboard.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${jakarta.variable} ${geistMono.variable} ${jakarta.className} dashboard-app min-h-screen`}
    >
      <DashboardProviders>{children}</DashboardProviders>
    </div>
  );
}
