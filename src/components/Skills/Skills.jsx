import { FaReact, FaGit, FaNodeJs } from 'react-icons/fa';
import { SiRedux, SiJavascript, SiHtml5, SiCss3, SiJest } from 'react-icons/si';
import { MdDevices } from 'react-icons/md';
import { TbApi } from 'react-icons/tb';
import styles from './Skills.module.css';

const skills = [
  { name: 'React', icon: <FaReact />, color: '#0284c7' },
  { name: 'Redux', icon: <SiRedux />, color: '#7c3aed' },
  { name: 'JavaScript', icon: <SiJavascript />, color: '#ca8a04' },
  { name: 'HTML5', icon: <SiHtml5 />, color: '#ea580c' },
  { name: 'CSS3', icon: <SiCss3 />, color: '#2563eb' },
  { name: 'RESTful APIs', icon: <TbApi />, color: '#0369a1' },
  { name: 'Node.js', icon: <FaNodeJs />, color: '#16a34a' },
  { name: 'Git', icon: <FaGit />, color: '#dc2626' },
  { name: 'Jest', icon: <SiJest />, color: '#be123c' },
  { name: 'Responsive Design', icon: <MdDevices />, color: '#0d9488' },
];

export function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <h2 className={styles.heading}>Skills</h2>

      <div className={styles.containerBox}>
        <div className={styles.skillsList}>
          {skills.map((skill) => (
            <div key={skill.name} className={styles.skillItem}>
              <span
                className={styles.skillIcon}
                style={{ color: skill.color }}
                aria-hidden="true"
              >
                {skill.icon}
              </span>
              <span className={styles.skillName}>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;