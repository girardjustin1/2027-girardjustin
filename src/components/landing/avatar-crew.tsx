import { BotAvatar, type BotAvatarProps, type BotAvatarType } from 'bot-avatars';
import { useEffect, useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

export type CrewMember = { type: BotAvatarType; color: string };

export type AvatarCrewProps = {
  /** The one in the middle, who is there from the start: its own settings. */
  lead: Omit<BotAvatarProps, 'size'>;
  /**
   * The four who join it, two on each side, left to right. Leave out and four are picked afresh on
   * each visit: a shape and a colour each, no two alike.
   */
  friends?: CrewMember[];
  /** A name for the group, read by screen readers. Default: the lead with four friends. */
  label?: string;
  className?: string;
};

/** Shapes and colours the four may take. Flat, like the lead: only the outline and the colour differ. */
const SHAPES: BotAvatarType[] = ['clover', 'flower', 'square', 'blob', 'ghost', 'drop', 'star', 'hexagon', 'cat', 'cloud', 'pill', 'pebble', 'triangle'];
const COLOURS = ['#21bd78', '#ff6b4a', '#ffc83d', '#8b7bff', '#3d9bff', '#ff8fc7', '#12b5a6'];

const shuffled = <T,>(list: T[]) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
/** Four at random, each with a shape and a colour of its own. */
const pickFour = (): CrewMember[] => {
  const shapes = shuffled(SHAPES);
  const colours = shuffled(COLOURS);
  return [0, 1, 2, 3].map((i) => ({ type: shapes[i], color: colours[i] }));
};

/** Where each of the four stands: how far it sits below the row, and how far in towards the lead it starts from. */
const PLACES = [
  { drop: '14%', from: '170%' },
  { drop: '-10%', from: '85%' },
  { drop: '-10%', from: '-85%' },
  { drop: '14%', from: '-170%' },
];

/**
 * A little crowd of five avatars in a row: the lead in the middle, there from the start, and four
 * friends who pop out from behind it one after another, two to each side, each a different shape
 * and colour in the same flat style. With no `friends` given the four are different on every
 * visit. With reduced motion they are simply there, and still.
 * The characters are drawn by bot-avatars (MIT).
 */
export function AvatarCrew({ lead, friends, label = 'Justin’s avatar with four friends', className }: AvatarCrewProps) {
  // Picked once the page is up, so each visit has its own four.
  const [crew, setCrew] = useState<CrewMember[]>(friends ?? []);
  useEffect(() => {
    setCrew(friends ?? pickFour());
  }, [friends]);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (crew.length === 0) return;
    const id = window.setTimeout(() => setOut(true), 350);
    return () => window.clearTimeout(id);
  }, [crew.length]);

  const friend = (member: CrewMember, i: number) => (
    <span
      key={`${member.type} ${member.color}`}
      data-crew-friend=""
      className="relative block aspect-square w-[15%] [scale:0] [translate:var(--from)_0] opacity-0 transition-[scale,translate,opacity] duration-[650ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] [transition-delay:var(--d)] group-data-[out]/crew:[scale:1] group-data-[out]/crew:[translate:0_var(--drop)] group-data-[out]/crew:opacity-100 motion-reduce:[scale:1] motion-reduce:[translate:0_var(--drop)] motion-reduce:opacity-100 motion-reduce:transition-none"
      style={{ '--drop': PLACES[i].drop, '--from': PLACES[i].from, '--d': `${[160, 0, 80, 240][i]}ms` } as CSSProperties}
    >
      {/* The lead's own look (flat, crisp), with this one's shape and its colour at full strength. They idle, and hop now and then. */}
      <BotAvatar {...lead} type={member.type} color={member.color} brightness={1} saturation={1} state="default" jumpEvery={5 + i * 1.7} seed={i + 2} size="100%" aria-hidden="true" />
    </span>
  );

  return (
    <div role="img" aria-label={label} data-avatar-crew="" data-out={out ? '' : undefined} className={cn('group/crew mx-auto flex w-[clamp(280px,34vw,520px)] items-center justify-center gap-[2.5%]', className)}>
      {crew.slice(0, 2).map((member, i) => friend(member, i))}
      <span className="relative z-10 block aspect-square w-[22%]">
        <BotAvatar {...lead} size="100%" aria-hidden="true" />
      </span>
      {crew.slice(2, 4).map((member, i) => friend(member, i + 2))}
    </div>
  );
}
