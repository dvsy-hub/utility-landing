import { sel, type AnimName } from '@/lib/anim';

export interface StoryContext {
  isMobile: boolean;
  all: <T extends HTMLElement = HTMLElement>(name: AnimName) => T[];
  /** Throws when the element is missing, so a typo fails loudly. */
  one: <T extends HTMLElement = HTMLElement>(name: AnimName) => T;
}

export function createStoryContext(root: HTMLElement, isMobile: boolean): StoryContext {
  const all = <T extends HTMLElement>(name: AnimName) => Array.from(root.querySelectorAll<T>(sel(name)));

  const one = <T extends HTMLElement>(name: AnimName) => {
    const element = root.querySelector<T>(sel(name));
    if (!element) throw new Error(`Missing element [data-anim="${name}"]`);
    return element;
  };

  return { isMobile, all, one };
}
