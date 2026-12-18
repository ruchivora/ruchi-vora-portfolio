import styles from './Experience.module.css';

const companies = [
  {
    company: 'Uniqode',
    websiteLabel: 'uniqode.com',
    url: 'https://www.uniqode.com',
    roles: [
      {
        title: 'Software Developer 2',
        period: 'June 2023 - Sept 2024',
        achievements: [
          [
            'Implemented features using ',
            { text: 'Angular', highlight: true },
            ' and ',
            { text: 'React', highlight: true },
            ', while monitoring application performance through ',
            { text: 'DataDog', highlight: true },
            ' and tracking user behavior with ',
            { text: 'Amplitude', highlight: true },
            '.'
          ],
          [
            'Collaborated with ',
            { text: 'cross-functional teams', highlight: true },
            ' (Product, Design, QA) to deliver high-quality features on time, ensuring alignment with business goals.'
          ],
          [
            { text: 'Mentored junior developers', highlight: true },
            ' through code reviews and pair programming sessions.'
          ],
          [
            'Managed customer support, addressed pain points, and incorporated user feedback to drive ',
            { text: 'continuous UX improvement', highlight: true },
            '.'
          ]
        ]
      },
      {
        title: 'Software Developer 1',
        period: 'March 2022 - June 2023',
        achievements: [
          [
            'Improved user engagement by refactoring the existing design and developing ',
            { text: 'responsive components', highlight: true },
            ', transforming the web application into a ',
            { text: 'mobile-friendly platform', highlight: true },
            '.'
          ],
          [
            'Built and optimized features like grid/list views, label management, and ',
            { text: 'reusable design system components', highlight: true },
            ', enhancing both usability and performance.'
          ]
        ]
      }
    ]
  },
  {
    company: 'Mirraw',
    websiteLabel: 'mirraw.com',
    url: 'https://www.mirraw.com',
    roles: [
      {
        title: 'Software Developer',
        period: 'March 2021 - March 2022',
        achievements: [
          [
            'Improved ',
            { text: 'supplier onboarding flow', highlight: true },
            ' and developed order details and history features on the ',
            { text: 'inventory management app', highlight: true },
            ', enabling cost savings and better decision-making.'
          ],
          [
            'Developed the ',
            { text: 'View Cart', highlight: true },
            ' feature, enabling users to modify cart items and display total cart value, while building and integrating ',
            { text: 'backend APIs', highlight: true },
            ' for seamless data flow.'
          ]
        ]
      },
      {
        title: 'Software Developer Intern',
        period: 'Jan 2021 - March 2022',
        achievements: [
          [
            'Enhanced user purchase experience by integrating product videos from ',
            { text: 'AWS S3', highlight: true },
            ', used by over ',
            { text: '1 million active users daily', highlight: true },
            ', resulting in a ',
            { text: '15% increase in user engagement rate', highlight: true },
            ', as measured on ',
            { text: 'Amplitude', highlight: true },
            '.'
          ]
        ]
      }
    ]
  },
  {
    company: 'Unbox Social',
    websiteLabel: 'unboxsocial.com',
    url: 'https://www.unboxsocial.com',
    roles: [
      {
        title: 'Software Developer Intern',
        period: 'June 2019 - Sept 2019',
        achievements: [
          [
            'Integrated APIs to build an ',
            { text: 'analytics dashboard', highlight: true },
            ' used by ',
            { text: '2,000+ top brands worldwide', highlight: true },
            ' to track engagement and performance metrics, enabling data-driven business decisions.'
          ]
        ]
      }
    ]
  }
];

function renderAchievement(parts) {
  return parts.map((part, index) => {
    if (typeof part === 'string') {
      return <span key={index}>{part}</span>;
    }
    return (
      <strong key={index} className={styles.highlight}>
        {part.text}
      </strong>
    );
  });
}

export function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <h2 className={styles.heading}>Work Experience</h2>

      <div className={styles.companyList}>
        {companies.map((entry) => (
          <article key={entry.company} className={styles.companyCard}>
            <div className={styles.companyHeader}>
              <h3 className={styles.companyName}>{entry.company}</h3>
              {entry.url && (
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.companyLink}
                  aria-label={`Visit ${entry.company} website`}
                >
                  <span>{entry.websiteLabel}</span>
                  <span className={styles.linkArrow} aria-hidden="true">↗</span>
                </a>
              )}
            </div>

            <div className={styles.roleTimeline}>
              {entry.roles.map((role, idx) => {
                const isLast = idx === entry.roles.length - 1;
                return (
                  <div
                    key={`${role.title}-${role.period}`}
                    className={`${styles.roleItem} ${isLast ? styles.lastRole : ''}`}
                  >
                    <span className={styles.timelineDot} aria-hidden="true" />

                    <div className={styles.roleHeader}>
                      <h4 className={styles.roleTitle}>{role.title}</h4>
                      <span className={styles.period}>{role.period}</span>
                    </div>

                    <ul className={styles.achievementsList}>
                      {role.achievements.map((achievement, aIdx) => (
                        <li key={aIdx} className={styles.achievementItem}>
                          {renderAchievement(achievement)}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;