import styles from './CarouselControls.module.css';

type Props = {
  /** Names the group for screen readers, e.g. "Hero photos". */
  label: string;
  /** One name per slide, used as each dot's label. */
  slides: string[];
  active: number;
  playing: boolean;
  onSelect: (index: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onTogglePlaying: () => void;
  className?: string;
};

function Icon({ path }: { path: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export default function CarouselControls({
  label,
  slides,
  active,
  playing,
  onSelect,
  onNext,
  onPrevious,
  onTogglePlaying,
  className,
}: Props) {
  return (
    <div
      role="group"
      aria-label={label}
      className={[styles.controls, className].filter(Boolean).join(' ')}
    >
      <button type="button" className={styles.button} aria-label="Previous" onClick={onPrevious}>
        <Icon path="M12 4 6 10l6 6" />
      </button>
      {slides.map((slide, index) => (
        <button
          key={slide}
          type="button"
          className={styles.dot}
          aria-label={`Show ${slide}`}
          aria-current={index === active ? 'true' : undefined}
          onClick={() => onSelect(index)}
        />
      ))}
      <button type="button" className={styles.button} aria-label="Next" onClick={onNext}>
        <Icon path="m8 4 6 6-6 6" />
      </button>
      <button
        type="button"
        className={`${styles.button} ${styles.play}`}
        aria-label={playing ? 'Pause automatic scrolling' : 'Start automatic scrolling'}
        onClick={onTogglePlaying}
      >
        <Icon path={playing ? 'M7 5v10M13 5v10' : 'm7 4 8 6-8 6Z'} />
      </button>
    </div>
  );
}
