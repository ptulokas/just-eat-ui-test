import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteFooter } from '../../../components/layout/SiteFooter';
import { SiteHeader } from '../../../components/layout/SiteHeader';
import { getDictionary } from '../../../i18n/get-dictionary';
import { isLocale, LOCALES } from '../../../i18n/locales';
import styles from './page.module.scss';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(props: PageProps<'/[lang]/home'>): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) {
    notFound();
  }
  const dict = getDictionary(lang);

  return {
    title: dict.home.meta.title,
    description: dict.home.meta.description,
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/home`])),
    },
  };
}

export default async function HomePage(props: PageProps<'/[lang]/home'>) {
  const { lang } = await props.params;
  if (!isLocale(lang)) {
    notFound();
  }
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader lang={lang} logoLabel={dict.brand.logoLabel} />
      <main className={styles.main}>
        <div className={styles.inner}>
          <h1 className={styles.title}>{dict.home.heading}</h1>
          <p className={styles.body}>{dict.home.body}</p>
          <a href={`/${lang}/create-account`} className={styles.link}>
            {dict.home.backLink}
          </a>
        </div>
      </main>
      <SiteFooter
        navLabel={dict.footer.navLabel}
        links={dict.footer.links}
        copyright={dict.footer.copyright}
      />
    </>
  );
}
