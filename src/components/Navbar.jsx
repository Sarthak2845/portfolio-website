import { useEffect, useState } from "react";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import pdf from "../assets/Sarthak Abhijit Rana.pdf";

const navItems = [
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Whichever section crosses the middle of the screen is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("main > section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line ${
        isOpen ? "bg-night" : "bg-night/80 backdrop-blur-xl"
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5 font-display text-lg font-semibold" onClick={() => setIsOpen(false)}>
          <span className="brand-fill grid size-8 place-items-center rounded-lg text-sm text-white" aria-hidden="true">
            SR
          </span>
          Sarthak Rana
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map(({ name, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className="block py-1 font-medium text-mist transition-colors hover:text-snow aria-[current]:text-lilac"
              >
                {name}
              </a>
            </li>
          ))}
          <li>
            <a
              href={pdf}
              download
              className="block rounded-full bg-snow px-5 py-2 font-semibold text-night transition-colors hover:bg-lilac"
            >
              Resume
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center text-3xl lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenuAlt4 />}
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-menu" className="shell h-[calc(100dvh-4rem)] overflow-y-auto pt-6 pb-10 lg:hidden">
          <ul>
            {navItems.map(({ name, id }) => (
              <li key={id}>
                <a href={`#${id}`} className="block border-b border-line py-4 font-display text-2xl font-semibold" onClick={() => setIsOpen(false)}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={pdf}
            download
            className="btn btn-main mt-8 w-full"
          >
            Download resume
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
