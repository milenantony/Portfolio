import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
import { CurrentlyLearning } from "@/components/sections/CurrentlyLearning";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <CurrentlyLearning />
      <GitHubActivity />
      <Blog />
      <Contact />
    </>
  );
}
