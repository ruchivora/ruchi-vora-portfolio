import styles from './Blog.module.css';
import { PiHandsClappingThin } from "react-icons/pi";

export function Blog() {
  const blogs = [
    {
      title: 'How Bundlers work: Webpack Vs Vite',
      date: 'April 13,2025',
      description: 'This blog explores the differences between Webpack and Vite, two popular JavaScript bundlers. It delves into their architectures, performance characteristics, and how they handle module bundling, providing insights for developers to choose the right tool for their projects.',
      link: 'https://medium.com/@ruchivora16/how-react-code-becomes-production-ready-webpack-vs-vite-576856aed4bd'
    },
    {
      title: 'Javascript package managers: From npm to pnpm',
      date: 'July 7,2025',
      description: 'This blog explores the evolution of JavaScript package managers, from npm to pnpm, highlighting their features, performance improvements, and how they enhance dependency management in modern web development.',
      link: 'https://medium.com/@ruchivora16/from-eslint-prettier-to-biome-71b473b45c0d'
    },
    {
      title: 'Javascript: From ESLint & Prettier to Biome',
      date: 'Dec 14,2025',
      description: 'This blog explores the evolution of JavaScript package managers, from npm to pnpm, highlighting their features, performance improvements, and how they enhance dependency management in modern web development.',
      link: 'https://medium.com/@ruchivora16/javascript-package-manager-from-npm-to-pnpm-ffded34d13d6'
    },
    {
      title: 'How React Works Under The Hood',
      date: 'Nov 26,2023',
      description: 'Demystify React by exploring core concepts like the DOM, virtual DOM, reconciliation, and diffing algorithms, enabling developers to build efficient and responsive user interfaces.',
      link: 'https://medium.com/@ruchivora16/react-how-react-works-under-the-hood-9b621ee69fb5'
    },
    {
      title: 'Promises Simplified: How They Work',
      date: 'Aug 30,2022',
      description: 'This blog explores the fundamentals of JavaScript promises. It provides clear examples to help readers master asynchronous programming and write cleaner, more efficient code.',
      link: 'https://medium.com/@ruchivora16/javascript-promises-a20c2ea76e81'
    },
    {
      title: 'JavaScript: Callback Queue Vs Microtask Queue',
      date: 'Oct 15, 2022',
      description: 'This blog provides a clear explanation with examples, helping you understand how tasks are prioritized and executed in asynchronous programming.',
      link: 'https://medium.com/@ruchivora16/javascript-callback-and-microtask-queue-982c2fedd315'
    }
  ];

  return (
    <section id="blog" className={styles.blog}>
      <h2>Most Liked Blogs</h2>
      <div className={styles.blogList}>
        {blogs.map((blog, index) => (
          <article key={index} className={styles.blogItem}>
            <h3>{blog.title}</h3>
            <div className={styles.stats}>
              <div className={styles.date}>{blog.date}</div>
              {/* <div className={styles.iconWrapper}><PiHandsClappingThin size={14}/>&nbsp;</div>  
              <div className={styles.clapCount}>{blog.claps}</div> */}
            </div>
            <p className={styles.description}>{blog.description}</p>
            <a href={blog.link} className={styles.readMore}>Read More</a>
          </article>
        ))}
      </div>
    </section>
  );
}
