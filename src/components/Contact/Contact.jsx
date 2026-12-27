import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import styles from "./Contact.module.css";

export const Contact = () => (
  <footer id="contact" className={styles.footer}>
    <div className="wrap">
      <div className={`section ${styles.contact}`}>
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk.</h2>
        </div>
        <a className={styles.email} href="mailto:shinezaw9531@gmail.com">
          shinezaw9531@gmail.com <FiArrowUpRight />
        </a>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Shine Zaw</span>
        <a href="https://github.com/shinezaw9531" aria-label="GitHub"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/shine-zaw-9b26701b3/" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href="#home" aria-label="Back to top"><FiArrowUp /></a>
      </div>
    </div>
  </footer>
);
