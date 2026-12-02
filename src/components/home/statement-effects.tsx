import { useEffect, useRef, type CSSProperties } from 'react';

import BlurHighlight, { type BlurHighlightRef } from '@/components/react-bits/blur-highlight';
import CipherReveal from '@/components/react-bits/cipher-reveal';
import GhostType from '@/components/react-bits/ghost-type';
import GlyphLottery from '@/components/react-bits/glyph-lottery';
import LuminousType, { type LuminousTypeHandle } from '@/components/react-bits/luminous-type';
import SignalType from '@/components/react-bits/signal-type';
import StaggeredText from '@/components/react-bits/staggered-text';

import { usePrefersReducedMotion, type TextReveal } from './card-reveal';

/**
 * Intro animation for the home page statement. All are React Bits (Pro) text components,
 * DOM only (no WebGL), with the real sentence kept in the DOM for screen readers.
 */
export type StatementEffect =
  | 'none'
  | 'cipher'
  | 'blur-words'
  | 'highlight'
  | 'typewriter'
  | 'lottery'
  | 'spotlight'
  | 'signal';

export const STATEMENT_EFFECTS = [
  'none',
  'cipher',
  'blur-words',
  'highlight',
  'typewriter',
  'lottery',
  'spotlight',
  'signal',
] as const satisfies readonly StatementEffect[];

/** Caption effect that belongs to the same family as each headline effect. */
export const CAPTION_FOR_STATEMENT: Record<StatementEffect, TextReveal> = {
  none: 'none',
  cipher: 'cipher',
  'blur-words': 'stagger',
  highlight: 'stagger',
  typewriter: 'cipher',
  lottery: 'lottery',
  spotlight: 'stagger',
  signal: 'signal',
};

const BRAND = 'var(--color-brand)';
const HIGHLIGHT_TINT = 'color-mix(in oklab, var(--color-brand) 26%, transparent)';

/** The h1 sets size, weight, tracking and leading; the effects inherit all four. */
const INHERIT_TYPE: CSSProperties = {
  fontSize: 'inherit',
  fontWeight: 'inherit',
  letterSpacing: 'inherit',
  lineHeight: 'inherit',
};

/** Matches `leading-[1.12]` on the home page h1 (the reel effect needs the number). */
const STATEMENT_LEADING = 1.12;

/** "I design products" + " and build the design systems behind them." */
function splitForTyping(statement: string): [string, string] {
  const words = statement.split(' ');
  if (words.length < 5) return [statement, ''];
  return [words.slice(0, 3).join(' '), ` ${words.slice(3).join(' ')}`];
}

function Highlight({ text, phrase }: { text: string; phrase?: string }) {
  const ref = useRef<BlurHighlightRef>(null);
  // The headline is above the fold: start on mount instead of waiting for the in-view margin.
  useEffect(() => ref.current?.trigger(), []);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        <BlurHighlight
          ref={ref}
          highlightedBits={phrase && text.includes(phrase) ? [phrase] : []}
          highlightColor={HIGHLIGHT_TINT}
          blurAmount={10}
          blurDuration={0.9}
          highlightDelay={0.8}
          highlightDuration={1.1}
          viewportOptions={{ once: true, amount: 0.3 }}
        >
          {text}
        </BlurHighlight>
      </span>
    </>
  );
}

function Spotlight({ text }: { text: string }) {
  const ref = useRef<LuminousTypeHandle>(null);
  // Let the light drift over the dim sentence, then bring the whole line up to full contrast.
  useEffect(() => {
    const id = window.setTimeout(() => ref.current?.lightsOn(), 1500);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <LuminousType
      ref={ref}
      as="span"
      text={text}
      align="left"
      maxWidth=""
      tint={BRAND}
      baseOpacity={0.22}
      radius={3.2}
      softness={0.7}
      trail={0.6}
      driftSpeed={2.2}
      clickToReveal={false}
      style={INHERIT_TYPE}
    />
  );
}

export function StatementText({
  text,
  effect,
  highlightPhrase = 'design systems',
}: {
  text: string;
  effect: StatementEffect;
  /** Phrase marked by the 'highlight' effect (ignored when the statement does not contain it). */
  highlightPhrase?: string;
}) {
  const reduced = usePrefersReducedMotion();
  if (effect === 'none') return <>{text}</>;

  switch (effect) {
    case 'cipher':
      return (
        <CipherReveal
          text={text}
          align="left"
          fontSize="inherit"
          fontWeight={400}
          letterSpacing="-0.025em"
          lineHeight={1.12}
          trigger="mount"
          hover="trail"
          duration={1.6}
        />
      );

    case 'blur-words':
      // StaggeredText checks reduced motion itself but still starts transparent; skip it entirely.
      if (reduced) return <>{text}</>;
      return (
        <>
          <span className="sr-only">{text}</span>
          {/* Each word carries a trailing space; the extra width keeps the line breaks of the plain sentence. */}
          <span aria-hidden className="-mr-[0.3em] block">
            <StaggeredText
              as="span"
              text={text}
              segmentBy="words"
              delay={75}
              duration={0.8}
              easing={[0.2, 0.7, 0.2, 1]}
              from={{ opacity: 0, y: 18, filter: 'blur(12px)' }}
              to={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            />
          </span>
        </>
      );

    case 'highlight':
      // BlurHighlight does not check reduced motion: show the marked sentence, still.
      if (reduced) {
        const at = text.indexOf(highlightPhrase);
        if (at < 0) return <>{text}</>;
        return (
          <>
            {text.slice(0, at)}
            <span style={{ backgroundImage: `linear-gradient(${HIGHLIGHT_TINT}, ${HIGHLIGHT_TINT})` }}>
              {highlightPhrase}
            </span>
            {text.slice(at + highlightPhrase.length)}
          </>
        );
      }
      return <Highlight text={text} phrase={highlightPhrase} />;

    case 'typewriter': {
      const [lead, rest] = splitForTyping(text);
      return (
        <GhostType
          as="span"
          text={lead}
          completions={rest ? [rest] : []}
          align="left"
          accentColor={BRAND}
          typeSpeed={42}
          streamSpeed={80}
          thinkDelay={350}
          acceptDelay={700}
          loop={false}
          startOnView={false}
          pauseOnHover={false}
          hint={Boolean(rest)}
          className="text-[length:inherit] leading-[inherit] font-[inherit] tracking-[inherit]"
          style={INHERIT_TYPE}
        />
      );
    }

    case 'lottery':
      return (
        <GlyphLottery
          text={text}
          align="left"
          trigger="mount"
          accentColor={BRAND}
          duration={0.45}
          stagger={0.028}
          bounce={0.25}
          blur={0.5}
          flash={0.5}
          flickable={false}
          lineHeight={STATEMENT_LEADING}
          style={{ ...INHERIT_TYPE, lineHeight: STATEMENT_LEADING }}
        />
      );

    case 'spotlight':
      return <Spotlight text={text} />;

    case 'signal':
      return (
        <SignalType
          text={text}
          trigger="mount"
          order="start"
          unlit="dim"
          outlineOpacity={0.14}
          glowColor={BRAND}
          glow={0.12}
          glowSize={0.5}
          flash={0.7}
          flickers={2}
          stagger={0.03}
          delay={0.1}
          interference={0.5}
          instability={0}
          clickCycle={false}
        />
      );
  }
}
