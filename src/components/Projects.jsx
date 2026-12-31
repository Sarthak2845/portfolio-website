import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import projects, { featured } from "../data/projects.js";
import Card from "./sub-components/Card";
import Heading from "./sub-components/Heading";
import Reveal from "./sub-components/Reveal";
import Tags from "./sub-components/Tags";

const external = { target: "_blank", rel: "noopener noreferrer" };
const phone =
  "w-full rounded-[1.9rem] border-[6px] border-[#2d2549] bg-night shadow-2xl shadow-black/60";

const Featured = () => (
  <Card className="card-featured">
    <div className="grid gap-12 p-7 pb-0 sm:p-10 sm:pb-0 lg:grid-cols-[6fr_5fr] lg:gap-14 lg:p-12 lg:pb-0">
      <div className="lg:pb-12">
        <div className="flex items-center gap-4">
          <img src={featured.icon} alt="" className="size-14 rounded-2xl" />
          <h3 className="text-4xl sm:text-5xl">{featured.name}</h3>
        </div>
        <p className="mt-5 text-xl font-medium text-lilac">{featured.kind}</p>
        <p className="mt-4 text-lg leading-relaxed text-mist">{featured.description}</p>

        <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {featured.features.map(({ title, detail }) => (
            <li key={title}>
              <strong className="font-semibold">{title}</strong>
              <span className="mt-1 block text-mist">{detail}</span>
            </li>
          ))}
        </ul>

        <Tags items={featured.skills} className="mt-8" />

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={featured.liveLink} {...external} className="btn btn-main">
            Visit BakeOps
            <FiArrowUpRight className="text-xl" />
          </a>
          <a href={featured.demoLink} {...external} className="btn btn-ghost">
            <FiMapPin />
            Try the tracking demo
          </a>
          <a href={featured.githubLink} {...external} className="btn btn-ghost">
            <FaGithub className="text-xl" />
            Code
          </a>
        </div>
      </div>

      {/* The phones run off the bottom edge of the card */}
      <div className="relative mx-auto h-[25rem] w-full max-w-[26rem] sm:h-[30rem] lg:h-auto lg:min-h-[34rem]">
        <div className="absolute top-20 left-0 w-[58%] -rotate-6">
          <img src={featured.screens.back} alt="BakeOps money screen, showing payments due" loading="lazy" className={phone} />
        </div>
        <div className="absolute top-0 right-0 w-[66%] rotate-3">
          <img src={featured.screens.front} alt="BakeOps home screen, showing today’s deliveries" loading="lazy" className={phone} />
        </div>
      </div>
    </div>
  </Card>
);

const Project = ({ project }) => (
  <Card className="group flex h-full flex-col">
    <a href={project.liveLink ?? project.githubLink} {...external} tabIndex={-1} aria-hidden="true" className="block overflow-hidden">
      <img
        src={project.image}
        alt=""
        loading="lazy"
        className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </a>
    <div className="flex flex-1 flex-col p-6 sm:p-7">
      <h3 className="text-2xl">{project.name}</h3>
      <p className="mt-1 font-medium text-lilac">{project.kind}</p>
      <p className="mt-3 mb-5 leading-relaxed text-mist">{project.description}</p>
      <Tags items={project.skills} className="mt-auto" />
      <div className="mt-5 flex gap-6 border-t border-line pt-3 font-semibold">
        {project.liveLink && (
          <a
            href={project.liveLink}
            {...external}
            aria-label={`${project.liveLabel}: ${project.name}`}
            className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-lilac"
          >
            {project.liveLabel}
            <FiArrowUpRight className="text-lg" />
          </a>
        )}
        <a
          href={project.githubLink}
          {...external}
          aria-label={`Code: ${project.name}`}
          className="inline-flex min-h-11 items-center gap-2 text-mist transition-colors hover:text-snow"
        >
          <FaGithub className="text-lg" />
          Code
        </a>
      </div>
    </div>
  </Card>
);

const Projects = () => (
  <section id="projects" className="py-14 lg:py-20">
    <div className="shell">
      <Heading title="Projects">
        Web and mobile apps I’ve worked on, starting with the newest.
      </Heading>

      <Reveal>
        <Featured />
      </Reveal>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Reveal key={project.name}>
            <Project project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
