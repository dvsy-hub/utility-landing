import type { ReactNode } from 'react';
import { anim, ANIM, type AnimName } from '@/lib/anim';
import styles from './Scene.module.css';

interface SceneProps {
  name: AnimName;
  label: string;
  initial?: boolean;
  children: ReactNode;
}

export function Scene({ name, label, initial = false, children }: SceneProps) {
  return (
    <article className={styles.scene} aria-label={label} data-initial={initial || undefined} {...anim(name)}>
      {children}
    </article>
  );
}

interface SceneCaptionProps {
  eyebrow: string;
  title: ReactNode;
  text: string;
  as?: 'h1' | 'h2';
  name?: AnimName;
  compact?: boolean;
}

export function SceneCaption({ eyebrow, title, text, as: Heading = 'h2', name = ANIM.caption, compact = false }: SceneCaptionProps) {
  return (
    <header className={styles.caption} data-compact={compact || undefined} {...anim(name)}>
      <p className={styles.eyebrow} {...anim(ANIM.captionPart)}>
        <i aria-hidden="true" />
        {eyebrow}
      </p>
      <Heading className={styles.title} {...anim(ANIM.captionPart)}>
        {title}
      </Heading>
      <p className={styles.text} {...anim(ANIM.captionPart)}>
        {text}
      </p>
    </header>
  );
}
