import { createElement, useEffect, useRef, useSyncExternalStore, type CSSProperties, type SVGProps } from 'react';

import { cn } from '@/lib/utils';

export type WhyIconName = 'years' | 'founders' | 'layers' | 'components' | 'triangle' | 'prototype' | 'show' | 'decide' | 'plain' | 'lean' | 'learn' | 'team' | 'partner' | 'agents' | 'teach';

/**
 * How one shape of an icon keeps moving once the icon is drawn, over and over: turning about a
 * point (`spin`), moving off and back (`shift`: the places it passes through), or one of its
 * attributes going through `values`. `dur` is one round in seconds; `begin` delays the first round.
 */
type Loop = { dur: number; begin?: number } & ({ spin: [number, number] } | { shift: string } | { attr: string; values: string });

type Shape = ['path' | 'line' | 'rect' | 'circle', Record<string, number | string>, Loop?];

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
 * Five more were made that evening for the About page's convictions, from the pictures the GJ
 * Copywriter Agent wrote for each: a window holding a half-finished drawing and a pointer (`show`),
 * three cards with the middle one lifted and starred (`decide`), a dashed window and a solid one,
 * each with a blank tag (`plain`), a golf bag with three clubs (`lean`), and a bench with a stack
 * of blocks, a wrench and a spark (`learn`). Some of their shapes are dashed: those are not traced
 * like the rest but fade in at their turn, so the dashes stay.
 * Two more were made the same way for the About page's two blocks for readers: a round table seen
 * from above with five seats, one of them ticked (`team`: for whoever is building a team), and a
 * pencil at the start of a dashed path that leads past two milestones to a flag (`partner`: tell me
 * the goal, I propose the plan).
 * Two more on Dec 14 2026 for the rewritten "Why Justin" cards (Version B): three robot heads, the front one
 * larger (`agents`: "I bring my own team of AI agents"), and an open book over two layers with a dotted line
 * out to a robot head (`teach`: "The agents learn from a design system I keep teaching"). Higgsfield generated
 * candidates for both, but its results couldn't be fetched that day, so these were drawn by hand on the same
 * 48 grid and line weight as `years`: antenna tips that light in turn and eyes that blink; a dot carried from
 * the book to the robot.
 */
const ICONS: Record<WhyIconName, { scale: number; stroke: number; shapes: Shape[] }> = {
  years: {
    scale: 21.3333,
    stroke: 2.0,
    shapes: [
      ['rect', { x: 4, y: 5, width: 40, height: 38, rx: 4 }],
      ['line', { x1: 4, y1: 14, x2: 44, y2: 14 }],
      ['circle', { cx: 26, cy: 28, r: 11 }],
      ['line', { x1: 26, y1: 28, x2: 26, y2: 21 }, { spin: [26, 28], dur: 6 }],
      ['line', { x1: 26, y1: 28, x2: 31, y2: 31 }, { spin: [26, 28], dur: 72 }],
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
      ['path', { d: 'M39 29V26Q39 22 35 22H25Q21 22 21 26V30Q21 33 24 33V37L28 33' }, { shift: '0 0; 0 -1.5; 0 0; 0 0', dur: 3 }],
      ['path', { d: 'M32 29H40Q44 29 44 33V37Q44 40 41 40V44L37 40H32Q28 40 28 36' }, { shift: '0 0; 0 -1.5; 0 0; 0 0', dur: 3, begin: 1.5 }],
      ['path', { d: 'M28 36V33Q28 29 32 29' }, { shift: '0 0; 0 -1.5; 0 0; 0 0', dur: 3, begin: 1.5 }],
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
      ['rect', { x: 26, y: 26, width: 4, height: 4, rx: 0.5, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 1; 0; 0; 0', dur: 3.2 }],
      ['rect', { x: 34, y: 26, width: 4, height: 4, rx: 0.5, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 1; 0; 0; 0', dur: 3.2, begin: 0.8 }],
      ['rect', { x: 26, y: 34, width: 4, height: 4, rx: 0.5, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 1; 0; 0; 0', dur: 3.2, begin: 2.4 }],
      ['rect', { x: 34, y: 34, width: 4, height: 4, rx: 0.5, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 1; 0; 0; 0', dur: 3.2, begin: 1.6 }],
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
      ['circle', { cx: 512, cy: 179.446, r: 53.333 }, { attr: 'r', values: '53.333; 80; 53.333; 53.333; 53.333; 53.333; 53.333', dur: 3.6 }],
      ['circle', { cx: 128, cy: 844.554, r: 53.333 }, { attr: 'r', values: '53.333; 80; 53.333; 53.333; 53.333; 53.333; 53.333', dur: 3.6, begin: 2.4 }],
      ['circle', { cx: 896, cy: 844.554, r: 53.333 }, { attr: 'r', values: '53.333; 80; 53.333; 53.333; 53.333; 53.333; 53.333', dur: 3.6, begin: 1.2 }],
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
      ['path', { d: 'M576 635L600 870L651 813L738 939L787 906L703 783L778 769Z' }, { shift: '0 0; 0 0; -22 -22; 0 0', dur: 2.4 }],
      ['line', { x1: 512, y1: 619, x2: 480, y2: 597 }, { attr: 'stroke-opacity', values: '0.2; 0.2; 1; 0.2', dur: 2.4 }],
      ['line', { x1: 579, y1: 557, x2: 575, y2: 522 }, { attr: 'stroke-opacity', values: '0.2; 0.2; 1; 0.2', dur: 2.4 }],
      ['path', { d: 'M869 77L891 139L939 160L891 181L869 245L848 181L789 160L848 139Z' }, { spin: [866, 160], dur: 7 }],
    ],
  },
  agents: {
    scale: 21.3333,
    stroke: 2.0,
    shapes: [
      // The two behind, each hidden where the front one stands.
      ['path', { d: 'M13 28H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3' }],
      ['path', { d: 'M35 28h7a3 3 0 0 0 3-3v-8a3 3 0 0 0-3-3h-8a3 3 0 0 0-3 3v3' }],
      ['line', { x1: 10, y1: 14, x2: 10, y2: 10 }],
      ['line', { x1: 38, y1: 14, x2: 38, y2: 10 }],
      // The one in front, larger.
      ['rect', { x: 13, y: 20, width: 22, height: 20, rx: 4 }],
      ['line', { x1: 24, y1: 20, x2: 24, y2: 13.5 }],
      ['line', { x1: 20.5, y1: 34.5, x2: 27.5, y2: 34.5 }],
      // Eyes that blink, the front pair a beat after the others.
      ['circle', { cx: 7.5, cy: 21, r: 1.1 }, { attr: 'r', values: '1.1; 1.1; 0.2; 1.1; 1.1', dur: 4.2, begin: 0.6 }],
      ['circle', { cx: 11.5, cy: 21, r: 1.1 }, { attr: 'r', values: '1.1; 1.1; 0.2; 1.1; 1.1', dur: 4.2, begin: 0.6 }],
      ['circle', { cx: 36.5, cy: 21, r: 1.1 }, { attr: 'r', values: '1.1; 1.1; 0.2; 1.1; 1.1', dur: 4.2, begin: 2.2 }],
      ['circle', { cx: 40.5, cy: 21, r: 1.1 }, { attr: 'r', values: '1.1; 1.1; 0.2; 1.1; 1.1', dur: 4.2, begin: 2.2 }],
      ['circle', { cx: 19.5, cy: 28.5, r: 1.6 }, { attr: 'r', values: '1.6; 1.6; 0.3; 1.6; 1.6', dur: 4.2, begin: 1.4 }],
      ['circle', { cx: 28.5, cy: 28.5, r: 1.6 }, { attr: 'r', values: '1.6; 1.6; 0.3; 1.6; 1.6', dur: 4.2, begin: 1.4 }],
      // Antenna tips that light up in turn.
      ['circle', { cx: 10, cy: 8.5, r: 1.5, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 1; 0; 0; 0', dur: 3.2 }],
      ['circle', { cx: 24, cy: 11.5, r: 2, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 1; 0; 0; 0', dur: 3.2, begin: 0.8 }],
      ['circle', { cx: 38, cy: 8.5, r: 1.5, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 1; 0; 0; 0', dur: 3.2, begin: 1.6 }],
    ],
  },
  teach: {
    scale: 21.3333,
    stroke: 2.0,
    shapes: [
      // An open book over two layers: the system, written down.
      ['path', { d: 'M15 12c-3-3-7-3.5-11-2v21c4-1.5 8-1 11 2Z' }],
      ['path', { d: 'M15 12c3-3 7-3.5 11-2v21c-4-1.5-8-1-11 2Z' }],
      ['line', { x1: 18, y1: 16, x2: 23, y2: 15 }],
      ['line', { x1: 18, y1: 20.5, x2: 23, y2: 19.5 }],
      ['line', { x1: 18, y1: 25, x2: 21.5, y2: 24.5 }],
      ['line', { x1: 4, y1: 37, x2: 26, y2: 37 }],
      ['line', { x1: 6, y1: 41.5, x2: 24, y2: 41.5 }],
      // The robot that learns from it.
      ['rect', { x: 33, y: 15, width: 12, height: 12, rx: 3 }],
      ['line', { x1: 39, y1: 15, x2: 39, y2: 11 }],
      ['circle', { cx: 36.8, cy: 21, r: 1.1 }],
      ['circle', { cx: 41.2, cy: 21, r: 1.1 }],
      ['circle', { cx: 39, cy: 9.5, r: 1.5, fill: 'currentColor', 'fill-opacity': 0 }, { attr: 'fill-opacity', values: '0; 0; 1; 0; 0', dur: 2.4 }],
      // The line between them, and what travels along it.
      ['line', { x1: 28.5, y1: 21, x2: 32, y2: 21, 'stroke-dasharray': '0.1 1.75' }],
      ['circle', { cx: 28.5, cy: 21, r: 1.1, fill: 'currentColor', stroke: 'none' }, { attr: 'cx', values: '28.5; 28.5; 32; 32', dur: 2.4 }],
    ],
  },
  // The five drawings for the About page's convictions (see the note above the set).
  show: {
    scale: 1.0,
    stroke: 32.0,
    shapes: [
      ['path', { d: 'M 770 816 H 160 Q 112 816 112 768 V 192 Q 112 144 160 144 H 832 Q 880 144 880 192 V 762' }],
      ['line', { x1: 112, y1: 272, x2: 880, y2: 272 }],
      ['circle', { cx: 176, cy: 208, r: 1 }],
      ['circle', { cx: 240, cy: 208, r: 1 }],
      ['circle', { cx: 304, cy: 208, r: 1 }],
      ['circle', { cx: 304, cy: 432, r: 80 }],
      ['rect', { x: 224, y: 592, width: 160, height: 160 }],
      ['path', { d: 'M 656 352 L 560 512 H 752 Z', 'stroke-dasharray': '32 32' }],
      ['rect', { x: 560, y: 592, width: 192, height: 112, 'stroke-dasharray': '32 32' }],
      ['path', { d: 'M 752 688 L 784 912 L 832 848 L 896 928 L 944 896 L 880 816 L 944 800 Z' }, { shift: '0 0; 0 0; -20 -20; 0 0', dur: 2.4 }],
      ['line', { x1: 688, y1: 688, x2: 656, y2: 672 }, { attr: 'stroke-opacity', values: '0.2; 0.2; 1; 0.2', dur: 2.4 }],
      ['line', { x1: 752, y1: 624, x2: 736, y2: 592 }, { attr: 'stroke-opacity', values: '0.2; 0.2; 1; 0.2', dur: 2.4 }],
    ],
  },
  decide: {
    scale: 1.0,
    stroke: 32.0,
    shapes: [
      ['path', { d: 'M 336 240 L 164 296 Q 134 306 144 336 L 304 828 Q 314 858 344 848 L 590 768' }],
      ['path', { d: 'M 688 240 L 860 296 Q 890 306 880 336 L 720 828 Q 710 858 680 848 L 434 768' }],
      ['rect', { x: 336, y: 144, width: 352, height: 624, rx: 32 }],
      ['path', { d: 'M 512 392 L 532 433 L 578 440 L 545 472 L 553 518 L 512 496 L 471 518 L 479 472 L 446 440 L 492 433 Z' }, { spin: [512, 458], dur: 9 }],
    ],
  },
  plain: {
    scale: 1.0,
    stroke: 32.0,
    shapes: [
      ['rect', { x: 64, y: 208, width: 400, height: 416, rx: 32, 'stroke-dasharray': '32 32' }],
      ['line', { x1: 64, y1: 304, x2: 464, y2: 304, 'stroke-dasharray': '32 32' }],
      ['rect', { x: 560, y: 208, width: 400, height: 416, rx: 32 }],
      ['line', { x1: 560, y1: 304, x2: 960, y2: 304 }],
      ['line', { x1: 264, y1: 624, x2: 264, y2: 720 }],
      ['path', { d: 'M 248 704 L 280 704 Q 288 704 296 712 L 320 736 Q 328 744 328 752 L 328 800 Q 328 816 312 816 L 216 816 Q 200 816 200 800 L 200 752 Q 200 744 208 736 L 232 712 Q 240 704 248 704 Z' }],
      ['circle', { cx: 264, cy: 736, r: 16 }],
      ['line', { x1: 760, y1: 624, x2: 760, y2: 720 }],
      ['path', { d: 'M 744 704 L 776 704 Q 784 704 792 712 L 816 736 Q 824 744 824 752 L 824 800 Q 824 816 808 816 L 712 816 Q 696 816 696 800 L 696 752 Q 696 744 704 736 L 728 712 Q 736 704 744 704 Z' }],
      ['circle', { cx: 760, cy: 736, r: 16 }],
    ],
  },
  lean: {
    scale: 1.0,
    stroke: 32.0,
    shapes: [
      ['path', { d: 'M 352 416 C 352 384 640 384 640 416 L 608 896 C 605 944 317 944 320 896 Z' }],
      ['path', { d: 'M 352 416 C 352 456 637 456 640 416' }],
      ['path', { d: 'M 408 576 L 520 584 Q 552 586 550 618 L 536 810 Q 534 842 502 840 L 390 832 Q 358 830 360 798 L 374 606 Q 376 574 408 576 Z' }],
      ['path', { d: 'M 638 480 C 802 488 788 744 620 784' }],
      ['path', { d: 'M 416 398 L 392 192' }],
      ['path', { d: 'M 392 192 C 363 214 312 204 304 166 C 295 124 332 88 374 96 C 414 102 430 149 392 192 Z' }],
      ['path', { d: 'M 512 398 L 512 224 L 576 176 L 592 224 L 528 256' }],
      ['path', { d: 'M 592 400 L 624 288' }],
      ['path', { d: 'M 592 288 L 688 288 L 688 256 L 592 256 Z' }],
    ],
  },
  team: {
    scale: 1.0,
    stroke: 32.0,
    shapes: [
      ['circle', { cx: 512, cy: 512, r: 220 }],
      // The seats lean in to the table one after another, the ticked one first.
      ['circle', { cx: 512, cy: 182, r: 70 }, { shift: '0 0; 0 16; 0 0; 0 0', dur: 6 }],
      ['circle', { cx: 825.85, cy: 410.02, r: 60 }, { shift: '0 0; -15 5; 0 0; 0 0', dur: 6, begin: 0.5 }],
      ['circle', { cx: 705.97, cy: 778.98, r: 60 }, { shift: '0 0; -9 -13; 0 0; 0 0', dur: 6, begin: 1 }],
      ['circle', { cx: 318.03, cy: 778.98, r: 60 }, { shift: '0 0; 9 -13; 0 0; 0 0', dur: 6, begin: 1.5 }],
      ['circle', { cx: 198.15, cy: 410.02, r: 60 }, { shift: '0 0; 15 5; 0 0; 0 0', dur: 6, begin: 2 }],
      ['path', { d: 'M622 170 L644 192 L688 144' }, { shift: '0 0; 0 16; 0 0; 0 0', dur: 6 }],
    ],
  },
  partner: {
    scale: 1.0,
    stroke: 32.0,
    shapes: [
      // The pencil, which sets off along the path and comes back.
      ['path', { d: 'M144 864 L164 784 L304 644 Q316 632 328 644 L364 680 Q376 692 364 704 L224 844 Z' }, { shift: '0 0; 14 -14; 0 0; 0 0', dur: 4 }],
      ['line', { x1: 164, y1: 784, x2: 224, y2: 844 }, { shift: '0 0; 14 -14; 0 0; 0 0', dur: 4 }],
      ['line', { x1: 280, y1: 668, x2: 340, y2: 728 }, { shift: '0 0; 14 -14; 0 0; 0 0', dur: 4 }],
      ['path', { d: 'M344 840 C600 840 664 694 556 574 S532 336 776 336', 'stroke-dasharray': '44 44' }],
      // The milestones swell in turn, and then the flag lifts.
      ['circle', { cx: 688, cy: 672, r: 28 }, { attr: 'r', values: '28; 28; 38; 28; 28', dur: 4, begin: 0.4 }],
      ['circle', { cx: 432, cy: 456, r: 28 }, { attr: 'r', values: '28; 28; 38; 28; 28', dur: 4, begin: 0.9 }],
      ['line', { x1: 776, y1: 336, x2: 776, y2: 144 }],
      ['path', { d: 'M776 144 H912 L872 200 L912 256 H776' }, { attr: 'd', values: 'M776 144 H912 L872 200 L912 256 H776; M776 144 H912 L872 200 L912 256 H776; M776 144 H924 L880 200 L924 256 H776; M776 144 H912 L872 200 L912 256 H776; M776 144 H912 L872 200 L912 256 H776', dur: 4, begin: 1.4 }],
    ],
  },
  learn: {
    scale: 1.0,
    stroke: 32.0,
    shapes: [
      ['line', { x1: 112, y1: 736, x2: 912, y2: 736 }],
      ['line', { x1: 176, y1: 736, x2: 176, y2: 912 }],
      ['line', { x1: 848, y1: 736, x2: 848, y2: 912 }],
      ['path', { d: 'M 256 736 L 256 416 L 416 416 L 416 736 M 256 576 L 576 576 L 576 736' }],
      ['rect', { x: 432, y: 272, width: 160, height: 160, 'stroke-dasharray': '32 32' }, { shift: '0 0; 0 -16; 0 0', dur: 2.6 }],
      ['path', { d: 'M 512 112 L 528 160 L 576 176 L 528 192 L 512 240 L 496 192 L 448 176 L 496 160 Z' }, { spin: [512, 176], dur: 7 }],
      ['path', { d: 'M 672 704 A 24 24 0 0 1 672 656 L 784 656 C 800 624 832 624 864 640 L 832 656 L 832 688 L 864 704 C 832 720 800 720 784 704 Z' }],
    ],
  },
};

export type DrawnIconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  name: WhyIconName;
  /** Keep moving once drawn: a clock's hands turning, a pointer pressing, and so on. Default true. */
  loop?: boolean;
  /** How heavy the lines are, as a share of the icon's own weight. Drawn large, an icon wants lighter lines (0.5, say). Default 1. */
  weight?: number;
};

const REDUCED = '(prefers-reduced-motion: reduce)';
const watchReduced = (notify: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};

/** The moving part of a shape, as an animation element inside it. */
function loopOf(loop: Loop) {
  const shared = { dur: `${loop.dur}s`, begin: `${loop.begin ?? 0}s`, repeatCount: 'indefinite' };
  if ('spin' in loop) {
    const [x, y] = loop.spin;
    return <animateTransform attributeName="transform" type="rotate" from={`0 ${x} ${y}`} to={`360 ${x} ${y}`} {...shared} />;
  }
  if ('shift' in loop) return <animateTransform attributeName="transform" type="translate" values={loop.shift} calcMode="spline" keySplines={easeFor(loop.shift)} {...shared} />;
  return <animate attributeName={loop.attr} values={loop.values} calcMode="spline" keySplines={easeFor(loop.values)} {...shared} />;
}
/** A soft ease between each pair of values. */
const easeFor = (values: string) => Array(values.split(';').length - 1).fill('0.4 0 0.2 1').join('; ');

/**
 * One of the icons, drawing itself in. Its lines are traced one after another when an ancestor
 * marked `group` gets `data-in` (as the Why Grid's section does when it scrolls into view); `--d`
 * on it or above it, in ms, is when it starts. Before that nothing of it shows. Once drawn, part of
 * it keeps moving, over and over (`loop`): the clock's hands turn, the speech bubbles bob in turn,
 * the tiles light up one after another, the triangle's corners swell in turn, the pointer presses
 * and its spark turns. The moving rests while the icon is off screen. With reduced motion it is
 * simply there, and still. In the text colour. Decorative.
 */
export function DrawnIcon({ name, loop = true, weight = 1, className, strokeWidth: _lineWeight, ...rest }: DrawnIconProps) {
  const icon = ICONS[name];
  const svg = useRef<SVGSVGElement>(null);
  const reduced = useSyncExternalStore(
    watchReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  const moving = loop && !reduced;
  // Off screen, the moving parts rest.
  useEffect(() => {
    const el = svg.current;
    if (!el || !moving || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) el.unpauseAnimations();
        else el.pauseAnimations();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [moving]);
  return (
    <svg ref={svg} viewBox="0 0 1024 1024" fill="none" stroke="currentColor" strokeWidth={icon.stroke * weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" data-loop={moving ? '' : undefined} {...rest} className={cn(className)}>
      <g transform={icon.scale === 1 ? undefined : `scale(${icon.scale})`}>
        {icon.shapes.map(([tag, attrs, move], i) => {
          // A dashed shape keeps its dashes: it cannot be traced like the others, so it fades in at its turn.
          const dashed = 'stroke-dasharray' in attrs;
          const { 'stroke-dasharray': dashes, 'fill-opacity': fillOpacity, ...plain } = attrs;
          return createElement(
            tag,
            {
              key: i,
              ...plain,
              strokeDasharray: dashes,
              fillOpacity,
              // Every line counts as one unit long, so one rule traces them all, whatever their size.
              pathLength: dashed ? undefined : 1,
              className: dashed
                ? 'opacity-0 group-data-[in]:opacity-100 motion-reduce:!opacity-100 motion-reduce:!transition-none'
                : 'opacity-0 [stroke-dasharray:1] [stroke-dashoffset:1] group-data-[in]:opacity-100 group-data-[in]:[stroke-dashoffset:0] motion-reduce:!opacity-100 motion-reduce:![stroke-dashoffset:0] motion-reduce:!transition-none',
              style: {
                // A line shows only once its turn comes (a round end would otherwise show as a dot), then is traced.
                transition: dashed
                  ? `opacity 600ms ease calc(var(--d, 0ms) + ${i * 110}ms)`
                  : `stroke-dashoffset 900ms cubic-bezier(0.3, 0, 0.2, 1) calc(var(--d, 0ms) + ${i * 110}ms), opacity 1ms linear calc(var(--d, 0ms) + ${i * 110}ms)`,
              } as CSSProperties,
            },
            move && moving ? loopOf(move) : undefined,
          );
        })}
      </g>
    </svg>
  );
}

/** The icon for a card, as a component the Why Grid can be given. */
export const drawnIcon = (name: WhyIconName, weight = 1) => {
  const Icon = (props: SVGProps<SVGSVGElement>) => <DrawnIcon {...props} name={name} weight={weight} />;
  Icon.displayName = `DrawnIcon(${name})`;
  return Icon;
};
