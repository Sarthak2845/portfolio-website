import { Fragment } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import portrait from "../assets/portrait.webp";
import pdf from "../assets/Sarthak Abhijit Rana.pdf";
import { socials } from "../data/links";
import Aurora from "./sub-components/Aurora";

const MotionDiv = motion.div;
const MotionSpan = motion.span;
const ease = [0.16, 1, 0.3, 1];

const headline = "Full-stack developer building web and mobile apps end to end".split(" ");

const Home = () => {
  const still = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 80, damping: 16 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 80, damping: 16 });

  // The portrait turns slightly towards the mouse.
  const tilt = (e) => {
    if (still || e.pointerType !== "mouse") return;
    rotateY.set((e.clientX / window.innerWidth - 0.5) * 22);
    rotateX.set((0.5 - e.clientY / window.innerHeight) * 18);
  };

  return (
  <section id="home" onPointerMove={tilt} className="hero-glow relative flex overflow-clip min-h-svh items-center pt-24 pb-16">
    <Aurora />
    <div className="shell relative grid items-center gap-14 lg:grid-cols-[7fr_5fr] lg:gap-12">
      <MotionDiv
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        <p className="text-lg font-medium text-lilac">Hi, I’m Sarthak Rana</p>
        <h1 className="mt-3 text-[clamp(2.6rem,6vw,4.75rem)]">
          {headline.map((word, i) => (
            <Fragment key={i}>
              <MotionSpan
                className="inline-block"
                initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease }}
              >
                {word}
              </MotionSpan>{" "}
            </Fragment>
          ))}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-snow/80">
          Engineering technology with purpose, precision, and creativity. I work across web, mobile
          and backend, from the first screen to the release.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-main group">
            See my projects
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href={pdf} download className="btn btn-ghost">
            <FiDownload />
            Download resume
          </a>
        </div>

        <ul className="mt-8 flex gap-2">
          {socials.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="grid size-11 place-items-center rounded-xl text-xl text-mist transition-colors hover:bg-raised hover:text-snow"
              >
                <social.icon />
              </a>
            </li>
          ))}
        </ul>
      </MotionDiv>

      <MotionDiv
        className="mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-none"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease }}
      >
        <MotionDiv style={{ rotateX, rotateY, transformPerspective: 900 }} className="portrait-ring">
        <div className="relative aspect-square overflow-hidden rounded-full bg-linear-to-br from-[#8b5cf6] to-[#e0559f] shadow-[0_30px_90px_-20px_rgb(124_58_237/0.75)]">
          <img
            src={portrait}
            width="1024"
            height="1024"
            alt="Illustrated portrait of Sarthak Rana, wearing glasses and a blue shirt"
            className="size-full"
          />
        </div>
        </MotionDiv>
      </MotionDiv>
    </div>
  </section>
  );
};

export default Home;
