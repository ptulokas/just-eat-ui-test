import type { FieldErrorKey, FormErrorKey } from '../features/create-account/types.ts';

export type Dictionary = {
  meta: { title: string; description: string };
  brand: { logoLabel: string };
  home: {
    meta: { title: string; description: string };
    heading: string;
    body: string;
    backLink: string;
  };
  page: { heading: string; signInPrompt: string; signInLink: string };
  fields: {
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    password: { label: string; show: string; hide: string; hint: string };
  };
  submit: string;
  errors: {
    field: Record<FieldErrorKey, string>;
    form: Record<FormErrorKey, string>;
  };
  status: { success: string };
  legal: {
    prefix: string;
    termsLink: string;
    and: string;
    pointsLink: string;
    read: string;
    privacyLink: string;
    suffix: string;
  };
  footer: {
    navLabel: string;
    links: string[];
    copyright: string;
  };
};
