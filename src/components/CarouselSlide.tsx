import type { CSSProperties, ReactNode } from 'react';
import styles from './CarouselSlide.module.css';

type Props = {
  index: number;
  slide: { active: number; previous: number; direction: number };
  className: string;
  children: ReactNode;
};

/** Slides in when it becomes active, and out when it stops being active. */
export default function CarouselSlide({ index, slide, className, children }: Props) {
  const isActive = index === slide.active;
  const hasMoved = slide.previous !== -1;

  const classes = [
    className,
    styles.slide,
    isActive && styles.active,
    isActive && hasMoved && styles.entering,
    index === slide.previous && styles.leaving,
  ];

  return (
    <div
      className={classes.filter(Boolean).join(' ')}
      style={{ '--direction': slide.direction } as CSSProperties}
      inert={!isActive}
    >
      {children}
    </div>
  );
}
