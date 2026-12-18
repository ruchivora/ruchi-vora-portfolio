import styles from './Blog.module.css';

const blogs = [
  {
    title: 'How Bundlers work: Webpack Vs Vite',
    date: 'April 13, 2025',
    description:
      'This blog explores the differences between Webpack and Vite, two popular JavaScript bundlers. It delves into their architectures, performance characteristics, and how they handle module bundling, providing insights for developers to choose the right tool for their projects.',
    link: 'https://medium.com/@ruchivora16/how-react-code-becomes-production-ready-webpack-vs-vite-576856aed4bd',
  },
  {
    title: 'Javascript package managers: From npm to pnpm',
    date: 'July 7, 2025',
    description:
      'This blog explores the evolution of JavaScript package managers, from npm to pnpm, highlighting their features, performance improvements, and how they enhance dependency management in modern web development.',
    link: 'https://medium.com/@ruchivora16/javascript-package-manager-from-npm-to-pnpm-ffded34d13d6',
  },
  {
    title: 'Javascript: From ESLint & Prettier to Biome',
    date: 'Dec 14, 2025',
    description:
      'This blog explores how modern tooling is moving from separate ESLint and Prettier setups to Biome, highlighting speed, configuration simplicity, and workflow benefits for web projects.',
    link: 'https://medium.com/@ruchivora16/from-eslint-prettier-to-biome-71b473b45c0d',
  },
  {
    title: 'How React Works Under The Hood',
    date: 'Nov 26, 2023',
    description:
      'Demystify React by exploring core concepts like the DOM, virtual DOM, reconciliation, and diffing algorithms, enabling developers to build efficient and responsive user interfaces.',
    link: 'https://medium.com/@ruchivora16/react-how-react-works-under-the-hood-9b621ee69fb5',
  },
  {
    title: 'Promises Simplified: How They Work',
    date: 'Aug 30, 2022',
    description:
      'This blog explores the fundamentals of JavaScript promises. It provides clear examples to help readers master asynchronous programming and write cleaner, more efficient code.',
    link: 'https://medium.com/@ruchivora16/javascript-promises-a20c2ea76e81',
  },
  {
    title: 'JavaScript: Callback Queue Vs Microtask Queue',
    date: 'Oct 15, 2022',
    description:
      'This blog provides a clear explanation with examples, helping you understand how tasks are prioritized and executed in asynchronous programming.',
    link: 'https://medium.com/@ruchivora16/javascript-callback-and-microtask-queue-982c2fedd315',
  },
];

export function Blog() {
  return (
    <section id="blog" className={styles.blog}>
      <h2 className={styles.heading}>Most Liked Blogs</h2>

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