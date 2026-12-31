import { FiArrowUpRight } from "react-icons/fi";
import educationData from "../data/education.js";
import Card from "./sub-components/Card";
import Heading from "./sub-components/Heading";
import Reveal from "./sub-components/Reveal";

const Education = () => (
  <section id="education" className="py-14 lg:py-20">
    <div className="shell">
      <Heading title="Education" />
      <div className="grid gap-4 lg:grid-cols-3">
        {educationData.map((edu, i) => (
          <Reveal key={edu.id} delay={i * 0.08}>
            <Card className="h-full">
              <a href={edu.website} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col p-6 sm:p-7">
                <span className="flex items-start justify-between">
                  <img src={edu.logo} alt="" loading="lazy" className="size-16 rounded-2xl bg-white object-contain p-1" />
                  <FiArrowUpRight className="text-2xl text-mist transition-colors group-hover:text-lilac" />
                </span>
                <span className="mt-6 font-medium text-lilac">{edu.duration}</span>
                <h3 className="mt-1.5 text-2xl">{edu.degree}</h3>
                <span className="mt-2 text-mist">{edu.institution}</span>
              </a>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
