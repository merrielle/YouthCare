import { useCarousel } from '../hooks/useCarousel';
import { links } from '../links';
import orionPhoto from '../assets/orion-center.webp';
import ButtonLink from './ButtonLink';
import CarouselControls from './CarouselControls';
import CarouselSlide from './CarouselSlide';
import styles from './Locations.module.css';

type Location = {
  name: string;
  badge: string;
  heading: string;
  body: string;
  href: string;
  photo?: { src: string; alt: string };
};

// A location without a photo shows a placeholder.
const locations: Location[] = [
  {
    name: 'Orion Center',
    badge: 'Shelter Hours 8pm - 8am',
    heading: 'Food, Shelter, and Medical Care',
    body: 'A new home for hope in Seattle. The Orion Center serves as a place where young people find safety, community and the next step toward their future.',
    href: links.orionCenter,
    photo: {
      src: orionPhoto,
      alt: 'The bright green YouthCare Orion Center building on a Seattle street corner',
    },
  },
  {
    name: 'University District Youth Center',
    badge: 'Placeholder',
    heading: 'University District Youth Center',
    body: 'Details about this location are coming soon.',
    href: links.universityDistrict,
  },
  {
    name: 'South Seattle Shelter',
    badge: 'Placeholder',
    heading: 'South Seattle Shelter',
    body: 'Details about this location are coming soon.',
    href: links.southSeattle,
  },
];

export default function Locations() {
  const { slide, controls, sectionProps, hoverProps } = useCarousel(locations.length);

  return (
    <section className={styles.section} {...sectionProps} aria-label="YouthCare locations">
      {/* Slides share one grid cell, so the section keeps the height of the tallest. */}
      <div className={`container ${styles.slides}`} {...hoverProps}>
        {locations.map((location, index) => (
          <CarouselSlide
            key={location.name}
            index={index}
            slide={slide}
            className={styles.slide}
          >
            {location.photo ? (
              <img
                className={styles.photo}
                {...location.photo}
                width={536}
                height={420}
                loading="lazy"
              />
            ) : (
              <div className={`${styles.photo} ${styles.placeholder}`}>Photo coming soon</div>
            )}
            <div className={styles.text}>
              <p className={styles.badge}>{location.badge}</p>
              <h2 className={styles.heading}>{location.heading}</h2>
              <p>{location.body}</p>
              <div className={styles.actions}>
                <ButtonLink href={location.href} color="green">
                  Available services
                </ButtonLink>
                <ButtonLink href={links.getHelp} color="dark">
                  Other locations
                </ButtonLink>
              </div>
            </div>
          </CarouselSlide>
        ))}
      </div>
      <CarouselControls
        {...controls}
        label="Locations"
        slides={locations.map((location) => location.name)}
        className={styles.controls}
        pauseClassName={styles.pause}
      />
    </section>
  );
}
