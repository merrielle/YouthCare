import { links } from '../links';
import ButtonLink from './ButtonLink';
import styles from './WinterAppeal.module.css';

const items = [
  'Hot meals',
  'New underwear',
  'Towels & bedding',
  'Groceries',
  'Products for curly hair',
  'Essential wishlist',
];

export default function WinterAppeal() {
  return (
    <section className={styles.section} aria-labelledby="winter-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2 id="winter-heading" className={styles.heading}>
            Give this winter
          </h2>
          <p>Can’t give a gift today? Donate what young people need most right now.</p>
        </div>
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item}>
              <ButtonLink href={links.inKindNeeds} color="gray" size="chip">
                {item}
              </ButtonLink>
            </li>
          ))}
        </ul>
        <ButtonLink href={links.donate} color="donate" size="lg" shadow="subtle">
          <span className={styles.donate}>Donate</span>
        </ButtonLink>
      </div>
    </section>
  );
}
