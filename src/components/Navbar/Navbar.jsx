import { useEffect, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { LuCodeXml } from "react-icons/lu";
import styles from "./Navbar.module.css";

const sections = ["home", "about", "experience", "projects", "contact"];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const targets = sections.map((id) => document.getElementById(id));
    function updateActive() {
      const current = targets.filter((target) => target.getBoundingClientRect().top <= 120);
      const atBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 2;
      setActive(atBottom ? "contact" : current.at(-1)?.id || "home");
    }
    updateActive();
    window.addEventListener("scroll", updateActive);
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return (
    <header className={styles.header}>
      <nav className={`wrap ${styles.nav}`} aria-label="Main"
        onKeyDown={(event) => {
          if (event.key === "Escape") setMenuOpen(false);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
        }}
      >
        <a className={styles.brand} href="#home" onClick={() => setMenuOpen(false)}>
          <LuCodeXml aria-hidden="true" /> Shine Zaw
        </a>
        <button className={styles.toggle} aria-expanded={menuOpen} aria-controls="navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <ul id="navigation" className={styles.links} data-open={menuOpen}>
          {sections.slice(0, -1).map((id) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}>{id}</a>
            </li>
          ))}
        </ul>
        <a className={`button ${styles.contact}`} href="#contact"
          aria-current={active === "contact" ? "location" : undefined}
          onClick={() => setMenuOpen(false)}>
          Let’s talk <FiArrowUpRight />
        </a>
      </nav>
    </header>
  );
};
