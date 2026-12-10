import symbol from '../assets/impact-symbol.svg';
import styles from './Impact.module.css';

const stats = [
  { value: '1500+', label: 'Young people served last year' },
  { value: '1/3', label: 'Young people served identify as LGBTQ+' },
  {
    value: '3x',
    label: 'More likely to have safe housing at exit vs. other homeless response systems',
  },
  { value: '$16m', label: 'In contributions and grants in 2024' },
];

export default function Impact() {
  return (
    <section className={styles.section} aria-labelledby="impact-heading">
      <img className={styles.symbol} src={symbol} alt="" width={330} height={218} />
      <div className={`container ${styles.inner}`}>
        <h2 id="impact-heading" className={styles.heading}>
          Your impact, in real numbers
        </h2>
        <ul className={styles.stats}>
          {stats.map((stat) => (
            <li key={stat.value}>
              <p className={styles.value}>{stat.value}</p>
              <p className={styles.label}>{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
