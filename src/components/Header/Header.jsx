import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <a className={styles.logo} href="#about" aria-label="Ruchi Vora, home">
          <span className={styles.logoMark}>RV</span>
          <span>Ruchi Vora</span>
        </a>
        <ul className={styles.navLinks}>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#blog">Blog</a></li>
        </ul>
        <a className={styles.contactLink} href="mailto:ruchivora16@gmail.com">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}

export default Header;