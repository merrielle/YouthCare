import { useEffect, useRef, useState, type FocusEvent } from 'react';

const INTERVAL_MS = 8000;

/**
 * Carousel state: advances every 8 seconds while on screen. It waits while `held`
 * (keyboard focus inside, or a hover the component opts into) and stays paused
 * for people who ask their device for reduced motion.
 */
export function useCarousel(count: number) {
  const ref = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState({ active: 0, previous: -1, direction: 1 });
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);

  const { active } = slide;
  const running = playing && !focused && !hovered && inView;

  const goTo = (index: number, direction = index > active ? 1 : -1) => {
    if (index !== active) setSlide({ active: index, previous: active, direction });
  };
  const next = () => goTo((active + 1) % count, 1);
  const previous = () => goTo((active - 1 + count) % count, -1);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Depends on `active`, so choosing a slide by hand restarts the 8 seconds.
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () =>
        setSlide({ active: (active + 1) % count, previous: active, direction: 1 }),
      INTERVAL_MS,
    );
    return () => clearTimeout(timer);
  }, [running, active, count]);

  return {
    slide,
    controls: {
      active,
      playing,
      onSelect: goTo,
      onNext: next,
      onPrevious: previous,
      onTogglePlaying: () => setPlaying(!playing),
    },
    /** Spread on the carousel's section. */
    sectionProps: {
      ref,
      onFocus: (event: FocusEvent) => setFocused(event.target.matches(':focus-visible')),
      onBlur: () => setFocused(false),
    },
    /** Spread on an area that should hold the carousel still while hovered. */
    hoverProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    },
  };
}
