import { useState } from "react";
import { FiCheck, FiCopy, FiMail } from "react-icons/fi";
import { email, socials } from "../data/links";
import Reveal from "./sub-components/Reveal";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="pt-20 pb-8 lg:pt-28">
      <div className="shell">
        <Reveal>
          <div className="brand-fill rounded-[2rem] px-6 py-16 text-center text-white sm:py-24">
            <h2 className="text-4xl sm:text-6xl">Let’s build something together</h2>
            <p className="mx-auto mt-5 max-w-md text-lg">
              Have a project, a role or a question? My inbox is open.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${email}`} className="btn bg-white text-night">
                <FiMail />
                {email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="btn min-w-36 cursor-pointer border border-white/50 hover:bg-white/15"
              >
                {copied ? <FiCheck /> : <FiCopy />}
                <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-6 text-mist">
          <p>© {new Date().getFullYear()} Sarthak Rana</p>
          <ul className="flex flex-wrap gap-x-6">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-snow"
                >
                  <social.icon />
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
