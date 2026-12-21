import type { Dictionary } from '../dictionary.ts';

export const fi: Dictionary = {
  meta: {
    title: 'Luo tili | Just Eat',
    description: 'Luo Just Eat -tili ja tilaa ruokaa suosikkiravintoloistasi.',
  },
  brand: { logoLabel: 'Just Eat' },
  home: {
    meta: {
      title: 'Tervetuloa | Just Eat',
      description: 'Just Eat -tilisi on valmis.',
    },
    heading: 'Tervetuloa Just Eatiin',
    body: 'Tilisi on luotu. Tämä on väliaikainen etusivu.',
    backLink: 'Takaisin tilin luontiin',
  },
  page: {
    heading: 'Luo tili',
    signInPrompt: 'Onko sinulla jo tili?',
    signInLink: 'Kirjaudu sisään',
  },
  fields: {
    name: { label: 'Nimi', placeholder: 'Matti' },
    email: { label: 'Sähköposti', placeholder: 'matti@example.com' },
    password: {
      label: 'Salasana',
      show: 'Näytä salasana',
      hide: 'Piilota salasana',
      hint: 'Käytä 8–12 merkkiä.',
    },
  },
  submit: 'Luo tili',
  errors: {
    field: {
      nameRequired: 'Anna nimesi.',
      nameTooLong: 'Nimessä saa olla enintään 100 merkkiä.',
      emailRequired: 'Anna sähköpostiosoitteesi.',
      emailInvalid: 'Anna kelvollinen sähköpostiosoite.',
      passwordRequired: 'Anna salasana.',
      passwordTooShort: 'Salasanassa on oltava vähintään 8 merkkiä.',
      passwordTooLong: 'Salasanassa saa olla enintään 12 merkkiä.',
    },
    form: {
      invalidInput: 'Tarkista antamasi tiedot ja yritä uudelleen.',
      unknown: 'Jokin meni pieleen. Yritä uudelleen.',
    },
  },
  status: { success: 'Tilisi on luotu.' },
  legal: {
    prefix: 'Luomalla tilin hyväksyt ',
    termsLink: 'käyttöehtomme',
    and: ' sekä ',
    pointsLink: 'pisteidenkeräysehdot',
    read: '. Lue myös ',
    privacyLink: 'tietosuojaselosteemme ja evästekäytäntömme',
    suffix: '.',
  },
  footer: {
    navLabel: 'Alatunniste',
    links: [
      'Suosittele ravintolaa',
      'Liity ravintolaksi',
      'Työpaikat',
      'Käyttöehdot',
      'Tietosuojaseloste',
      'Colophon',
      'Evästekäytäntö',
      'Bug bounty',
      'Uutiset',
    ],
    copyright: '© 2026 Takeaway.com',
  },
};
