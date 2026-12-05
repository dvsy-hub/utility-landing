import type { AnchorHTMLAttributes, ReactNode } from 'react';
import styles from './ButtonLink.module.css';

type Variant = 'primary' | 'dark' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className'> {
  href?: string;
  variant?: Variant;
  size?: Size;
  disabledReason?: string;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  disabledReason,
  icon,
  trailingIcon,
  children,
  ...rest
}: ButtonLinkProps) {
  const isDisabled = !href;
  const isExternal = !!href && /^https?:\/\//.test(href);

  return (
    <a
      {...rest}
      href={href}
      className={`${styles.button} ${styles[variant]} ${styles[size]}`}
      aria-disabled={isDisabled || undefined}
      title={isDisabled ? disabledReason : rest.title}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {icon}
      <span className={styles.label}>{children}</span>
      {trailingIcon}
    </a>
  );
}
