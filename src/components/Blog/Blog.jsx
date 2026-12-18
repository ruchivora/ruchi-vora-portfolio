import styles from './Blog.module.css';

const blogs = [
  {
    title: 'How Bundlers work: Webpack Vs Vite',
    date: 'April 13, 2025',
    description:
      'A practical comparison of Webpack and Vite, covering their architectures, performance, and module bundling.',
    link: 'https://medium.com/@ruchivora16/how-react-code-becomes-production-ready-webpack-vs-vite-576856aed4bd',
  },
  {
    title: 'Javascript package managers: From npm to pnpm',
    date: 'July 7, 2025',
    description:
      'How npm evolved into pnpm, and the features that make dependency management faster and more efficient.',
    link: 'https://medium.com/@ruchivora16/javascript-package-manager-from-npm-to-pnpm-ffded34d13d6',
  },
  {
    title: 'Javascript: From ESLint & Prettier to Biome',
    date: 'Dec 14, 2025',
    description:
      'A look at moving from ESLint and Prettier to Biome, with a focus on speed, simpler configuration, and workflow.',
    link: 'https://medium.com/@ruchivora16/from-eslint-prettier-to-biome-71b473b45c0d',
  },
  {
    title: 'How React Works Under The Hood',
    date: 'Nov 26, 2023',
    description:
      'A clear walkthrough of the DOM, virtual DOM, reconciliation, and diffing behind React.',
    link: 'https://medium.com/@ruchivora16/react-how-react-works-under-the-hood-9b621ee69fb5',
  },
  {
    title: 'Promises Simplified: How They Work',
    date: 'Aug 30, 2022',
    description:
      'A beginner-friendly guide to JavaScript promises, asynchronous code, and writing cleaner workflows.',
    link: 'https://medium.com/@ruchivora16/javascript-promises-a20c2ea76e81',
  },
  {
    title: 'JavaScript: Callback Queue Vs Microtask Queue',
    date: 'Oct 15, 2022',
    description:
      'Understand how the callback and microtask queues prioritize asynchronous JavaScript tasks.',
    link: 'https://medium.com/@ruchivora16/javascript-callback-and-microtask-queue-982c2fedd315',
  },
];

export function Blog() {
  return (
    <section id="blog" className={styles.blog}>
      <h2 className={styles.heading}>My Blogs</h2>

      <div className={styles.blogList}>
        {blogs.map((blog) => (
          <article key={blog.link} className={styles.blogItem}>
            <h3 className={styles.title}>{blog.title}</h3>

            <div className={styles.meta}>
              <span className={styles.date}>{blog.date}</span>
            </div>

            <p className={styles.description}>{blog.description}</p>

            <a
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.readMore}
            >
              <span>Read on Medium</span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;