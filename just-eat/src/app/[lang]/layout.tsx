import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { isLocale, LOCALES } from '../../i18n/locales';
import '../../styles/globals.scss';

const jetSans = localFont({
  src: [
    { path: '../../assets/fonts/JETSans-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../assets/fonts/JETSans-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../assets/fonts/JETSans-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-jet',
  display: 'swap',
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function RootLayout(props: LayoutProps<'/[lang]'>) {
  const { lang } = await props.params;
  if (!isLocale(lang)) {
    notFound();
  }

  return (
    <html lang={lang} className={jetSans.variable}>
      <body className={jetSans.className}>{props.children}</body>
    </html>
  );
}
