import "./globals.css";
import RefreshRedirect from '@/components/RefreshRedirect'

export const metadata = {
  title: "Joshwa B | AIML Engineer & Full Stack Developer",
  description:
    "Portfolio of Joshwa B, a B.E. AIML engineering student and full-stack development enthusiast building AI-powered tools and web applications with Spring Boot, React, and modern REST APIs.",
  keywords: [
    "Joshwa B",
    "AIML Engineer",
    "Full Stack Developer",
    "Spring Boot",
    "React Developer",
    "Software Developer Portfolio",
  ],
  authors: [{ name: "Joshwa B" }],
  openGraph: {
    title: "Joshwa B | AIML Engineer & Full Stack Developer",
    description:
      "B.E. AIML student building full-stack applications and AI-powered tools. Explore projects, skills, and experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RefreshRedirect />
        {children}
        </body>
    </html>
  );
}