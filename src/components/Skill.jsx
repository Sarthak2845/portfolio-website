import { frontEndSkills, backEndSkills, otherSkills } from "../data/skills";
import Card from "./sub-components/Card";
import Heading from "./sub-components/Heading";
import Reveal from "./sub-components/Reveal";

const groups = [
  { name: "Frontend and mobile", skills: frontEndSkills },
  { name: "Backend and data", skills: backEndSkills },
  { name: "Tools", skills: otherSkills },
];

const Skill = () => (
  <section id="skills" className="py-14 lg:py-20">
    <div className="shell">
      <Heading title="Skills" />
      <div className="grid gap-4 lg:grid-cols-3">
        {groups.map(({ name, skills }, i) => (
          <Reveal key={name} delay={i * 0.08}>
            <Card className="h-full p-6 sm:p-7">
              <h3 className="text-2xl">{name}</h3>
              <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3.5 sm:max-lg:grid-cols-4">
                {skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-2.5 font-medium">
                    {/* Light tile, so black logos stay visible on the dark theme */}
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-snow p-1.5">
                      <img src={skill.icon} alt="" loading="lazy" className="size-full object-contain" />
                    </span>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skill;
