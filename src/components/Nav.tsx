import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav>
      <a className="logo" href="#top">
        Mark Rey Agan<span>.</span>
      </a>
      <div className="navright">
        <div className={`navlinks${open ? " open" : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            className="cta"
            href="mailto:markagan07@gmail.com"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </div>
        <ThemeToggle />
        <button
          type="button"
          className="burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
