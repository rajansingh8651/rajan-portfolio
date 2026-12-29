
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://rajan-portfolio.vercel.app"),

  title: {
    default: "Rajan Singh Rajput | Developer Portfolio",
    template: "%s | Rajan Singh Rajput",
  },

  description:
    "Explore the portfolio of Rajan Singh Rajput, a BCA student and aspiring software developer. Discover projects, technical skills, certifications, and learning journey.",

  applicationName: "Rajan Singh Rajput Portfolio",

  keywords: [
    "Rajan Singh Rajput",
    "Developer Portfolio",
    "BCA Student",
    "Python Developer",
    "Software Developer",
    "Machine Learning",
    "Web Development",
    "SkillPath AI",
  ],

  authors: [
    {
      name: "Rajan Singh Rajput",
      url: "https://linkedin.com/in/rajansingh8/",
    },
  ],

  creator: "Rajan Singh Rajput",

  openGraph: {
    title: "Rajan Singh Rajput | Developer Portfolio",
    description:
      "Explore my projects, technical skills, achievements, and journey in software development.",
    siteName: "Rajan Singh Rajput Portfolio",
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rajan Singh Rajput | Developer Portfolio",
    description:
      "BCA student and aspiring software developer. Explore my work and projects.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b14",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
