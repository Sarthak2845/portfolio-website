import { FiCode, FiCpu, FiLayers, FiZap } from "react-icons/fi";
import Card from "./sub-components/Card";
import Reveal from "./sub-components/Reveal";

const facts = [
  { label: "Languages", icon: FiCode, text: "C++, Python, JavaScript and TypeScript" },
  { label: "Stack", icon: FiLayers, text: "React, Node.js and Next.js" },
  { label: "Focus", icon: FiCpu, text: "Full-stack development, AI/ML and computer vision" },
  { label: "Strengths", icon: FiZap, text: "Fast learner, problem solver and team player" },
];

const About = () => (
  <section id="about" className="py-14 lg:py-20">
    <Reveal className="shell grid gap-4 lg:grid-cols-2">
      <Card className="flex flex-col justify-center p-7 sm:p-10">
        <h2 className="text-3xl sm:text-4xl">Computer engineering student in Pune</h2>
        <p className="mt-5 text-lg leading-relaxed text-mist">
          I build intelligent, full-stack systems, one clean commit at a time. I’m studying
          for my B.E. at D.Y. Patil Institute of Technology, and I work as an Automation
          Intern at Bajaj Finserv Health.
        </p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        {facts.map((fact) => (
          <Card key={fact.label} className="p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-raised text-xl text-lilac">
              <fact.icon />
            </span>
            <h3 className="mt-5 text-xl">{fact.label}</h3>
            <p className="mt-1.5 text-mist">{fact.text}</p>
          </Card>
        ))}
      </div>
    </Reveal>
  </section>
);

export default About;
