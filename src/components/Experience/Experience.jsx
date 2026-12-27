import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";

const jobs = [...history].reverse();

export const Experience = () => (
  <section id="experience" className={styles.section}>
    <div className={`wrap section ${styles.layout}`}>
      <div>
        <p className="eyebrow">Experience</p>
        <h2>Work history</h2>
        <ul className={styles.skills} aria-label="Skills">
          {skills.map((skill) => (
            <li key={skill.title}>
              <img src={getImageUrl(skill.imageSrc)} alt="" loading="lazy" />
              {skill.title}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.jobs}>
        {jobs.map((job, index) => (
          <details key={job.organisation} open={index === 0}>
            <summary>
              <img src={getImageUrl(job.imageSrc)} alt="" loading="lazy" />
              <div>
                <h3>{job.organisation}</h3>
                <p>{job.role}</p>
              </div>
              <span>{job.startDate.replace(",", "")} – {job.endDate.replace(",", "")}</span>
            </summary>
            <ul>
              {job.experiences.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </div>
  </section>
);
