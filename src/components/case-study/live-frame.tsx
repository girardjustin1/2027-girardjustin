import { useEffect, useRef, useState } from 'react';

import BrowserWindow from '@/components/react-bits/browser-window';

/**
 * A live page (prototype screen or Storybook story) in an iframe, laid out at its design width
 * and scaled down to fit its container, so a 1440px desktop screen reads as itself.
 */
export function LiveFrame({ src, title, designWidth = 1440 }: { src: string; title: string; designWidth?: number }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = size.w ? size.w / designWidth : 0;

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden bg-white">
      {scale > 0 && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="absolute top-0 left-0 origin-top-left border-0"
          style={{ width: designWidth, height: size.h / scale, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

export type LiveTab = {
  /** Tab label. */
  title: string;
  /** Address shown in the bar (shortened). */
  url: string;
  /** The page loaded live. */
  src: string;
  /** Layout width for this tab (smaller = content shown larger). Defaults to the window's. */
  designWidth?: number;
};

/** React Bits Browser Window whose tabs are live screens. */
export function LiveBrowser({
  tabs,
  aspect = 1.6,
  autoplay = false,
  designWidth = 1440,
  accentColor = '#1F7F80',
}: {
  tabs: LiveTab[];
  aspect?: number;
  autoplay?: boolean;
  designWidth?: number;
  accentColor?: string;
}) {
  return (
    <BrowserWindow
      chrome="tabs"
      frame="inset"
      dots="mono"
      aspect={aspect}
      autoplay={autoplay}
      interval={9000}
      transition="fade"
      accentColor={accentColor}
      pages={tabs.map((t) => ({
        url: t.url,
        title: t.title,
        content: <LiveFrame src={t.src} title={t.title} designWidth={t.designWidth ?? designWidth} />,
      }))}
    />
  );
}
