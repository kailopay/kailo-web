import { Archivo, Geist_Mono, Inter } from "next/font/google";

import { DashboardProviders } from "@/components/dashboard/providers";

import "@/app/dashboard.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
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
      className={`${inter.variable} ${archivo.variable} ${geistMono.variable} ${inter.className} dashboard-app min-h-screen`}
    >
      <DashboardProviders>{children}</DashboardProviders>
    </div>
  );
}
