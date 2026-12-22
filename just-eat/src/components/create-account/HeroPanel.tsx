import Image from 'next/image';
import foodImage from '../../assets/images/food.png';
import narrowImage from '../../assets/images/image-narrow.png';
import styles from './HeroPanel.module.scss';

/** Mobile illustration, placed inside the content column. Decorative. */
export function HeroIllustration() {
  return <Image src={narrowImage} alt="" className={styles.illustration} />;
}

/** Desktop orange panel with the food photo. Decorative. */
export function HeroPanel() {
  return (
    <div className={styles.panel}>
      {/* LCP image on desktop: load eagerly and prioritise the request. */}
      <Image
        src={foodImage}
        alt=""
        sizes="(min-width: 48em) 44vw, 0px"
        loading="eager"
        fetchPriority="high"
        className={styles.food}
      />
    </div>
  );
}
