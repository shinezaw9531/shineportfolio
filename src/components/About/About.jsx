import { LuPanelsTopLeft, LuPenTool, LuServer } from "react-icons/lu";
import { SiJavascript, SiReact, SiNodedotjs, SiTypescript, SiPhp } from "react-icons/si";
import figma from "../../../assets/skills/figma.png";
import styles from "./About.module.css";

const tools = [
  ["JavaScript", SiJavascript, "#ffdb24"],
  ["React", SiReact, "#00acd9"],
  ["Node.js", SiNodedotjs, "#479a48"],
  ["TypeScript", SiTypescript, "#3178c6"],
  ["PHP", SiPhp, "#646da7"],
];

export const About = () => (
  <>
    <div className={styles.stack}>
      <div className={`wrap ${styles.technologies}`}>
        <h2>Tech stack</h2>
        <ul>
          {tools.map(([name, Icon, color]) => (
            <li key={name}><Icon color={color} aria-hidden="true" />{name}</li>
          ))}
          <li><img src={figma} alt="" />Figma</li>
        </ul>
      </div>
    </div>
    <section id="about" className="wrap section">
      <p className="eyebrow">About me</p>
      <h2>What I do</h2>
      <div className={styles.services}>
        <article>
          <LuPanelsTopLeft />
          <h3>Frontend development</h3>
          <p>I build responsive interfaces with React and TypeScript and mobile apps with React Native.</p>
        </article>
        <article>
          <LuServer />
          <h3>Backend development</h3>
          <p>I build APIs for payroll systems and connect ecommerce platforms to payment gateways.</p>
        </article>
        <article>
          <LuPenTool />
          <h3>UI design</h3>
          <p>I design landing pages in Figma and create design systems that keep screens consistent.</p>
        </article>
      </div>
    </section>
  </>
);
