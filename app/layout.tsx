import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import { education, profile } from "@/lib/resume";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const display = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const text = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-text" });

const description =
  "Michael Cabrera builds and evaluates LLM agents and RAG systems. Selected work, experience and résumé.";

export const metadata: Metadata = {
  metadataBase: new URL(new URL(siteUrl).origin), // Next adds the base path itself
  title: { default: "Michael Cabrera, Senior AI Engineer", template: "%s | Michael Cabrera" },
  description,
  openGraph: { type: "website", title: "Michael Cabrera, Senior AI Engineer", description, url: siteUrl },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f2f6" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1320" },
  ],
};

// Sets the theme before first paint so the page never flashes.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"evening":"day")})()`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  address: { "@type": "PostalAddress", addressLocality: "Hopewell Junction", addressRegion: "NY" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="day" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
