/** Type scale and page frame shared by the landing page's sections (the same values as the About draft). */
export const LABEL = 'text-[clamp(12px,1vw,14.4px)] leading-none font-semibold tracking-normal uppercase text-muted-foreground';
export const H2 = 'font-heading text-[clamp(36px,5vw,72px)] leading-none font-medium tracking-[-0.02em] text-balance';
export const H3 = 'font-heading text-[clamp(24px,2.5vw,36px)] leading-[1.05] font-medium tracking-[-0.02em]';
export const LEAD = 'text-[clamp(20px,1.75vw,25.2px)] leading-[1.25] tracking-[-0.015em]';
export const BODY_LARGE = 'text-[clamp(17px,1.6vw,23px)] leading-[1.3] tracking-[0.01em]';
export const BODY = 'text-[clamp(16px,1.25vw,18px)] leading-[1.45]';
export const CONTAINER = 'mx-auto w-full max-w-[1600px] px-[clamp(20px,5vw,80px)]';
export const SECTION = 'py-[clamp(56px,8vw,128px)]';
/** Large round corners for cards and panels. */
export const ROUND = 'rounded-[clamp(20px,2.4vw,36px)]';

/** A link drawn as a pill. `main` fills it. */
export const pill = (main: boolean) =>
  [
    'inline-flex h-[clamp(44px,3.6vw,56px)] items-center rounded-full border px-[clamp(20px,2vw,32px)] text-[clamp(15px,1.25vw,18px)] font-medium outline-offset-4 transition-colors',
    main ? 'border-foreground bg-foreground text-background hover:bg-foreground/85' : 'border-foreground/25 hover:border-foreground',
  ].join(' ');
