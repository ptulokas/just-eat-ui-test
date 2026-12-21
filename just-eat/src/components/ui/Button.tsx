import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.scss';

export function Button({ className, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = className ? `${styles.button} ${className}` : styles.button;
  return <button type={type} className={classes} {...rest} />;
}
