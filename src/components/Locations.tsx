import { useCarousel } from '../hooks/useCarousel';
import { links } from '../links';
import orionPhoto from '../assets/orion-center.webp';
import udycPhoto from '../assets/udyc.webp';
import isisPhoto from '../assets/isis-house.webp';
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
  /** Defaults to "Available services". */
  action?: string;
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
    badge: 'Weekdays 8am - 4pm · Wed until 1pm',
    heading: 'Meals, Showers, and a Fresh Start',
    body: 'The yellow building on 15th Avenue NE is a daytime drop-in space for ages 12–24, with warm lunches, showers, laundry, clothing, legal aid, counseling and case managers who help plan the way to housing.',
    href: links.universityDistrict,
    photo: {
      src: udycPhoto,
      alt: 'The pale yellow University District Youth Center building, number 4516, behind a stone wall and rosemary bush',
    },
  },
  {
    name: 'Isis at Ravenna House',
    badge: 'LGBTQ+ Housing · Ages 18 - 21',
    heading: 'A Home Built for LGBTQ+ Youth',
    body: 'Isis at Ravenna House is a twelve-bed home for LGBTQ+ young people. It opened in 1998 as Washington’s first housing program focused on LGBTQ+ youth, and residents can stay up to 18 months while they build community and work toward school, jobs and a permanent home.',
    href: links.isisHouse,
    action: 'Learn more',
    photo: {
      src: isisPhoto,
      alt: 'Isis at Ravenna House, a craftsman home with a front porch and flowering trees along the path',
    },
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
                  {location.action ?? 'Available services'}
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
