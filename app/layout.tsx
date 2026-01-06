import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Kundu Homoeo Hall",
  description: "Professional clinic appointment and consultation platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="min-h-screen pt-[50px] md:pt-[60px]">
          {children}
        </main>

        {/* Footer (optional later) */}
        <Footer />
      </body>
    </html>
  );
}
