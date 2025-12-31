import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import HomePage from "@/components/homePage";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <HomePage />
      <About/>
      <Skills/>
      <Experience/>
      <Contact/>
    </div>
  );
}
