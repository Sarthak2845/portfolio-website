import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skill from "./components/Skill";
import Education from "./components/Education";
import Contact from "./components/Contact";

const App = () => (
  <MotionConfig reducedMotion="user">
    <Navbar />
    <main>
      <Home />
      <About />
      <Experience />
      <Projects />
      <Skill />
      <Education />
      <Contact />
    </main>
  </MotionConfig>
);

export default App;
