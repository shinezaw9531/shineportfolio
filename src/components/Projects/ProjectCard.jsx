import { getImageUrl } from "../../utils";
import styles from "./ProjectCard.module.css";

export const ProjectCard = ({ project }) => (
  <article className={styles.card}>
    <img src={getImageUrl(project.imageSrc)} alt="" loading="lazy" />
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <ul>
      {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
    </ul>
  </article>
);
