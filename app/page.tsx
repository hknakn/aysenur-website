import { Header } from "@/components/ui/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Skills } from "@/components/sections/skills";
import { Certificates } from "@/components/sections/certificates";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-14">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Certificates />
        <Contact />
        <footer className="border-t py-8 text-center text-sm text-muted-foreground">
          © {2026} Ayşenur Akın
        </footer>
      </main>
    </>
  );
}
