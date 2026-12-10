import { links } from '../links';
import styles from './Ways.module.css';

const cards = [
  {
    title: 'Volunteer',
    body: 'Serve a hot meal, mentor, or lend your skills to a young person’s next step.',
    action: 'Join us',
    href: links.volunteer,
    className: styles.volunteer,
  },
  {
    title: 'Get help',
    body: 'Shelter, meals, outreach and support for youth and young adults. Start with one call.',
    action: 'Find services',
    href: links.getHelp,
    className: styles.help,
  },
  {
    title: 'Donate',
    body: 'Your gift helps provide safe places to sleep, food and a path forward.',
    action: 'Give today',
    href: links.donate,
    className: styles.donate,
  },
];

export default function Ways() {
  return (
    <section className={styles.section} aria-labelledby="ways-heading">
      <div className="container">
        <div className={styles.intro}>
          <h2 id="ways-heading">Whoever you are, there’s a way in</h2>
          <p>Together we can make a difference in the life of a young person.</p>
        </div>
        <ul className={styles.cards}>
          {cards.map((card) => (
            <li key={card.title}>
              <a className={`lift ${styles.card} ${card.className}`} href={card.href}>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <span className={styles.action}>
                  {card.action} <span aria-hidden="true">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
