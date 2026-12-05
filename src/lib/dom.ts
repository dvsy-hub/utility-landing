interface Vec {
  x: number;
  y: number;
}

// Layout offsets rather than getBoundingClientRect: the result must not be
// skewed by transforms the timeline applies to parent scenes. `ancestor` must be positioned.
function centerWithin(el: HTMLElement, ancestor: HTMLElement): Vec {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
}

export { centerWithin };

export function vectorBetween(from: HTMLElement, to: HTMLElement, ancestor: HTMLElement): Vec {
  const a = centerWithin(from, ancestor);
  const b = centerWithin(to, ancestor);
  return { x: b.x - a.x, y: b.y - a.y };
}
