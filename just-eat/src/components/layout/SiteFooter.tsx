import styles from './SiteFooter.module.scss';

type SiteFooterProps = { navLabel: string; links: string[]; copyright: string };

export function SiteFooter({ navLabel, links, copyright }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <nav aria-label={navLabel}>
        <ul className={styles.list}>
          {links.map((label) => (
            <li key={label}>
              <a href="#" className={styles.link}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className={styles.copyright}>{copyright}</p>
    </footer>
  );
}
