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
   * each showing its name as it peaks. The swell is held to a few icons a second, so when the page
   * is scrolled past quickly it follows behind and every name can still be read; when the scrolling
   * stops with the dock in view, the icon it has reached stays swollen with its name up. An icon
   * left swollen under a pointer is let go when the page scrolls it away from that pointer. Off
   * with reduced motion.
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

/** With `scrollWave`: the most icons the swell passes in a second, so a name stays up about four tenths of a second. */
const ICONS_A_SECOND = 2.5;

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
    /** Where the swell is along the dock (0 to 1), where the scroll wants it, and the scroll's last word, in or out of range. */
    let at = 0;
    let want = 0;
    let raw = 0;
    let chase = 0;
    let before = 0;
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
      cancelAnimationFrame(chase);
      chase = 0;
      if (swell) {
        tell('pointerleave');
        name(null);
      }
      swell = false;
    };
    /** Puts the swell where it is now. */
    const show = () => {
      const rect = root.getBoundingClientRect();
      tell('pointermove', rect.left + rect.width * at, rect.top + rect.height / 2);
      name(rect.left + rect.width * at);
    };
    /**
     * The swell goes after the place the scroll wants it, no faster than a few icons a second: however
     * fast the page is scrolled past, each name stays up long enough to be read. It runs off the end
     * of the dock only once the scroll has gone past that end.
     */
    const run = (now: number) => {
      const most = (ICONS_A_SECOND / Math.max(1, icons().length)) * Math.min(0.05, (now - before) / 1000);
      before = now;
      at += Math.max(-most, Math.min(most, want - at));
      show();
      if (Math.abs(want - at) > 0.0005) {
        chase = requestAnimationFrame(run);
        return;
      }
      chase = 0;
      if (raw <= 0 || raw >= 1) settle();
    };
    const onPointer = (e: PointerEvent) => {
      if (!e.isTrusted) return;
      real.x = e.clientX;
      real.y = e.clientY;
      real.on = root.contains(e.target as Node);
      if (real.on && swell) {
        cancelAnimationFrame(chase);
        chase = 0;
        swell = false;
        name(null);
      }
    };
    const stop = onScrollFrames(() => {
      const under = real.x >= 0 ? document.elementFromPoint(real.x, real.y) : null;
      if (under && root.contains(under)) {
        // The page moved under a pointer that is on the dock: it is over another part of it now.
        real.on = true;
        cancelAnimationFrame(chase);
        chase = 0;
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
      const was = raw;
      raw = along;
      // Out of the window altogether: nothing to show.
      if (rect.bottom < 0 || rect.top > window.innerHeight) return settle();
      if (!swell) {
        // Not in range, and nothing running: at rest. Otherwise it starts from the end it came in by.
        if (along <= 0 || along >= 1) return;
        at = was <= 0 ? 0 : was >= 1 ? 1 : along;
        swell = true;
      }
      want = Math.max(0, Math.min(1, along));
      // While the page moves the swell is redrawn where it is (the dock has moved under it).
      show();
      if (!chase) {
        before = performance.now();
        chase = requestAnimationFrame(run);
      }
    }, 300);
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      stop();
      cancelAnimationFrame(chase);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [scrollWave]);

  // A finger on an icon shows its name, as a pointer resting on it does (Justin, Dec 4 2026, on his phone:
  // "Can we also add the app label too"). It stays up with the swell until a touch lands anywhere else.
  useEffect(() => {
    const root = box.current?.querySelector<HTMLElement>('[role="toolbar"]');
    if (!root || ignorePointer) return;
    // The dock swells under a pointer it is told about; a touch is told as a pointer resting on the icon,
    // so every phone swells it the same way (some send the dock no move for a tap).
    const tell = (type: 'pointermove' | 'pointerleave', x = 0, y = 0) => root.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerType: 'mouse' }));
    let held: HTMLElement | null = null;
    let frame = 0;
    const clear = () => {
      root.querySelectorAll('[data-tapped]').forEach((icon) => icon.removeAttribute('data-tapped'));
      cancelAnimationFrame(frame);
      if (held) tell('pointerleave');
      held = null;
    };
    const hold = () => {
      if (!held) return;
      const at = held.getBoundingClientRect();
      tell('pointermove', at.left + at.width / 2, at.top + at.height / 2);
    };
    const onTouch = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      const icon = (event.target as Element | null)?.closest<HTMLElement>('[aria-label]');
      clear();
      if (!icon || !root.contains(icon) || icon === root) return;
      icon.setAttribute('data-tapped', '');
      held = icon;
      // The first move wakes the dock and the next swells it.
      hold();
      frame = requestAnimationFrame(hold);
    };
    // A finger lifting can tell the dock the pointer has left: keep the tapped icon swollen until the next touch.
    const onLeave = (event: PointerEvent) => {
      if (held && event.isTrusted && event.pointerType !== 'mouse') frame = requestAnimationFrame(hold);
    };
    window.addEventListener('pointerdown', onTouch, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointerdown', onTouch);
      root.removeEventListener('pointerleave', onLeave);
      clear();
    };
  }, [ignorePointer]);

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
