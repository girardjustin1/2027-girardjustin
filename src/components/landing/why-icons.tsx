import { createElement, type CSSProperties, type SVGProps } from 'react';

import { cn } from '@/lib/utils';

export type WhyIconName = 'years' | 'founders' | 'layers' | 'components' | 'triangle' | 'prototype';

type Shape = ['path' | 'line' | 'rect' | 'circle', Record<string, number | string>];

/**
 * Line icons for the "Why Justin" cards, made for Justin with Higgsfield (GPT Image 2.6, SVG
 * output) on Dec 3 2026 from prompts written for each card: a window with a clock (years in
 * technology), a window with two speech bubbles (working with founders), three stacked sheets
 * (brand, interface, design system), nested boxes in code brackets (components as code) and a
 * window with a pointer and a spark (prototyping with AI). The shapes are as they were generated,
 * each in a 1024 box; `scale` is the group scale its file used and `stroke` its line weight.
 * A sixth was made the same way later that day for the card on working with project managers: a
 * triangle with a circle on each corner (scope, cost and time) and a check mark inside (quality).
 * It took the place of the nested boxes on the page; those stay in the set.
 */
const ICONS: Record<WhyIconName, { scale: number; stroke: number; shapes: Shape[] }> = {
  years: {
    scale: 21.3333,
    stroke: 2.0,
    shapes: [
      ['rect', { x: 4, y: 5, width: 40, height: 38, rx: 4 }],
      ['line', { x1: 4, y1: 14, x2: 44, y2: 14 }],
      ['circle', { cx: 26, cy: 28, r: 11 }],
      ['line', { x1: 26, y1: 28, x2: 26, y2: 21 }],
      ['line', { x1: 26, y1: 28, x2: 31, y2: 31 }],
      ['line', { x1: 26, y1: 17, x2: 26, y2: 18 }],
      ['line', { x1: 37, y1: 28, x2: 36, y2: 28 }],
      ['line', { x1: 26, y1: 39, x2: 26, y2: 38 }],
      ['line', { x1: 15, y1: 28, x2: 16, y2: 28 }],
    ],
  },
  founders: {
    scale: 21.3333,
    stroke: 2.0,
    shapes: [
      ['path', { d: 'M5 14V10Q5 6 9 6H35Q39 6 39 10V22' }],
      ['path', { d: 'M5 14V33Q5 37 9 37H20' }],
      ['line', { x1: 5, y1: 14, x2: 39, y2: 14 }],
      ['path', { d: 'M39 29V26Q39 22 35 22H25Q21 22 21 26V30Q21 33 24 33V37L28 33' }],
      ['path', { d: 'M32 29H40Q44 29 44 33V37Q44 40 41 40V44L37 40H32Q28 40 28 36' }],
      ['path', { d: 'M28 36V33Q28 29 32 29' }],
    ],
  },
  layers: {
    scale: 21.3333,
    stroke: 2.0,
    shapes: [
      ['path', { d: 'M12 28H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v4' }],
      ['circle', { cx: 9, cy: 9, r: 2 }],
      ['path', { d: 'M20 36h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v4' }],
      ['line', { x1: 17, y1: 16, x2: 29, y2: 16 }],
      ['rect', { x: 20, y: 20, width: 24, height: 24, rx: 4 }],
      ['rect', { x: 26, y: 26, width: 4, height: 4, rx: 0.5 }],
      ['rect', { x: 34, y: 26, width: 4, height: 4, rx: 0.5 }],
      ['rect', { x: 26, y: 34, width: 4, height: 4, rx: 0.5 }],
      ['rect', { x: 34, y: 34, width: 4, height: 4, rx: 0.5 }],
    ],
  },
  components: {
    scale: 1.0,
    stroke: 42.6667,
    shapes: [
      ['line', { x1: 213.333, y1: 384, x2: 85.333, y2: 512 }],
      ['line', { x1: 85.333, y1: 512, x2: 213.333, y2: 640 }],
      ['rect', { x: 288, y: 288, width: 448, height: 448, rx: 85.333 }],
      ['rect', { x: 384, y: 384, width: 256, height: 256, rx: 42.667 }],
      ['line', { x1: 810.667, y1: 384, x2: 938.667, y2: 512 }],
      ['line', { x1: 938.667, y1: 512, x2: 810.667, y2: 640 }],
    ],
  },
  triangle: {
    scale: 1.0,
    stroke: 42.6667,
    shapes: [
      ['line', { x1: 485.333, y1: 225.634, x2: 154.667, y2: 798.366 }],
      ['line', { x1: 538.667, y1: 225.634, x2: 869.333, y2: 798.366 }],
      ['line', { x1: 181.333, y1: 844.554, x2: 842.667, y2: 844.554 }],
      ['circle', { cx: 512, cy: 179.446, r: 53.333 }],
      ['circle', { cx: 128, cy: 844.554, r: 53.333 }],
      ['circle', { cx: 896, cy: 844.554, r: 53.333 }],
      ['path', { d: 'M405.333 554.667 L480 629.333 L640 458.667' }],
    ],
  },
  prototype: {
    scale: 1.0,
    stroke: 42.6667,
    shapes: [
      ['path', { d: 'M565 875H192C133 875 85 827 85 768V341C85 282 133 235 192 235H704C763 235 811 282 811 341' }],
      ['path', { d: 'M811 341V725' }],
      ['line', { x1: 85, y1: 384, x2: 811, y2: 384 }],
      ['path', { d: 'M576 635L600 870L651 813L738 939L787 906L703 783L778 769Z' }],
      ['line', { x1: 512, y1: 619, x2: 480, y2: 597 }],
      ['line', { x1: 579, y1: 557, x2: 575, y2: 522 }],
      ['path', { d: 'M869 77L891 139L939 160L891 181L869 245L848 181L789 160L848 139Z' }],
    ],
  },
};

export type DrawnIconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & { name: WhyIconName };

/**
 * One of the icons, drawing itself in. Its lines are traced one after another when an ancestor
 * marked `group` gets `data-in` (as the Why Grid's section does when it scrolls into view); `--d`
 * on it or above it, in ms, is when it starts. Before that nothing of it shows. With reduced motion
 * it is simply there. In the text colour. Decorative.
 */
export function DrawnIcon({ name, className, strokeWidth: _lineWeight, ...rest }: DrawnIconProps) {
  const icon = ICONS[name];
  return (
    <svg viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth={icon.stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest} className={cn(className)}>
      <g transform={icon.scale === 1 ? undefined : `scale(${icon.scale})`}>
        {icon.shapes.map(([tag, attrs], i) =>
          createElement(tag, {
            key: i,
            ...attrs,
            // Every line counts as one unit long, so one rule traces them all, whatever their size.
            pathLength: 1,
            className:
              'opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] group-data-[in]:opacity-100 group-data-[in]:[stroke-dashoffset:0] motion-reduce:!opacity-100 motion-reduce:![stroke-dashoffset:0] motion-reduce:!transition-none',
            style: {
              // A line shows only once its turn comes (a round end would otherwise show as a dot), then is traced.
              transition: `stroke-dashoffset 900ms cubic-bezier(0.3, 0, 0.2, 1) calc(var(--d, 0ms) + ${i * 110}ms), opacity 1ms linear calc(var(--d, 0ms) + ${i * 110}ms)`,
            } as CSSProperties,
          }),
        )}
      </g>
    </svg>
  );
}

/** The icon for a card, as a component the Why Grid can be given. */
export const drawnIcon = (name: WhyIconName) => {
  const Icon = (props: SVGProps<SVGSVGElement>) => <DrawnIcon {...props} name={name} />;
  Icon.displayName = `DrawnIcon(${name})`;
  return Icon;
};
