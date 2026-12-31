import { FiCheck } from "react-icons/fi";
import experienceData from "../data/experience.js";
import Card from "./sub-components/Card";
import Heading from "./sub-components/Heading";
import Reveal from "./sub-components/Reveal";
import Tags from "./sub-components/Tags";

const Experience = () => (
  <section id="experience" className="py-14 lg:py-20">
    <div className="shell">
      <Heading title="Experience" />

      {experienceData.map((exp) => (
        <Reveal key={exp.id}>
          <Card className="grid gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="flex flex-wrap items-center gap-3 font-medium text-mist">
                {exp.duration}
                {exp.current && (
                  <span className="flex items-center gap-2 rounded-full bg-mint/12 px-3 py-1 text-sm text-mint">
                    <span className="size-2 rounded-full bg-mint" />
                    Working here now
                  </span>
                )}
              </p>
              <h3 className="mt-4 text-3xl sm:text-4xl">{exp.role}</h3>
              <p className="mt-2 text-xl font-medium text-lilac">{exp.company}</p>
              <p className="mt-6 text-lg leading-relaxed text-mist">{exp.description}</p>
              <Tags items={exp.tech} className="mt-7" />
            </div>

            <ul className="flex flex-col justify-center gap-3">
              {exp.highlights.map(({ title, detail }) => (
                <li key={title} className="flex gap-4 rounded-2xl bg-raised/70 p-5">
                  <span className="brand-fill mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-sm text-white">
                    <FiCheck />
                  </span>
                  <span>
                    <strong className="block text-lg font-semibold">{title}</strong>
                    <span className="text-mist">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Experience;
