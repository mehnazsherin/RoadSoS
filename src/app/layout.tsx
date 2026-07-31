import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Smart RoadSOS - IoT Intelligent Road Stud Network",
  description:
    "Smart RoadSOS automatically detects road accidents using IoT-enabled smart road studs and instantly alerts emergency responders through a cluster-connected gateway network.",
  keywords: [
    "Smart RoadSOS",
    "IoT Accident Detection",
    "Smart Road Studs",
    "Smart City",
    "Emergency Response System",
    "LoRa Mesh",
    "Golden Hour Response",
  ],
  authors: [{ name: "Smart RoadSOS Engineering Team" }],
  openGraph: {
    title: "Smart RoadSOS - IoT Intelligent Road Stud Network",
    description:
      "IoT-based intelligent road studs for automatic accident detection, LoRa gateway clustering, and real-time emergency dispatching.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-900 antialiased selection:bg-teal-100 selection:text-teal-900">
        {children}
        <Toaster position="top-right" richColors toastOptions={{
          style: {
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #D9F3F1',
            color: '#0F172A',
          }
        }} />
      </body>
    </html>
  );
}
