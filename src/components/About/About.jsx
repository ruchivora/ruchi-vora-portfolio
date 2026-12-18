import SocialLinks from '../SocialLinks/SocialLinks';
import styles from './About.module.css';
import profileImage from '../../assets/Ruchi_Vora.jpeg';

export function About() {
  return (
    <section id="about" className={styles.about}>
      <h2 className={styles.heading}>About Me</h2>

      <div className={styles.aboutContent}>
        <div className={styles.aboutText}>
          <p>
            Hello! I&apos;m a <strong>Software Developer</strong> with{' '}
            <strong>5.5 years of experience</strong> building responsive,
            user-centric web applications.
          </p>
          <p>
            I specialize in frontend development with{' '}
            <strong>React, Redux, JavaScript, HTML, and CSS</strong>, and also
            contribute across the <strong>full stack</strong> using{' '}
            <strong>Node.js</strong> to deliver end-to-end features.
          </p>
          <p>
            Beyond coding, I share practical engineering insights with{' '}
            <strong>over 500 subscribers on Medium</strong> and enjoy{' '}
            <strong>exploring new technologies</strong> to keep growing in a
            fast-moving tech landscape.
          </p>

          <div className={styles.linksWrapper}>
            <SocialLinks />
          </div>
        </div>

        <div className={styles.aboutImage}>
          <div className={styles.imageFrame}>
            <img
              src={profileImage}
              alt="Ruchi Vora"
              className={styles.avatar}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;