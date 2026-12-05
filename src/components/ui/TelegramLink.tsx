import { Send } from 'lucide-react';
import type { ComponentProps } from 'react';
import { getTelegramHref } from '@/config/site';
import { copy } from '@/content/copy';
import { ButtonLink } from './ButtonLink';

interface TelegramLinkProps extends Omit<ComponentProps<typeof ButtonLink>, 'href' | 'icon' | 'disabledReason'> {
  /** Delivered to the bot as the `/start` parameter. */
  payload: string;
}

export function TelegramLink({ payload, size = 'sm', ...props }: TelegramLinkProps) {
  const iconSize = size === 'lg' ? 20 : 16;

  return (
    <ButtonLink
      {...props}
      size={size}
      href={getTelegramHref(payload)}
      disabledReason={copy.telegram.notConfigured}
      icon={<Send size={iconSize} fill={size === 'lg' ? 'currentColor' : 'none'} aria-hidden="true" />}
    />
  );
}
