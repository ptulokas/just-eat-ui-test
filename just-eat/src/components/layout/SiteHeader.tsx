import { JustEatLogo } from '../ui/JustEatLogo';
import type { Locale } from '../../i18n/locales';
import styles from './SiteHeader.module.scss';

type SiteHeaderProps = { lang: Locale; logoLabel: string };

export function SiteHeader({ lang, logoLabel }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <a href={`/${lang}/create-account`} className={styles.link}>
        <JustEatLogo label={logoLabel} className={styles.logo} />
      </a>
    </header>
  );
}
