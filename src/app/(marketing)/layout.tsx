import { Plus_Jakarta_Sans } from "next/font/google";

import { GoogleAuthPopupRoot } from "@/components/auth/google-auth-popup-root";

import "../globals.css";
import "../marketing/styles.css";
import "../marketing/landing.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${jakarta.variable} ${jakarta.className}`}>
      <GoogleAuthPopupRoot>{children}</GoogleAuthPopupRoot>
    </div>
  );
}
