import { BotAvatar, autoInk, type BotAvatarProps, type BotAvatarType } from 'bot-avatars';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';
import { lastLanding, whenWipeDone, wipeNow } from '@/components/site/page-wipe';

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
  /** How many times they have been cheered. Each time it goes up, all five jump high, one after another from the middle out. */
  cheer?: number;
  /** Told who the four are, once they are picked. */
  onCrew?: (crew: CrewMember[]) => void;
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

/**
 * A cheer, in ms. Each avatar is nudged in turn (`ORDER`: the lead, then outwards), `BEAT` apart;
 * it crouches for `CROUCH` (the avatar's own hop, as on a click) and is then in the air for `AIR`,
 * and for that time its place in the row rises too, so it goes higher than its own hop would take it.
 */
const ORDER = [2, 1, 3, 0, 4];
const START = 90;
const BEAT = 85;
const CROUCH = 240;
const AIR = 680;
/** When the avatar at this place in the row (0 to 4, left to right) leaves the ground, in ms from the cheer. */
const takeOff = (place: number) => START + ORDER.indexOf(place) * BEAT + CROUCH;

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
export function AvatarCrew({ lead, friends, label = 'Justin’s avatar with four friends', cheer = 0, onCrew, className }: AvatarCrewProps) {
  // Picked once the page is up, so each visit has its own four.
  const [crew, setCrew] = useState<CrewMember[]>(friends ?? []);
  const tell = useRef(onCrew);
  useEffect(() => {
    tell.current = onCrew;
  });
  useEffect(() => {
    const four = friends ?? pickFour();
    setCrew(four);
    tell.current?.(four);
  }, [friends]);
  // A cheer: each is given the nudge a click gives it (an avatar hops and turns right round when it is
  // clicked), and its place in the row leaps with it. With reduced motion they stay put.
  const row = useRef<HTMLDivElement>(null);
  const [leaping, setLeaping] = useState(false);
  useEffect(() => {
    if (cheer <= 0) return;
    setLeaping(true);
    const all = [...(row.current?.querySelectorAll('canvas') ?? [])];
    // A lead that has just spun down into its place from a page wipe has had its turn: it leaps with the others,
    // but is not turned right round a second time (Justin, Dec 14 2026: "it's still hiccups").
    const lead = row.current?.querySelector('[data-crew-lead]');
    const spun = lead != null && lastLanding.spot === lead && performance.now() - lastLanding.at < 2000;
    const timers = ORDER.filter((at) => !(spun && at === 2)).map((at) =>
      window.setTimeout(() => all[at]?.click(), START + ORDER.indexOf(at) * BEAT),
    );
    timers.push(window.setTimeout(() => setLeaping(false), takeOff(ORDER[ORDER.length - 1]) + AIR + 900));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [cheer]);
  const leap = (place: number) => (leaping ? { animationDelay: `${takeOff(place)}ms`, animationDuration: `${AIR}ms` } : undefined);
  // Arriving by a page wipe, the lead is spun down into its place by the wipe's guide. Its own hops and spins
  // (the "working" state) wait until the celebration is over, so they never land on top of that spin; and so does
  // its following the pointer, which the guide (looking straight ahead) does not do, so the hand-over does not
  // snap its eyes round to the mouse (Justin, Dec 14 2026: "the avatar glitches because its watching the mouse").
  const [calm, setCalm] = useState(() => wipeNow.active);
  useEffect(() => {
    if (!calm) return;
    let timer = 0;
    const cancel = whenWipeDone(() => {
      timer = window.setTimeout(() => setCalm(false), 3200);
    });
    return () => {
      cancel();
      window.clearTimeout(timer);
    };
  }, [calm]);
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
      className={cn(
        leaping && 'animate-leap motion-reduce:animate-none',
        'relative block aspect-square w-[15%] [scale:0] [translate:var(--from)_0] opacity-0 transition-[scale,translate,opacity] duration-[650ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] [transition-delay:var(--d)] group-data-[out]/crew:[scale:1] group-data-[out]/crew:[translate:0_var(--drop)] group-data-[out]/crew:opacity-100 motion-reduce:[scale:1] motion-reduce:[translate:0_var(--drop)] motion-reduce:opacity-100 motion-reduce:transition-none',
      )}
      style={{ '--drop': PLACES[i].drop, '--from': PLACES[i].from, '--d': `${[160, 0, 80, 240][i]}ms`, ...leap(i < 2 ? i : i + 1) } as CSSProperties}
    >
      {/* The lead's own look (flat, crisp), with this one's shape and its colour at full strength. They idle, and hop now and then. */}
      <BotAvatar {...lead} type={member.type} color={member.color} ink={autoInk(member.color)} brightness={1} saturation={1} state="default" jumpEvery={5 + i * 1.7} seed={i + 2} size="100%" aria-hidden="true" />
    </span>
  );

  return (
    <div ref={row} role="img" aria-label={label} data-avatar-crew="" data-out={out ? '' : undefined} data-leaping={leaping ? '' : undefined} className={cn('group/crew mx-auto flex w-[clamp(280px,34vw,520px)] items-center justify-center gap-[2.5%]', className)}>
      {crew.slice(0, 2).map((member, i) => friend(member, i))}
      <span data-crew-lead="" className={cn(leaping && 'animate-leap motion-reduce:animate-none', 'relative z-10 block aspect-square w-[22%]')} style={leap(2)}>
        <BotAvatar {...lead} state={calm ? 'default' : lead.state} interactive={!calm} size="100%" aria-hidden="true" />
      </span>
      {crew.slice(2, 4).map((member, i) => friend(member, i + 2))}
    </div>
  );
}
