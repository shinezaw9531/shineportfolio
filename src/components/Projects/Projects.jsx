import { FiArrowUpRight } from "react-icons/fi";
import projects from "../../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import styles from "./Projects.module.css";

export const Projects = () => (
  <section className="wrap section" id="projects">
    <p className="eyebrow">Projects</p>
    <div className={styles.heading}>
      <h2>What I’m planning</h2>
      <a href="https://github.com/shinezaw9531">View GitHub <FiArrowUpRight /></a>
    </div>
    <div className={styles.projects}>
      {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
    </div>
  </section>
);
