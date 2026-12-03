import { useEffect, useRef, type CSSProperties } from 'react';

import Dock, { type DockItemData, type DockProps } from '@/components/react-bits/Dock';
import { onScrollFrames } from '@/lib/scroll-frames';
import { cn } from '@/lib/utils';

import { DOCK_APPS, type DockApp } from './apps';

export type AppDockProps = Omit<DockProps, 'items'> & {
  /** Apps to show, in order. Defaults to Justin's toolkit. */
  apps?: DockApp[];
  /** Show the running-app dot under every icon. */
  running?: boolean;
  /** Badge counts by app id, e.g. `{ slack: 3 }`. */
  badges?: Record<string, number>;
  /** Open the app's website in a new tab on click. */
  linkOut?: boolean;
  /** Classes for the positioning container (the Dock is absolutely positioned inside it). */
  containerClassName?: string;
  /**
   * Follow the page's scroll. As the dock travels up the window a swell runs along it, icon by icon,
   * each showing its name as it peaks, and settles when the scrolling stops; and an icon left
   * swollen under a pointer is let go when the page scrolls it away from that pointer. Off with
   * reduced motion.
   */
  scrollWave?: boolean;
  /** Size of the names shown over the icons, in px. Default 12. */
  labelSize?: number;
  /**
   * Take no notice of the pointer: the dock neither swells nor opens anything under it, and moves
   * only with `scrollWave`. Keyboard focus still works.
   */
  ignorePointer?: boolean;
};

/**
 * A macOS-style Dock of the apps Justin works in, built on the React Bits Dock.
 * Renders a `relative` container; give it (or its parent) a height.
 */
export function AppDock({
  apps = DOCK_APPS,
  running = true,
  badges = {},
  linkOut = true,
  containerClassName,
  scrollWave = false,
  labelSize,
  ignorePointer = false,
  ...dockProps
}: AppDockProps) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = box.current?.querySelector<HTMLElement>('[role="toolbar"]');
    if (!scrollWave || !root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // The dock reads the pointer from events on itself, so it is told where a pointer is the same way.
    const tell = (type: 'pointermove' | 'pointerleave', x = 0, y = 0) => root.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerType: 'mouse' }));
    const real = { x: -1, y: -1, on: false };
    let swell = false;
    let rest = 0;
    const icons = () => [...root.querySelectorAll<HTMLElement>('[aria-label]')];
    /** Marks the icon the swell is on, so the dock shows its name as it does under a real pointer. */
    const name = (x: number | null) => {
      let best: HTMLElement | null = null;
      let least = Infinity;
      for (const icon of icons()) {
        icon.removeAttribute('data-swell');
        if (x == null) continue;
        const box = icon.getBoundingClientRect();
        const away = Math.abs(box.left + box.width / 2 - x);
        if (away < least) {
          least = away;
          best = icon;
        }
      }
      best?.setAttribute('data-swell', '');
    };
    const settle = () => {
      if (swell) {
        tell('pointerleave');
        name(null);
      }
      swell = false;
    };
    const onPointer = (e: PointerEvent) => {
      if (!e.isTrusted) return;
      real.x = e.clientX;
      real.y = e.clientY;
      real.on = root.contains(e.target as Node);
      if (real.on && swell) {
        swell = false;
        name(null);
      }
    };
    const stop = onScrollFrames(() => {
      const under = real.x >= 0 ? document.elementFromPoint(real.x, real.y) : null;
      if (under && root.contains(under)) {
        // The page moved under a pointer that is on the dock: it is over another part of it now.
        real.on = true;
        if (swell) name(null);
        swell = false;
        tell('pointermove', real.x, real.y);
        return;
      }
      if (real.on) {
        // The dock has been scrolled out from under the pointer: let go of what it had swollen.
        real.on = false;
        tell('pointerleave');
      }
      const rect = root.getBoundingClientRect();
      const along = (window.innerHeight * 0.95 - rect.top) / (window.innerHeight * 0.7);
      if (along <= 0 || along >= 1) return settle();
      swell = true;
      tell('pointermove', rect.left + rect.width * along, rect.top + rect.height / 2);
      name(rect.left + rect.width * along);
      window.clearTimeout(rest);
      rest = window.setTimeout(settle, 650);
    }, 300);
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      stop();
      window.clearTimeout(rest);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [scrollWave]);

  const items: DockItemData[] = apps.map((app) => ({
    label: app.name,
    active: running,
    badge: badges[app.id],
    icon: (
      <img
        src={app.icon}
        alt=""
        draggable={false}
        className="pointer-events-none size-full select-none object-contain"
      />
    ),
    onClick:
      linkOut && app.href
        ? () => window.open(app.href, '_blank', 'noopener,noreferrer')
        : undefined,
  }));

  return (
    <div ref={box} className={cn('relative size-full', ignorePointer && 'pointer-events-none [&_*]:pointer-events-none', containerClassName)} style={labelSize ? ({ '--dock-label-size': `${labelSize}px` } as CSSProperties) : undefined}>
      <Dock items={items} tiles={false} {...dockProps} />
    </div>
  );
}
