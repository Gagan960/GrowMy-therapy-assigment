import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds, PsyD | Trauma & Anxiety Therapist in Santa Monica, CA",
  description:
    "Evidence-based therapy for anxiety, trauma, burnout, and perfectionism in Santa Monica, California. In-person and secure telehealth sessions available throughout California. Licensed clinical psychologist specializing in trauma, EMDR, CBT, and somatic therapy.",
  keywords:
    "therapist Santa Monica, anxiety therapy, trauma therapist Santa Monica, EMDR therapist California, burnout therapy, perfectionism therapy, anxiety therapy California, clinical psychologist, telehealth therapy California",
  authors: [{ name: "Dr. Maya Reynolds, PsyD" }],
  robots: {
    index: true,
    follow: true,
  },
  creator: "Dr. Maya Reynolds",
  openGraph: {
    title: "Dr. Maya Reynolds, PsyD | Trauma & Anxiety Therapist in Santa Monica",
    description:
      "Safe, evidence-based therapy for adults struggling with anxiety, trauma, burnout, and perfectionism. EMDR, CBT, somatic techniques.",
    type: "website",
    locale: "en_US",
    url: "https://drmayareynolds.com",
    siteName: "Dr. Maya Reynolds Therapy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Maya Reynolds | Trauma & Anxiety Therapist",
    description:
      "Safe, evidence-based therapy in Santa Monica and throughout California.",
  },
  alternates: {
    canonical: "https://drmayareynolds.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased bg-cream">
        {children}
      </body>
    </html>
  );
}
