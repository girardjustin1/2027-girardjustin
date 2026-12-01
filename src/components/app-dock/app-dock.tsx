import Dock, { type DockItemData, type DockProps } from '@/components/react-bits/Dock';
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
  ...dockProps
}: AppDockProps) {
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
    <div className={cn('relative size-full', containerClassName)}>
      <Dock items={items} tiles={false} {...dockProps} />
    </div>
  );
}
