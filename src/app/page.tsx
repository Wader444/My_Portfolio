import { Cursor, ScrollProgress, Intro } from "@/components/portfolio/fx";
import { Nav, Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Record } from "@/components/portfolio/record";
import { Projects } from "@/components/portfolio/projects";
import { Skills, Journey } from "@/components/portfolio/skills";
import { Contact } from "@/components/portfolio/contact";

export default function Home() {
  return (
    <div className="grain min-h-screen flex flex-col bg-background text-foreground">
      <Intro />
      <Cursor />
      <ScrollProgress />
      <Nav />

      <main className="flex-1">
        <Hero />
        <About />
        <Record />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}
