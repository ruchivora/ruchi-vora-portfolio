import SocialLinks from '../SocialLinks/SocialLinks';
import styles from './About.module.css';
import profileImage from '../../assets/Ruchi_Vora.jpeg';

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.aboutContent}>
        <div className={styles.aboutText}>
          <h1 className={styles.heading}>Hello, I&apos;m Ruchi</h1>
          <p className={styles.intro}>
            I&apos;m a software developer who loves turning complex ideas into
            simple, useful products.
          </p>
          <p>
            With <strong>5.5 years of experience</strong>, I build responsive,
            user-centric web applications and contribute across the full stack.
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
          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#experience">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a className={styles.secondaryAction} href="mailto:ruchivora16@gmail.com">
              Get in touch
            </a>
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