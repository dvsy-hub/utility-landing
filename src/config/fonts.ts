import { Unbounded } from 'next/font/google';
import localFont from 'next/font/local';

export const unbounded = Unbounded({
  subsets: ['cyrillic', 'cyrillic-ext', 'latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const eUkraine = localFont({
  src: [
    { path: '../fonts/e-Ukraine-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/e-Ukraine-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-body',
  display: 'swap',
});
