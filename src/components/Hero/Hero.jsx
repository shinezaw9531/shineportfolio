import { FiArrowDownRight } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaNodeJs } from "react-icons/fa6";
import { SiReact } from "react-icons/si";
import portrait from "../../../assets/hero/shine-zaw.png";
import styles from "./Hero.module.css";

const careerStart = new Date("2018-11-01T00:00:00");

function getExperienceYears(today) {
  const years = today.getFullYear() - careerStart.getFullYear();
  const anniversary = new Date(
    today.getFullYear(),
    careerStart.getMonth(),
    careerStart.getDate()
  );
  return Math.max(0, today < anniversary ? years - 1 : years);
}

export const Hero = () => {
  const years = getExperienceYears(new Date());

  return (
    <section id="home" className={styles.hero}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.hello}><span aria-hidden="true">👋</span> Hi, I’m</p>
          <h1>Shine Zaw<span>.</span></h1>
          <p className={styles.role}>Full-Stack Developer</p>
          <p className={styles.bio}>
            I have {years} {years === 1 ? "year" : "years"} of experience building web
            and mobile apps, from payment gateways to payroll systems.
          </p>
          <div className={styles.actions}>
            <a className="button" href="#projects">View projects <FiArrowDownRight /></a>
            <a className={styles.social} href="https://github.com/shinezaw9531" aria-label="GitHub">
              <FaGithub />
            </a>
            <a className={styles.social} href="https://www.linkedin.com/in/shine-zaw-9b26701b3/" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>
        <div className={styles.art}>
          <div className={styles.orbit} />
          <div className={styles.portrait}>
            <img src={portrait} fetchpriority="high" alt="Shine Zaw" />
          </div>
          <div className={styles.tiles} aria-hidden="true">
            <span className={styles.js}>JS</span>
            <span className={styles.react}><SiReact /></span>
            <span className={styles.node}><FaNodeJs /></span>
          </div>
        </div>
      </div>
    </section>
  );
};
