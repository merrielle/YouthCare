import type { ReactNode } from 'react';
import styles from './ButtonLink.module.css';

type Props = {
  href: string;
  color: 'green' | 'donate' | 'dark' | 'light' | 'gray';
  size?: 'chip' | 'md' | 'lg';
  shadow?: 'subtle' | 'drop';
  children: ReactNode;
};

export default function ButtonLink({ href, color, size = 'md', shadow, children }: Props) {
  const classes = [styles.button, styles[color], styles[size], shadow && styles[shadow]];
  return (
    <a className={classes.filter(Boolean).join(' ')} href={href}>
      {children}
    </a>
  );
}
