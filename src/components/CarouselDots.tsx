import styles from './CarouselDots.module.css';

type Props = {
  /** Names the group for screen readers, e.g. "Hero photos". */
  label: string;
  /** One name per slide, used as each dot's label. */
  slides: string[];
  active: number;
  onSelect: (index: number) => void;
  className?: string;
};

export default function CarouselDots({ label, slides, active, onSelect, className }: Props) {
  return (
    <div
      role="group"
      aria-label={label}
      className={[styles.dots, className].filter(Boolean).join(' ')}
    >
      {slides.map((slide, index) => (
        <button
          key={slide}
          type="button"
          className={styles.dot}
          aria-label={`Show ${slide}`}
          aria-current={index === active}
          onClick={() => onSelect(index)}
        />
      ))}
    </div>
  );
}
