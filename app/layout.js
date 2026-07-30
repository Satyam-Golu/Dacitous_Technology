import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Amaze Property Management Solutions | Premium Facility Services",
  description: "Amaze Property Management Solutions Pvt Ltd (AMAZE) is a premium Property Management division of Action Group, offering housekeeping, MEP, security, landscaping, pest control, and comprehensive integrated facility management solutions across South India.",
  keywords: "property management, facility management, housekeeping services, security services, technical services, MEP, pest control, Hyderabad, Cyberabad, Action Group",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} style={{ scrollBehavior: "smooth" }}>
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main style={{ flex: 1, paddingTop: "80px" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
