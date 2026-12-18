import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} Ruchi Vora
        </p>
        <a className={styles.backToTop} href="#about">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}