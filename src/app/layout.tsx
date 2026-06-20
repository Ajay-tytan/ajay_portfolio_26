import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Ajay Kumar Josyula | Full Stack Developer",
  description:
    "Full Stack Developer with 4+ years of experience in React.js, React Native, Next.js, Node.js, and .NET. Available for freelance projects and full-time roles.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "React Native",
    "Next.js",
    "Node.js",
    "Ajay Kumar Josyula",
    "Portfolio",
  ],
  authors: [{ name: "Ajay Kumar Josyula" }],
  openGraph: {
    title: "Ajay Kumar Josyula | Full Stack Developer",
    description:
      "Full Stack Developer with 4+ years of experience in React, React Native, Next.js, Node.js, and .NET.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
