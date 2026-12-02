import { cn } from '@/lib/utils';

import { AppDock } from './app-dock';

/**
 * The App Dock presented as a section block: Justin's apps on a soft "desktop" panel,
 * magnifying on hover with each app's name. Used on the Resume page (Tools) and reusable elsewhere.
 */
export function Toolkit({ className, caption }: { className?: string; caption?: string }) {
  return (
    <figure className={cn('flex flex-col gap-3', className)}>
      <div className="relative h-40 overflow-hidden rounded-sm border border-border bg-[radial-gradient(120%_140%_at_50%_0%,var(--color-muted)_0%,var(--color-background)_70%)]">
        <AppDock
          theme="light"
          position="bottom"
          baseItemSize={48}
          magnification={72}
          distance={160}
          running
          linkOut
        />
      </div>
      {caption && <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}
