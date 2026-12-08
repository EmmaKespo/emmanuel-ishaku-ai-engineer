// app/layout.tsx
import type { Metadata } from "next";
import Navbar from "@/components/navbar/navbar";
import "./globals.css"; // adjust path to match your existing Navbar
//import Footer from "./components/footer"; // adjust path to match your existing Footer
import Footer from "@/components/footer/footer"

export const metadata: Metadata = {
  title: "BuildWithEmma | Web Development & AI Automation",
  description:
    "Personal portfolio of Emma — full-stack web applications, SaaS platforms, and AI workflow automations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <Navbar />
        {/* <Footer /> */}
        <div className="flex-1">{children}</div>
        <Footer />
      
      </body>
    </html>
  );
}