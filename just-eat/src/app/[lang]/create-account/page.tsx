import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CreateAccountForm } from '../../../components/create-account/CreateAccountForm';
import {
  HeroIllustration,
  HeroPanel,
} from '../../../components/create-account/HeroPanel';
import { SiteFooter } from '../../../components/layout/SiteFooter';
import { SiteHeader } from '../../../components/layout/SiteHeader';
import { getDictionary } from '../../../i18n/get-dictionary';
import { isLocale, LOCALES } from '../../../i18n/locales';
import styles from './page.module.scss';

export async function generateMetadata(
  props: PageProps<'/[lang]/create-account'>,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) {
    notFound();
  }
  const dict = getDictionary(lang);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/create-account`])),
    },
  };
}

export default async function CreateAccountPage(props: PageProps<'/[lang]/create-account'>) {
  const { lang } = await props.params;
  if (!isLocale(lang)) {
    notFound();
  }
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader lang={lang} logoLabel={dict.brand.logoLabel} />
      <main className={styles.main}>
        <div className={styles.content}>
          <div className={styles.inner}>
            <h1 className={styles.title}>{dict.page.heading}</h1>
            <HeroIllustration />
            <p className={styles.lead}>
              {dict.page.signInPrompt} <a href="#signin">{dict.page.signInLink}</a>
            </p>
            <CreateAccountForm
              locale={lang}
              copy={{
                fields: dict.fields,
                submit: dict.submit,
                errors: dict.errors,
                success: dict.status.success,
                legal: dict.legal,
              }}
            />
          </div>
        </div>
        <HeroPanel />
      </main>
      <SiteFooter
        navLabel={dict.footer.navLabel}
        links={dict.footer.links}
        copyright={dict.footer.copyright}
      />
    </>
  );
}
