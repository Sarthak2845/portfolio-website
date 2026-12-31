import Reveal from "./Reveal";

export default function Heading({ title, children }) {
  return (
    <Reveal className="mb-10 max-w-2xl lg:mb-14">
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-mist">{children}</p>}
    </Reveal>
  );
}
