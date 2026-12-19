import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-0CB2prsV.js";import{n,t as r}from"./dist-B1ljAZPu.js";import{a as i,l as a}from"./rehearsal-5rQ7HZCd.js";function o({ai:e,children:t}){let n=(e,t,n)=>t?.length?(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`p`,{className:d,children:e}),(0,c.jsx)(`ul`,{className:r(`m-0 mt-1 grid gap-1 pl-5 text-[14px] leading-snug`,n),children:t.map((e,t)=>(0,c.jsx)(`li`,{children:e},t))})]}):null;return(0,c.jsxs)(`div`,{"data-ai-score":``,className:`grid gap-4 rounded-xl border border-foreground/15 px-4 py-4`,children:[(0,c.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,c.jsx)(`span`,{className:r(`grid size-14 place-items-center rounded-2xl font-heading text-[28px] leading-none font-medium tabular-nums`,u(e.overall)),"aria-label":`Overall ${e.overall} out of 10`,children:e.overall}),(0,c.jsx)(`span`,{className:`flex flex-wrap gap-1.5`,children:i.map(t=>(0,c.jsxs)(`span`,{className:r(`rounded-full px-2.5 py-1 text-[12px] leading-none tabular-nums`,u(e.scores[t])),children:[l[t],` `,e.scores[t]]},t))})]}),e.factRisks?.length?(0,c.jsxs)(`div`,{"data-fact-risks":``,className:`rounded-xl bg-rose-50 px-4 py-3 text-rose-900`,children:[(0,c.jsx)(`p`,{className:`m-0 text-[12px] font-medium tracking-[0.08em] uppercase`,children:`Fact risks`}),(0,c.jsx)(`ul`,{className:`m-0 mt-1 grid gap-1 pl-5 text-[14px] leading-snug`,children:e.factRisks.map((e,t)=>(0,c.jsx)(`li`,{children:e},t))})]}):null,(0,c.jsxs)(`div`,{className:`grid gap-3 md:grid-cols-3`,children:[n(`Keep`,e.strengths),n(`Cut`,e.cut),n(`Missing`,e.missing)]}),e.rewrite?(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`p`,{className:d,children:`Rewrite, in your words`}),(0,c.jsx)(`p`,{className:`m-0 mt-1 rounded-xl bg-foreground/[0.04] px-4 py-3 text-[15px] leading-relaxed whitespace-pre-wrap`,children:e.rewrite}),t?(0,c.jsx)(`div`,{className:`mt-2`,children:t}):null]}):null,e.nextFocus?(0,c.jsxs)(`p`,{className:`m-0 text-[14px]`,children:[(0,c.jsx)(`span`,{className:`font-medium`,children:`Next take:`}),` `,e.nextFocus]}):null,e.trend?(0,c.jsxs)(`p`,{className:`m-0 text-[13px] text-muted-foreground`,children:[`Trend: `,e.trend]}):null]})}function s({takes:e}){let t=e.filter(e=>e.ai);if(!t.length)return(0,c.jsx)(`p`,{className:`m-0 text-[13px] text-muted-foreground`,children:e.length?`${e.length} ${e.length===1?`take`:`takes`}, none scored yet.`:`Not practised yet. Each take is scored as soon as it is written out.`});let n=t.map(e=>e.ai.overall),r=n.at(-1),a=Math.max(...n),o=e=>t.length===1?120:6+e*228/(t.length-1),s=e=>42-(e-1)/9*36;return(0,c.jsxs)(`div`,{"data-card-track":``,className:`grid gap-3 text-[14px]`,children:[(0,c.jsxs)(`p`,{className:`m-0 flex flex-wrap gap-x-4 gap-y-1`,children:[(0,c.jsxs)(`span`,{children:[`Practised `,(0,c.jsx)(`span`,{className:`font-medium tabular-nums`,children:e.length})]}),(0,c.jsxs)(`span`,{children:[`Last `,(0,c.jsx)(`span`,{className:`font-medium tabular-nums`,children:r})]}),(0,c.jsxs)(`span`,{children:[`Best `,(0,c.jsx)(`span`,{className:`font-medium tabular-nums`,children:a})]})]}),(0,c.jsxs)(`svg`,{viewBox:`0 0 240 48`,width:240,height:48,role:`img`,"aria-label":`Overall score by take: ${n.join(`, `)}`,className:`overflow-visible`,children:[(0,c.jsx)(`line`,{x1:0,x2:240,y1:s(8),y2:s(8),className:`stroke-emerald-300`,strokeDasharray:`3 3`}),t.length>1?(0,c.jsx)(`polyline`,{fill:`none`,className:`stroke-foreground`,strokeWidth:1.5,points:t.map((e,t)=>`${o(t)},${s(e.ai.overall)}`).join(` `)}):null,t.map((e,t)=>(0,c.jsx)(`circle`,{cx:o(t),cy:s(e.ai.overall),r:3.5,className:`fill-foreground`,children:(0,c.jsx)(`title`,{children:`${e.date.replace(`T`,` `)} · ${e.interview===`General`?`General`:e.interview.split(` - `)[0]} · ${e.ai.overall}`})},t))]}),(0,c.jsxs)(`table`,{className:`w-full border-collapse text-[12px] tabular-nums`,children:[(0,c.jsx)(`thead`,{children:(0,c.jsxs)(`tr`,{className:`text-muted-foreground`,children:[(0,c.jsx)(`th`,{className:`py-1 pr-2 text-left font-normal`,children:`Take`}),i.map(e=>(0,c.jsx)(`th`,{className:`py-1 pr-1 text-right font-normal`,children:l[e].slice(0,4)},e))]})}),(0,c.jsx)(`tbody`,{children:t.slice(-5).map((e,t)=>(0,c.jsxs)(`tr`,{className:`border-t border-foreground/10`,children:[(0,c.jsx)(`td`,{className:`py-1 pr-2 whitespace-nowrap`,children:e.date.slice(5).replace(`T`,` `)}),i.map(t=>(0,c.jsx)(`td`,{className:`py-1 pr-1 text-right`,children:e.ai.scores[t]},t))]},t))})]})]})}var c,l,u,d;function f(){return(f=e((()=>{n(),a(),c=t(),l={clarity:`Clarity`,specificity:`Specificity`,structure:`Structure`,seniority:`Seniority`,length:`Length`},u=e=>e>=8?`bg-emerald-100 text-emerald-900`:e>=6?`bg-amber-100 text-amber-950`:`bg-rose-100 text-rose-900`,d=`m-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase`,o.__docgenInfo={description:`The AI scorer's verdict on one take: the overall score and the five, what to keep, cut and add, the fact risks in
red, a tightened rewrite in his own words, the one thing to fix next and the trend. \`children\` sits under the
rewrite (Justin's tool puts "Use as my answer" there).`,methods:[],displayName:`AiResultView`,props:{ai:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  scores: Record<ScoreKey, number>;
  overall: number;
  strengths?: string[];
  cut?: string[];
  missing?: string[];
  factRisks?: string[];
  rewrite?: string;
  nextFocus?: string;
  trend?: string;
  scoredAt?: string;
  cost?: number;
}`,signature:{properties:[{key:`scores`,value:{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof SCORE_KEYS)[number]`},{name:`number`}],raw:`Record<ScoreKey, number>`,required:!0}},{key:`overall`,value:{name:`number`,required:!0}},{key:`strengths`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`cut`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`missing`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`factRisks`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`rewrite`,value:{name:`string`,required:!1}},{key:`nextFocus`,value:{name:`string`,required:!1}},{key:`trend`,value:{name:`string`,required:!1}},{key:`scoredAt`,value:{name:`string`,required:!1}},{key:`cost`,value:{name:`number`,required:!1}}]}},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``}}},s.__docgenInfo={description:`How a card has gone, from the AI scores of every take of it: count, last, best, a sparkline and each dimension.`,methods:[],displayName:`CardTrack`,props:{takes:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Given when it is logged: <date>-<cardId>-<n>. */
  id?: string;
  /** Where the take came from when it isn't a recording on a card: "voice-mock" for the voice interviewer (v5). */
  source?: string;
  flags?: TakeFlag[];
  cardId: string;
  question?: string;
  /** "General", or the application folder he was preparing for. */
  interview: string;
  date: string;
  mode: string;
  seconds: number;
  audio?: string;
  transcript: string;
  checks: TakeChecks;
  scores?: Record<ScoreKey, number>;
  note?: string;
  storyId?: string;
  followUps?: { question: string; seconds: number; audio?: string; transcript: string; checks: TakeChecks; ai?: AiResult; aiError?: string }[];
  ai?: AiResult;
  aiError?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!1},description:`Given when it is logged: <date>-<cardId>-<n>.`},{key:`source`,value:{name:`string`,required:!1},description:`Where the take came from when it isn't a recording on a card: "voice-mock" for the voice interviewer (v5).`},{key:`flags`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ type: FlagType; note: string; on?: string }`,signature:{properties:[{key:`type`,value:{name:`unknown[number]['id']`,raw:`(typeof FLAG_TYPES)[number]['id']`,required:!0}},{key:`note`,value:{name:`string`,required:!0}},{key:`on`,value:{name:`string`,required:!1}}]}}],raw:`TakeFlag[]`,required:!1}},{key:`cardId`,value:{name:`string`,required:!0}},{key:`question`,value:{name:`string`,required:!1}},{key:`interview`,value:{name:`string`,required:!0},description:`"General", or the application folder he was preparing for.`},{key:`date`,value:{name:`string`,required:!0}},{key:`mode`,value:{name:`string`,required:!0}},{key:`seconds`,value:{name:`number`,required:!0}},{key:`audio`,value:{name:`string`,required:!1}},{key:`transcript`,value:{name:`string`,required:!0}},{key:`checks`,value:{name:`signature`,type:`object`,raw:`{
  seconds: number;
  target: number;
  words: number;
  wpm: number;
  fillers: { word: string; count: number }[];
  firstSentence: string;
  opensWithPoint: boolean;
  termsUsed: string[];
  termsMissed: string[];
  neverSay: { said: string; why?: string }[];
}`,signature:{properties:[{key:`seconds`,value:{name:`number`,required:!0}},{key:`target`,value:{name:`number`,required:!0}},{key:`words`,value:{name:`number`,required:!0}},{key:`wpm`,value:{name:`number`,required:!0}},{key:`fillers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ word: string; count: number }`,signature:{properties:[{key:`word`,value:{name:`string`,required:!0}},{key:`count`,value:{name:`number`,required:!0}}]}}],raw:`{ word: string; count: number }[]`,required:!0}},{key:`firstSentence`,value:{name:`string`,required:!0}},{key:`opensWithPoint`,value:{name:`boolean`,required:!0}},{key:`termsUsed`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`termsMissed`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`neverSay`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ said: string; why?: string }`,signature:{properties:[{key:`said`,value:{name:`string`,required:!0}},{key:`why`,value:{name:`string`,required:!1}}]}}],raw:`{ said: string; why?: string }[]`,required:!0}}]},required:!0}},{key:`scores`,value:{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof SCORE_KEYS)[number]`},{name:`number`}],raw:`Record<ScoreKey, number>`,required:!1}},{key:`note`,value:{name:`string`,required:!1}},{key:`storyId`,value:{name:`string`,required:!1}},{key:`followUps`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ question: string; seconds: number; audio?: string; transcript: string; checks: TakeChecks; ai?: AiResult; aiError?: string }`,signature:{properties:[{key:`question`,value:{name:`string`,required:!0}},{key:`seconds`,value:{name:`number`,required:!0}},{key:`audio`,value:{name:`string`,required:!1}},{key:`transcript`,value:{name:`string`,required:!0}},{key:`checks`,value:{name:`signature`,type:`object`,raw:`{
  seconds: number;
  target: number;
  words: number;
  wpm: number;
  fillers: { word: string; count: number }[];
  firstSentence: string;
  opensWithPoint: boolean;
  termsUsed: string[];
  termsMissed: string[];
  neverSay: { said: string; why?: string }[];
}`,signature:{properties:[{key:`seconds`,value:{name:`number`,required:!0}},{key:`target`,value:{name:`number`,required:!0}},{key:`words`,value:{name:`number`,required:!0}},{key:`wpm`,value:{name:`number`,required:!0}},{key:`fillers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ word: string; count: number }`,signature:{properties:[{key:`word`,value:{name:`string`,required:!0}},{key:`count`,value:{name:`number`,required:!0}}]}}],raw:`{ word: string; count: number }[]`,required:!0}},{key:`firstSentence`,value:{name:`string`,required:!0}},{key:`opensWithPoint`,value:{name:`boolean`,required:!0}},{key:`termsUsed`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`termsMissed`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`neverSay`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ said: string; why?: string }`,signature:{properties:[{key:`said`,value:{name:`string`,required:!0}},{key:`why`,value:{name:`string`,required:!1}}]}}],raw:`{ said: string; why?: string }[]`,required:!0}}]},required:!0}},{key:`ai`,value:{name:`signature`,type:`object`,raw:`{
  scores: Record<ScoreKey, number>;
  overall: number;
  strengths?: string[];
  cut?: string[];
  missing?: string[];
  factRisks?: string[];
  rewrite?: string;
  nextFocus?: string;
  trend?: string;
  scoredAt?: string;
  cost?: number;
}`,signature:{properties:[{key:`scores`,value:{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof SCORE_KEYS)[number]`},{name:`number`}],raw:`Record<ScoreKey, number>`,required:!0}},{key:`overall`,value:{name:`number`,required:!0}},{key:`strengths`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`cut`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`missing`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`factRisks`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`rewrite`,value:{name:`string`,required:!1}},{key:`nextFocus`,value:{name:`string`,required:!1}},{key:`trend`,value:{name:`string`,required:!1}},{key:`scoredAt`,value:{name:`string`,required:!1}},{key:`cost`,value:{name:`number`,required:!1}}]},required:!1}},{key:`aiError`,value:{name:`string`,required:!1}}]}}],raw:`{ question: string; seconds: number; audio?: string; transcript: string; checks: TakeChecks; ai?: AiResult; aiError?: string }[]`,required:!1}},{key:`ai`,value:{name:`signature`,type:`object`,raw:`{
  scores: Record<ScoreKey, number>;
  overall: number;
  strengths?: string[];
  cut?: string[];
  missing?: string[];
  factRisks?: string[];
  rewrite?: string;
  nextFocus?: string;
  trend?: string;
  scoredAt?: string;
  cost?: number;
}`,signature:{properties:[{key:`scores`,value:{name:`Record`,elements:[{name:`unknown[number]`,raw:`(typeof SCORE_KEYS)[number]`},{name:`number`}],raw:`Record<ScoreKey, number>`,required:!0}},{key:`overall`,value:{name:`number`,required:!0}},{key:`strengths`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`cut`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`missing`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`factRisks`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`rewrite`,value:{name:`string`,required:!1}},{key:`nextFocus`,value:{name:`string`,required:!1}},{key:`trend`,value:{name:`string`,required:!1}},{key:`scoredAt`,value:{name:`string`,required:!1}},{key:`cost`,value:{name:`number`,required:!1}}]},required:!1}},{key:`aiError`,value:{name:`string`,required:!1}}]}}],raw:`Take[]`},description:``}}}})))()}export{s as n,f as r,o as t};