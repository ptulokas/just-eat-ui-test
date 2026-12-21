'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { createAccountAction } from '../../app/[lang]/create-account/actions';
import {
  describeToggle,
  formatCounter,
  togglePassword,
} from '../../features/create-account/password-field';
import type { FieldErrors, FieldName } from '../../features/create-account/types';
import {
  PASSWORD_MAX,
  validateRegistration,
} from '../../features/create-account/validation';
import type { Dictionary } from '../../i18n/dictionary';
import type { Locale } from '../../i18n/locales';
import { Button } from '../ui/Button';
import { EyeIcon } from '../ui/EyeIcon';
import styles from './CreateAccountForm.module.scss';

/** Only the serializable strings the form needs, taken from the dictionary. */
export type CreateAccountFormCopy = {
  fields: Dictionary['fields'];
  submit: string;
  errors: Dictionary['errors'];
  success: string;
  legal: Dictionary['legal'];
};

type CreateAccountFormProps = { locale: Locale; copy: CreateAccountFormCopy };

type Values = { name: string; email: string; password: string };

const FIELD_ORDER: FieldName[] = ['name', 'email', 'password'];

export function CreateAccountForm({ locale, copy }: CreateAccountFormProps) {
  const [values, setValues] = useState<Values>({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [toggle, setToggle] = useState({ visible: false });
  const [result, formAction, isPending] = useActionState(createAccountAction, null);

  const router = useRouter();

  useEffect(() => {
    if (result?.success) {
      router.replace(`/${locale}/home`);
    }
  }, [result, locale, router]);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const toggleView = describeToggle(toggle);
  const passwordCopy = copy.fields.password;
  const toggleLabel =
    toggleView.labelKey === 'hidePassword' ? passwordCopy.hide : passwordCopy.show;

  function updateField(field: FieldName, next: Values) {
    setValues(next);
    // Once a field is invalid, re-validate it live as the user types.
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateRegistration(next)[field] }));
    }
  }

  function validateOnBlur(field: FieldName) {
    setErrors((prev) => ({ ...prev, [field]: validateRegistration(values)[field] }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validateRegistration(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      event.preventDefault();
      const target = { name: nameRef, email: emailRef, password: passwordRef }[firstInvalid];
      target.current?.focus();
    }
  }

  function errorText(field: FieldName): string | undefined {
    const key = errors[field];
    return key ? copy.errors.field[key] : undefined;
  }

  const nameError = errorText('name');
  const emailError = errorText('email');
  const passwordError = errorText('password');

  const serverError = result && !result.success ? copy.errors.form[result.error] : '';
  const serverSuccess = result?.success ? copy.success : '';

  return (
    <>
      <form
        noValidate
        action={formAction}
        onSubmit={handleSubmit}
        aria-busy={isPending}
        className={styles.form}
      >
        <input type="hidden" name="locale" value={locale} />

        <div className={styles.field}>
          <div className={styles.head}>
            <label htmlFor="name" className={styles.label}>
              {copy.fields.name.label}
            </label>
          </div>
          <div className={styles.control}>
            <input
              ref={nameRef}
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              className={styles.input}
              placeholder={copy.fields.name.placeholder}
              value={values.name}
              aria-invalid={nameError ? true : undefined}
              aria-describedby={nameError ? 'name-error' : undefined}
              onChange={(e) => updateField('name', { ...values, name: e.target.value })}
              onBlur={() => validateOnBlur('name')}
            />
          </div>
          {nameError ? (
            <p id="name-error" className={styles.error}>
              {nameError}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <div className={styles.head}>
            <label htmlFor="email" className={styles.label}>
              {copy.fields.email.label}
            </label>
          </div>
          <div className={styles.control}>
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className={styles.input}
              placeholder={copy.fields.email.placeholder}
              value={values.email}
              aria-invalid={emailError ? true : undefined}
              aria-describedby={emailError ? 'email-error' : undefined}
              onChange={(e) => updateField('email', { ...values, email: e.target.value })}
              onBlur={() => validateOnBlur('email')}
            />
          </div>
          {emailError ? (
            <p id="email-error" className={styles.error}>
              {emailError}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <div className={styles.head}>
            <label htmlFor="password" className={styles.label}>
              {passwordCopy.label}
            </label>
            <span className={styles.counter} aria-hidden="true">
              {formatCounter(values.password)}
            </span>
          </div>
          <div className={styles.control}>
            <input
              ref={passwordRef}
              id="password"
              name="password"
              type={toggleView.inputType}
              autoComplete="new-password"
              maxLength={PASSWORD_MAX}
              className={`${styles.input} ${styles.inputWithAction}`}
              value={values.password}
              aria-invalid={passwordError ? true : undefined}
              aria-describedby={passwordError ? 'password-hint password-error' : 'password-hint'}
              onChange={(e) => updateField('password', { ...values, password: e.target.value })}
              onBlur={() => validateOnBlur('password')}
            />
            <button
              type="button"
              className={styles.toggle}
              aria-controls="password"
              aria-pressed={toggleView.ariaPressed}
              aria-label={toggleLabel}
              onClick={() => setToggle(togglePassword)}
            >
              <EyeIcon />
            </button>
          </div>
          <span id="password-hint" className="sr-only">
            {passwordCopy.hint}
          </span>
          {passwordError ? (
            <p id="password-error" className={styles.error}>
              {passwordError}
            </p>
          ) : null}
        </div>

        <div role="alert" className={`${styles.formMessage} ${styles.formError}`}>
          {serverError}
        </div>
        <div role="status" className={`${styles.formMessage} ${styles.formSuccess}`}>
          {serverSuccess}
        </div>

        <Button type="submit">{copy.submit}</Button>
      </form>

      <p className={styles.legal}>
        {copy.legal.prefix}
        <a href="#terms">{copy.legal.termsLink}</a>
        {copy.legal.and}
        <a href="#points">{copy.legal.pointsLink}</a>
        {copy.legal.read}
        <a href="#privacy">{copy.legal.privacyLink}</a>
        {copy.legal.suffix}
      </p>
    </>
  );
}
