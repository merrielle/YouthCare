import { useCarousel } from '../hooks/useCarousel';
import { links } from '../links';
import hero from '../assets/hero.webp';
import heroSmall from '../assets/hero-1280.webp';
import ButtonLink from './ButtonLink';
import CarouselControls from './CarouselControls';
import CarouselSlide from './CarouselSlide';
import styles from './Hero.module.css';

type Photo = { src: string; srcSet?: string; alt: string };
type Slide = { name: string; photo?: Photo };

// A slide without a photo shows a placeholder.
// To replace one, import the image and add: photo: { src, alt: '...' }
const slides: Slide[] = [
  {
    name: 'photo 1',
    photo: {
      src: hero,
      srcSet: `${heroSmall} 1280w, ${hero} 2560w`,
      alt: 'A smiling young person in a black hoodie sitting outdoors',
    },
  },
  { name: 'photo 2' },
  { name: 'photo 3' },
];

export default function Hero() {
  const { slide: current, controls, sectionProps } = useCarousel(slides.length);

  return (
    <section className={styles.hero} {...sectionProps} aria-labelledby="hero-heading">
      <div className={styles.photos}>
        {slides.map((slide, index) => (
          <CarouselSlide
            key={slide.name}
            index={index}
            slide={current}
            className={styles.slide}
          >
            {slide.photo ? (
              <img
                className={styles.photo}
                {...slide.photo}
                sizes="(max-width: 1023px) 100vw, max(100vw, 1440px)"
                fetchPriority={index === 0 ? 'high' : undefined}
                loading={index === 0 ? undefined : 'lazy'}
              />
            ) : (
              <div className={styles.placeholder}>Hero {slide.name} coming soon</div>
            )}
          </CarouselSlide>
        ))}
      </div>
      <div className={`container ${styles.inner}`}>
        <div className={styles.card}>
          <p className={styles.badge}>Seattle · Ending youth homelessness</p>
          <h1 id="hero-heading" className={styles.heading}>
            Together we can <span className={styles.highlight}>make a difference</span>
          </h1>
          <p>
            YouthCare works to <strong>end youth homelessness</strong> and to make sure every young
            person is valued for who they are and empowered to reach their potential.
          </p>
          <div className={styles.actions}>
            <ButtonLink href={links.getHelp} color="green" size="lg" shadow="drop">
              I need help
            </ButtonLink>
            <ButtonLink href={links.donate} color="donate" size="lg" shadow="drop">
              Donate
            </ButtonLink>
          </div>
          <p>
            <strong>No judgment. Just people who show up.</strong>
          </p>
        </div>
      </div>
      <CarouselControls
        {...controls}
        label="Hero photos"
        slides={slides.map((slide) => slide.name)}
        className={styles.controls}
      />
    </section>
  );
}
