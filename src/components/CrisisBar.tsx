import { links } from '../links';
import styles from './CrisisBar.module.css';

export default function CrisisBar() {
  return (
    <aside className={styles.bar} aria-label="Crisis support">
      <p className="container">
        Need help right now? Call or text <a href={links.helpPhone}>800-495-7802</a> — free and
        confidential
      </p>
    </aside>
  );
}
