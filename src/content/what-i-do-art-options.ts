import type { ComponentType } from 'react';

import { NorthStarOnPole } from '@/components/what-i-do-art/options/north-star-on-pole';
import { UserJourneyMap } from '@/components/what-i-do-art/options/user-journey-map';
import { AttributionPathsToAGoal } from '@/components/what-i-do-art/options/attribution-paths-to-a-goal';
import { DesignSystemComponents } from '@/components/what-i-do-art/design-system-components';
import { TeamWikiBookshelf } from '@/components/what-i-do-art/options/team-wiki-bookshelf';
import { AgentMemoryDrawers } from '@/components/what-i-do-art/options/agent-memory-drawers';
import { FingerPointingScreen } from '@/components/what-i-do-art/options/finger-pointing-screen';
import { ABTestSplit } from '@/components/what-i-do-art/options/a-b-test-split';
import { ForkInTheRoadSign } from '@/components/what-i-do-art/options/fork-in-the-road-sign';
import { ImportConveyorDb } from '@/components/what-i-do-art/options/import-conveyor-db';
import { LoadTestWeights } from '@/components/what-i-do-art/options/load-test-weights';
import { ChaosTestDice } from '@/components/what-i-do-art/options/chaos-test-dice';
import { CustomerFeedbackChat } from '@/components/what-i-do-art/options/customer-feedback-chat';
import { SessionRecordingPlayer } from '@/components/what-i-do-art/options/session-recording-player';
import { WeighingOptionsScale } from '@/components/what-i-do-art/options/weighing-options-scale';
import { LoopItemsTurntable } from '@/components/what-i-do-art/options/loop-items-turntable';
import { ReasoningStepsStairs } from '@/components/what-i-do-art/options/reasoning-steps-stairs';
import { HandoffBetweenTeams } from '@/components/what-i-do-art/options/handoff-between-teams';

/**
 * Drafts (Dec 14 2026): three Liniqo drawings for each of the six round 17 V4 "What I do" cards, for Justin to compare
 * in Storybook ("give me 3 options to look at per card, put them in the storybook for me to analyze"). Picked by the
 * Liniqo agent (manifest: Assets/liniqo/what-i-do-v4-options/manifest.md, outside this repo), converted like the
 * live drawings. Nothing here is on the landing page; the live picks stay in what-i-do-art.ts. Licence notes there.
 */
export type ArtOption = {
  option: 'A' | 'B' | 'C';
  kind: string;
  slug: string;
  Art: ComponentType<{ className?: string }>;
  why: string;
  people: string;
  note?: string;
};

/** By card, in card order (index 0 to 5), three options each. */
export const WHAT_I_DO_ART_OPTIONS: ArtOption[][] = [
  [
    { option: 'A', kind: 'metaphor', slug: 'north-star-on-pole', Art: NorthStarOnPole, why: 'A small group looks up at one star, which reads as agreeing who the product is for and what it has to change.', people: 'Yes, three figures', },
    { option: 'B', kind: 'literal', slug: 'user-journey-map', Art: UserJourneyMap, why: 'Pins joined into a path that ends on the green one: the flows mapped from that goal.', people: 'No', },
    { option: 'C', kind: 'system', slug: 'attribution-paths-to-a-goal', Art: AttributionPathsToAGoal, why: 'Several paths lead to one green flag, so the goal comes first and the flows follow from it.', people: 'No', },
  ],
  [
    { option: 'A', kind: 'literal', slug: 'design-system-components', Art: DesignSystemComponents, why: 'The component library itself: the place where the learning is written. It\'s the current card 2 drawing, kept as the baseline.', people: 'No', },
    { option: 'B', kind: 'metaphor', slug: 'team-wiki-bookshelf', Art: TeamWikiBookshelf, why: 'A bookshelf with one green volume: knowledge kept on a shelf rather than in anybody\'s head.', people: 'No', },
    { option: 'C', kind: 'system', slug: 'agent-memory-drawers', Art: AgentMemoryDrawers, why: 'A filing cabinet with one drawer open in green, so stored memory can be pulled out by the next build.', people: 'No', },
  ],
  [
    { option: 'A', kind: 'literal', slug: 'finger-pointing-screen', Art: FingerPointingScreen, why: 'A hand presses a green button on a screen: teams choose by clicking.', people: 'Hand only', },
    { option: 'B', kind: 'system', slug: 'a-b-test-split', Art: ABTestSplit, why: 'Two working phone directions side by side, with the kept one in green.', people: 'No', note: 'Named for A/B testing in Liniqo, which is on the don\'t-claim list; the drawing itself is two phones side by side.', },
    { option: 'C', kind: 'metaphor', slug: 'fork-in-the-road-sign', Art: ForkInTheRoadSign, why: 'A fork in the road with a green sign: several directions, and one chosen.', people: 'No', },
  ],
  [
    { option: 'A', kind: 'literal', slug: 'import-conveyor-db', Art: ImportConveyorDb, why: 'Real data moves along a conveyor from a database into the build.', people: 'No', },
    { option: 'B', kind: 'metaphor', slug: 'load-test-weights', Art: LoadTestWeights, why: 'Stacked weights and a stopwatch: the design loaded from the thinnest case to the heaviest. The stopwatch has no digits.', people: 'No', },
    { option: 'C', kind: 'system', slug: 'chaos-test-dice', Art: ChaosTestDice, why: 'Dice beside a stack of server blocks: unpredictable edge cases thrown at it while changes are still cheap. Note: it shows dice pips.', people: 'No', note: 'Shows dice pips (dots, not numbers).', },
  ],
  [
    { option: 'A', kind: 'literal', slug: 'customer-feedback-chat', Art: CustomerFeedbackChat, why: 'One person uses a tablet while another watches, which is the observation itself.', people: 'Yes, two figures', },
    { option: 'B', kind: 'system', slug: 'session-recording-player', Art: SessionRecordingPlayer, why: 'A recorded session, with a cursor path and a play button: watching real use played back.', people: 'No', },
    { option: 'C', kind: 'metaphor', slug: 'weighing-options-scale', Art: WeighingOptionsScale, why: 'A balance scale with the heavier side in green: the call is made on the evidence.', people: 'No', },
  ],
  [
    { option: 'A', kind: 'system', slug: 'loop-items-turntable', Art: LoopItemsTurntable, why: 'Blocks on a turntable that keeps turning, with one in green: each project goes round the loop and back into the system.', people: 'No', },
    { option: 'B', kind: 'metaphor', slug: 'reasoning-steps-stairs', Art: ReasoningStepsStairs, why: 'Rising steps that end in a green light: each build starts a step higher than the last.', people: 'No', },
    { option: 'C', kind: 'literal', slug: 'handoff-between-teams', Art: HandoffBetweenTeams, why: 'A green package passed from one person to another: the code handed to engineers as a working reference.', people: 'Yes, two figures', },
  ],
];
