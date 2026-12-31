
import "./globals.css";
import "@/styles/home.css";
import "@/styles/layout.css";
import "@/styles/animations.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://illinoisengineeringdesign.com"),

  title: {
    default: "Illinois Engineering Design | Architectural & Engineering Solutions",
    template: "%s | Illinois Engineering Design",
  },

  description:
    "Illinois Engineering Design provides professional architectural design, engineering solutions, CAD drafting, BIM modeling, and technical documentation.",

  keywords: [
    "Illinois Engineering Design",
    "Architectural Design",
    "Structural Engineering",
    "Civil Engineering",
    "CAD Drafting",
    "BIM Modeling",
    "Engineering Design Services",
  ],

  openGraph: {
    title: "Illinois Engineering Design",
    description:
      "Professional architectural and engineering design solutions.",
    url: "https://illinoisengineeringdesign.com",
    siteName: "Illinois Engineering Design",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
