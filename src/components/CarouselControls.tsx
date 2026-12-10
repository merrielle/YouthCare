import styles from "./CarouselControls.module.css";

type Props = {
  /** Names the group for screen readers, e.g. "Hero photos". */
  label: string;
  /** One name per slide, used as each dot's label. */
  slides: string[];
  active: number;
  playing: boolean;
  onSelect: (index: number) => void;
  onTogglePlaying: () => void;
  className?: string;
  /** Positions the pause button, which sits apart from the dots. */
  pauseClassName?: string;
};

function Icon({ path }: { path: string }) {
  return (
    <svg
      width="14"
      height="14"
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
  onTogglePlaying,
  className,
  pauseClassName,
}: Props) {
  return (
    <>
      <div
        role="group"
        aria-label={label}
        className={[styles.controls, className].filter(Boolean).join(" ")}
      >
        {slides.map((slide, index) => (
          <button
            key={slide}
            type="button"
            className={styles.dot}
            aria-label={`Show ${slide}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => onSelect(index)}
          />
        ))}
      </div>
      <button
        type="button"
        className={[styles.pause, pauseClassName].filter(Boolean).join(" ")}
        aria-label={
          playing ? "Pause automatic scrolling" : "Start automatic scrolling"
        }
        onClick={onTogglePlaying}
      >
        <Icon path={playing ? "M7 5v10M13 5v10" : "m7 4 8 6-8 6Z"} />
      </button>
    </>
  );
}
