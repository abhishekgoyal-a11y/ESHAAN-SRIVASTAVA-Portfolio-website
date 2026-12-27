import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://eshaan-srivastava.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Eshaan Srivastava | Senior SDET | Playwright · Tosca · SAP SuccessFactors",
    template: "%s | Eshaan Srivastava",
  },
  description:
    "Portfolio of Eshaan Srivastava — Senior SDET with 5 years engineering test automation frameworks and CI/CD quality gates for enterprise SAP SuccessFactors releases at Volkswagen Group Digital Solutions. Expert in Tosca, Playwright, Selenium, Java, TypeScript, SQL, Jenkins, and AI-assisted testing.",
  keywords: [
    "Eshaan Srivastava",
    "Senior SDET",
    "Software Engineer in Test",
    "Test Automation Lead",
    "Tricentis Tosca",
    "Playwright",
    "Selenium WebDriver",
    "pytest",
    "Maven",
    "Java",
    "TypeScript",
    "SQL",
    "Python",
    "REST API Testing",
    "Postman",
    "Integration Testing",
    "Microservices Testing",
    "SAP SuccessFactors",
    "Jenkins",
    "CI/CD",
    "Quality Gates",
    "Build Pipelines",
    "Power BI",
    "JIRA JQL",
    "Xray",
    "Root Cause Analysis",
    "Defect Triage",
    "AI-Assisted Testing",
    "AI-Supported Triage",
    "Shift-Left Testing",
    "Risk-Based Testing",
    "SAFe",
    "Agile Scrum",
    "STLC",
    "SDLC",
    "Volkswagen",
    "Gurugram",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Eshaan Srivastava | Senior SDET | Playwright · Tosca · SAP SuccessFactors",
    description:
      "Portfolio of Eshaan Srivastava — 5 years in SDET, CI/CD quality gates, Tosca enterprise automation, microservices testing, and AI-supported triage.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Eshaan Srivastava | Senior SDET",
    description:
      "Enterprise SDET — Tosca, Playwright, CI/CD quality gates, and AI-assisted QA.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Senior SDET / Test Automation Lead",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gurugram",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Volkswagen Group Digital Solutions",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Chandigarh University",
  },
  knowsAbout: [
    "SDET",
    "Test Automation Framework",
    "Tricentis Tosca",
    "Playwright",
    "Selenium WebDriver",
    "REST API Testing",
    "Microservices Testing",
    "Integration Testing",
    "Jenkins CI/CD",
    "Quality Gates",
    "Shift-Left Testing",
    "Risk-Based Testing",
    "Power BI",
    "JIRA Xray",
    "Root Cause Analysis",
    "AI-Assisted Testing",
    "SAP SuccessFactors",
    "SAFe",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
