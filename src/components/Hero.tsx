import type { CSSProperties } from 'react';
import { useCarousel } from '../hooks/useCarousel';
import { links } from '../links';
import hero from '../assets/hero.webp';
import heroSmall from '../assets/hero-1280.webp';
import longHair from '../assets/hero-long-hair.webp';
import longHairSmall from '../assets/hero-long-hair-1280.webp';
import builder from '../assets/hero-builder.webp';
import builderSmall from '../assets/hero-builder-1280.webp';
import gala from '../assets/hero-gala.webp';
import ButtonLink from './ButtonLink';
import CarouselControls from './CarouselControls';
import CarouselSlide from './CarouselSlide';
import styles from './Hero.module.css';

type Slide = {
  name: string;
  src: string;
  srcSet?: string;
  alt: string;
  /** Vertical focal point, and horizontal focal point on small screens. */
  focusY: string;
  smallFocusX: string;
};

const slides: Slide[] = [
  {
    name: 'photo 1',
    src: hero,
    srcSet: `${heroSmall} 1280w, ${hero} 2560w`,
    alt: 'A smiling young person in a black hoodie sitting outdoors',
    focusY: '45%',
    smallFocusX: '35%',
  },
  {
    name: 'photo 2',
    src: longHair,
    srcSet: `${longHairSmall} 1280w, ${longHair} 2560w`,
    alt: 'A smiling young person with long dark hair in front of a leafy hedge',
    focusY: '30%',
    smallFocusX: '15%',
  },
  {
    name: 'photo 3',
    src: builder,
    srcSet: `${builderSmall} 1280w, ${builder} 1804w`,
    alt: 'A young person in a hard hat and safety vest using a power drill on a white wooden fence',
    focusY: '20%',
    smallFocusX: '10%',
  },
  {
    name: 'photo 4',
    src: gala,
    alt: 'A smiling guest in red raising a bid card at a YouthCare fundraising gala',
    focusY: '30%',
    smallFocusX: '10%',
  },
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
            <img
              className={styles.photo}
              src={slide.src}
              srcSet={slide.srcSet}
              sizes="(max-width: 1023px) 100vw, max(100vw, 1440px)"
              alt={slide.alt}
              style={
                {
                  '--focus-y': slide.focusY,
                  '--small-focus-x': slide.smallFocusX,
                } as CSSProperties
              }
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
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
        pauseClassName={styles.pause}
      />
    </section>
  );
}
