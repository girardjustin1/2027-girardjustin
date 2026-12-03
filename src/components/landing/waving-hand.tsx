import type { SVGProps } from 'react';

import { cn } from '@/lib/utils';

/**
 * A waving hand, as an emoji beside a greeting: it swings from the wrist a few times, rests, and
 * waves again. The size of the text it is put in (1em square). Still with reduced motion.
 * Decorative: the greeting beside it says hello in words.
 * The drawing was made for Justin with Higgsfield (GPT Image 2.6, SVG output) on Dec 3 2026; its
 * shapes are as generated, in a 1024 box. The waving is this site's own.
 */
export function WavingHand({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1024 1024"
      aria-hidden="true"
      focusable="false"
      data-waving-hand=""
      {...rest}
      // It turns about the wrist, at the foot of the palm.
      className={cn('inline-block size-[1em] origin-[55%_88%] animate-wave align-[-0.12em] motion-reduce:animate-none', className)}
    >
      <path
        d="M288 516 C309 402 356 224 390 130 C405 88 430 65 462 65 C501 63 527 92 527 130 C527 166 483 315 447 441 L573 106 C590 59 610 24 645 24 C683 24 705 53 700 91 C697 116 637 294 579 466 L713 157 C730 117 753 94 783 95 C823 97 839 128 831 167 C823 202 758 376 706 527 L805 302 C821 267 847 244 875 250 C910 253 932 282 924 321 C918 348 837 551 798 682 C770 784 739 859 674 917 C626 960 572 986 509 986 C412 986 330 955 269 895 C202 830 177 753 160 665 C145 584 133 532 89 473 C63 439 51 416 64 386 C77 354 112 340 142 346 C199 355 229 395 254 446 C267 472 277 499 288 516 Z"
        fill="#FFC83D"
        stroke="#D99A13"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="none" stroke="#D99A13" strokeWidth="16" strokeLinecap="round">
        <path d="M377 537 C485 537 610 590 686 666" />
        <path d="M334 650 C414 682 475 738 499 819" />
      </g>
    </svg>
  );
}
