import { useState } from 'react';
import { links } from '../links';
import logo from '../assets/logo.svg';
import logoDark from '../assets/logo-footer.svg';
import ButtonLink from './ButtonLink';
import styles from './Header.module.css';

const navItems = [
  { label: 'About', href: links.about },
  { label: 'Approach & Impact', href: links.approach },
  { label: 'News & Events', href: links.news },
  { label: 'Get Involved', href: links.getInvolved },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={styles.header}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className={`container ${styles.inner}`}>
        <a href={import.meta.env.BASE_URL} aria-label="YouthCare home">
          <picture>
            <source
              media="(prefers-color-scheme: dark)"
              srcSet={logoDark}
              width={192}
              height={56}
            />
            <img src={logo} alt="" width={208} height={56} />
          </picture>
        </a>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav
          id="main-nav"
          aria-label="Main"
          className={open ? `${styles.nav} ${styles.open}` : styles.nav}
        >
          <ul className={styles.list}>
            {navItems.map((item) => (
              <li key={item.label}>
                <a className={styles.link} href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <ButtonLink href={links.getHelp} color="green" shadow="subtle">
                Get Help
              </ButtonLink>
            </li>
            <li>
              <ButtonLink href={links.donate} color="donate" shadow="subtle">
                Donate
              </ButtonLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
