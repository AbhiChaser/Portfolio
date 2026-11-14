import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Syne } from "next/font/google";
import "@/styles/globals.scss";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetMono = JetBrains_Mono({
  variable: "--font-jet-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Abhinav Raj — AI/ML Engineer · Game Developer · Portfolio",
  description:
    "Personal portfolio of Abhinav Raj — aspiring AI/ML engineer, information technology undergraduate at Bharati Vidyapeeth Pune, game developer, and builder of predictive machine learning systems.",
  keywords: [
    "Abhinav Raj",
    "AI ML Engineer",
    "Machine Learning Portfolio",
    "Game Developer",
    "Unity Developer",
    "Python Developer",
    "Scikit-learn",
    "Deep Learning",
    "Bharati Vidyapeeth",
    "Information Technology",
  ],
  authors: [{ name: "Abhinav Raj" }],
  creator: "Abhinav Raj",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Abhinav Raj — Building Intelligence. Creating Worlds.",
    description:
      "Aspiring AI/ML Engineer & Game Developer. Explore my machine learning projects, deep learning explorations, and Unity 3D game prototypes.",
    siteName: "Abhinav Raj Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhinav Raj — AI/ML Engineer · Game Developer",
    description:
      "Personal developer portfolio featuring machine learning systems, data science pipelines, and a dark fantasy Unity game prototype.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${jetMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Abhinav Raj",
              url: "https://abhinavraj.dev",
              jobTitle: "Aspiring AI/ML Engineer",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Bharati Vidyapeeth (Deemed to be University), College of Engineering, Pune",
              },
              knowsAbout: [
                "Machine Learning",
                "Deep Learning",
                "Python",
                "Scikit-learn",
                "Unity",
                "Game Development",
              ],
              sameAs: [
                "https://github.com/AbhiChaser",
                "https://www.linkedin.com/in/abhinav-raj-1ab063373/",
              ],
            }),
          }}
        />
      </head>
      <body>
        <div className="noise-overlay" />
        <div className="ambient-glow-mesh" />
        {children}
      </body>
    </html>
  );
}
