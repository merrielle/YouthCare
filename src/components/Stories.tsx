import { links } from '../links';
import meghanne from '../assets/story-meghanne.webp';
import amerique from '../assets/story-amerique.webp';
import graduates from '../assets/story-graduates.webp';
import ButtonLink from './ButtonLink';
import styles from './Stories.module.css';

const stories = [
  {
    tag: 'Youth Stories',
    title:
      'A Full-Circle Moment: Meghanne Storey’s Journey of Hope, Music, and the Power of Showing Up',
    date: 'November 1, 2026',
    dateTime: '2026-11-01',
    href: links.storyMeghanne,
    image: meghanne,
  },
  {
    tag: 'Youth Stories',
    title: 'Building a Future: Amerique Finds Her Path at YouthBuild',
    date: 'September 1, 2026',
    dateTime: '2026-09-01',
    href: links.storyAmerique,
    image: amerique,
  },
  {
    tag: 'News',
    title: 'Congratulations Graduates!',
    date: 'September 2026',
    dateTime: '2026-09',
    href: links.newsCategory,
    image: graduates,
  },
];

export default function Stories() {
  return (
    <section className={styles.section} aria-labelledby="stories-heading">
      <div className="container">
        <div className={styles.header}>
          <h2 id="stories-heading" className={styles.heading}>
            Stories &amp; news
          </h2>
          <ButtonLink href={links.news} color="light">
            All stories
          </ButtonLink>
        </div>
        <ul className={styles.cards}>
          {stories.map((story) => (
            <li key={story.title} className={`lift ${styles.card}`}>
              <img
                className={styles.photo}
                src={story.image}
                alt=""
                width={359}
                height={190}
                loading="lazy"
              />
              <div className={styles.details}>
                <p className={styles.tag}>{story.tag}</p>
                <h3 className={styles.title}>
                  <a href={story.href}>{story.title}</a>
                </h3>
                <time className={styles.date} dateTime={story.dateTime}>
                  {story.date}
                </time>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
