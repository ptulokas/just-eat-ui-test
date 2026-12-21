import type { Dictionary } from '../dictionary.ts';

export const en: Dictionary = {
  meta: {
    title: 'Create account | Just Eat',
    description: 'Create a Just Eat account to order food from your favourite local restaurants.',
  },
  brand: { logoLabel: 'Just Eat' },
  home: {
    meta: {
      title: 'Welcome | Just Eat',
      description: 'Your Just Eat account is ready.',
    },
    heading: 'Welcome to Just Eat',
    body: 'Your account has been created. This is a placeholder home page.',
    backLink: 'Back to create account',
  },
  page: {
    heading: 'Create account',
    signInPrompt: 'Already have an account?',
    signInLink: 'Sign in',
  },
  fields: {
    name: { label: 'Name', placeholder: 'John' },
    email: { label: 'Email', placeholder: 'john@example.com' },
    password: {
      label: 'Password',
      show: 'Show password',
      hide: 'Hide password',
      hint: 'Use 8 to 12 characters.',
    },
  },
  submit: 'Create account',
  errors: {
    field: {
      nameRequired: 'Enter your name.',
      nameTooLong: 'Name must be 100 characters or fewer.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter a valid email address.',
      passwordRequired: 'Enter a password.',
      passwordTooShort: 'Password must be at least 8 characters.',
      passwordTooLong: 'Password must be 12 characters or fewer.',
    },
    form: {
      invalidInput: 'Check the details you entered and try again.',
      unknown: 'Something went wrong. Please try again.',
    },
  },
  status: { success: 'Your account has been created.' },
  legal: {
    prefix: 'By creating an account you agree to our ',
    termsLink: 'Terms and Conditions',
    and: ' and to our ',
    pointsLink: 'Points Collection Terms and Conditions',
    read: '. Please read our ',
    privacyLink: 'Privacy Statement and Cookie Policy',
    suffix: '.',
  },
  footer: {
    navLabel: 'Footer',
    links: [
      'Recommend a restaurant',
      'Signup a restaurant',
      'Jobs',
      'Terms of use',
      'Privacy statement',
      'Colophon',
      'Cookie statement',
      'Bug bounty',
      'News',
    ],
    copyright: '© 2026 Takeaway.com',
  },
};
