import { links } from '../links';
import logo from '../assets/logo-footer.svg';
import styles from './Footer.module.css';

const explore = [
  { label: 'About & Mission', href: links.about },
  { label: 'Financials & Reports', href: links.financials },
  { label: 'Employment', href: links.employment },
  { label: 'Contact', href: links.contact },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.info}>
          <div className={styles.acknowledgement}>
            <a href="#top" aria-label="YouthCare, back to top">
              <img src={logo} alt="" width={219} height={64} />
            </a>
            <p>
              With great respect, YouthCare acknowledges our program sites reside on the
              traditional land of the Duwamish People, who have stewarded this land through many
              generations.
            </p>
          </div>
          <div className={styles.column}>
            <h2 className={styles.heading}>
              <a href={links.getHelp}>Get help</a>
            </h2>
            <p>
              <a href={links.helpPhone}>800-495-7802</a> (toll-free)
            </p>
            <p>
              <a href={links.officePhone}>206-694-4500</a>
            </p>
            <p>PO Box 15258, Seattle, WA 98115</p>
          </div>
          <nav className={styles.column} aria-labelledby="explore-heading">
            <h2 id="explore-heading" className={styles.heading}>
              Explore
            </h2>
            <ul className={styles.column}>
              {explore.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.legal}>
          <p>Federal Tax ID 91-0917079 · Supported by United Way of King County</p>
          <p>
            © 2026 YouthCare · <a href={links.privacy}>Privacy</a> ·{' '}
            <a href={links.accessibility}>Accessibility</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
