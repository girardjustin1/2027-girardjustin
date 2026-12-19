import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-0CB2prsV.js";import{n as o,t as s}from"./dist-B1ljAZPu.js";function c(e){return Math.max(0,Math.min(100,Math.round(e)))}function l({split:e,name:t,size:n=`md`}){let r=c(e.positive),i=c(e.negative),a=Math.max(0,100-r-i);return e.scoreable===!1?(0,f.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,f.jsxs)(`div`,{className:`flex items-baseline justify-between gap-4 text-[14px]`,children:[(0,f.jsx)(`span`,{className:`font-medium text-foreground`,children:t}),(0,f.jsx)(`span`,{className:`text-muted-foreground`,children:`Not scoreable`})]}),(0,f.jsx)(`div`,{role:`img`,"aria-label":`${t}: not scoreable`,className:s(`w-full rounded-full bg-muted`,n===`lg`?`h-3`:`h-2`)}),e.basis?(0,f.jsx)(`p`,{className:`m-0 text-[13px] text-muted-foreground`,children:e.basis}):null]}):(0,f.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,f.jsxs)(`div`,{className:`flex items-baseline justify-between gap-4 text-[14px]`,children:[(0,f.jsx)(`span`,{className:`font-medium text-foreground`,children:t}),(0,f.jsxs)(`span`,{className:`tabular-nums text-muted-foreground`,children:[(0,f.jsxs)(`span`,{className:`font-medium text-emerald-700 dark:text-emerald-400`,children:[r,`% positive`]}),` · `,(0,f.jsxs)(`span`,{className:`font-medium text-rose-700 dark:text-rose-400`,children:[i,`% negative`]})]})]}),(0,f.jsxs)(`div`,{role:`img`,"aria-label":`${t}: ${r}% positive, ${i}% negative`,className:s(`flex w-full overflow-hidden rounded-full bg-muted`,n===`lg`?`h-3`:`h-2`),children:[(0,f.jsx)(`span`,{className:m,style:{width:`${r}%`}}),a?(0,f.jsx)(`span`,{className:`bg-muted`,style:{width:`${a}%`}}):null,(0,f.jsx)(`span`,{className:h,style:{width:`${i}%`}})]}),e.basis?(0,f.jsx)(`p`,{className:`m-0 text-[13px] text-muted-foreground`,children:e.basis}):null]})}function u({quote:e}){let t=e.rating?`${e.rating}★`:void 0,n=[e.source,t,e.date].filter(Boolean).join(` · `);return(0,f.jsxs)(`figure`,{"data-sentiment":e.sentiment,className:s(`m-0 border-l-2 py-0.5 pl-3`,e.sentiment===`positive`?`border-emerald-500`:`border-rose-500`),children:[(0,f.jsxs)(`blockquote`,{className:`m-0 text-[15px] leading-[1.5] text-foreground`,children:[`“`,e.text,`”`]}),(0,f.jsx)(`figcaption`,{className:`mt-1 text-[13px] text-muted-foreground`,children:e.url?(0,f.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`text-inherit underline decoration-muted-foreground/40 underline-offset-2`,children:n}):n})]})}function d({data:e,className:t}){let n=e.pitches??[];return(0,f.jsxs)(`div`,{className:s(`grid max-w-[880px] gap-10`,t),children:[(0,f.jsxs)(`section`,{"aria-labelledby":`sentiment-overall`,className:`grid gap-4`,children:[(0,f.jsxs)(`div`,{className:`flex items-baseline justify-between gap-4`,children:[(0,f.jsxs)(`h2`,{id:`sentiment-overall`,className:p,children:[`What customers say about `,e.company]}),e.asOf?(0,f.jsxs)(`span`,{className:`text-[13px] text-muted-foreground`,children:[`Read `,e.asOf]}):null]}),(0,f.jsx)(l,{split:e.overall,name:`All time`,size:`lg`}),e.recent?(0,f.jsx)(l,{split:e.recent,name:`Last 12 months`,size:`lg`}):null,e.segments?.length?(0,f.jsx)(`div`,{className:`grid gap-3 pt-2 sm:grid-cols-2`,children:e.segments.map(e=>(0,f.jsx)(l,{split:e,name:e.name},e.name))}):null,e.caution?(0,f.jsx)(`p`,{className:`m-0 rounded-md bg-amber-100 px-3 py-2 text-[14px] text-amber-950 dark:bg-amber-950/40 dark:text-amber-200`,children:e.caution}):null]}),(0,f.jsxs)(`section`,{"aria-labelledby":`sentiment-areas`,className:`grid gap-6`,children:[(0,f.jsx)(`h2`,{id:`sentiment-areas`,className:p,children:`By part of the product`}),e.areas.map(e=>{let t=e.quotes??[],n=t.filter(e=>e.sentiment===`positive`),r=t.filter(e=>e.sentiment===`negative`);return(0,f.jsxs)(`article`,{"aria-label":e.area,className:`grid gap-3 rounded-lg border border-border p-5`,children:[(0,f.jsx)(l,{split:e,name:e.area}),e.summary?(0,f.jsx)(`p`,{className:`m-0 text-[15px] leading-[1.5] text-foreground`,children:e.summary}):null,t.length?(0,f.jsxs)(`div`,{className:`grid gap-5 pt-1 md:grid-cols-2`,children:[(0,f.jsxs)(`div`,{className:`grid content-start gap-3`,children:[(0,f.jsx)(`h3`,{className:`m-0 text-[13px] font-medium text-emerald-700 dark:text-emerald-400`,children:`What they like`}),n.length?n.map((e,t)=>(0,f.jsx)(u,{quote:e},t)):(0,f.jsx)(`p`,{className:`m-0 text-[14px] text-muted-foreground`,children:`No praise found for this.`})]}),(0,f.jsxs)(`div`,{className:`grid content-start gap-3`,children:[(0,f.jsx)(`h3`,{className:`m-0 text-[13px] font-medium text-rose-700 dark:text-rose-400`,children:`What hurts`}),r.length?r.map((e,t)=>(0,f.jsx)(u,{quote:e},t)):(0,f.jsx)(`p`,{className:`m-0 text-[14px] text-muted-foreground`,children:`No complaints found for this.`})]})]}):null]},e.area)})]}),n.length?(0,f.jsxs)(`section`,{"aria-labelledby":`sentiment-pitches`,className:`grid gap-4`,children:[(0,f.jsx)(`h2`,{id:`sentiment-pitches`,className:p,children:`Angles you could pitch`}),(0,f.jsx)(`ul`,{className:`m-0 grid list-none gap-3 p-0`,children:n.map((e,t)=>(0,f.jsxs)(`li`,{className:`grid gap-1 rounded-lg border border-border p-4`,children:[(0,f.jsx)(`span`,{className:s(`text-[12px] font-medium tracking-[0.06em] uppercase`,e.side===`positive`?`text-emerald-700 dark:text-emerald-400`:`text-rose-700 dark:text-rose-400`),children:e.side===`positive`?`Build on what they love`:`Fix what hurts trust`}),(0,f.jsx)(`span`,{className:`text-[15px] font-medium text-foreground`,children:e.angle}),e.proof?(0,f.jsxs)(`span`,{className:`text-[14px] text-muted-foreground`,children:[`Your proof: `,e.proof]}):null]},t))})]}):null,e.sources?.length?(0,f.jsxs)(`section`,{"aria-labelledby":`sentiment-sources`,className:`grid gap-2`,children:[(0,f.jsx)(`h2`,{id:`sentiment-sources`,className:p,children:`Sources`}),(0,f.jsx)(`ul`,{className:`m-0 grid list-disc gap-1 pl-5 text-[14px] text-muted-foreground`,children:e.sources.map(e=>(0,f.jsxs)(`li`,{children:[e.url?(0,f.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`text-inherit underline underline-offset-2`,children:e.name}):e.name,e.detail?`: ${e.detail}`:null]},e.name))})]}):null]})}var f,p,m,h;function g(){return(g=e((()=>{o(),f=t(),p=`m-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase`,m=`bg-emerald-500`,h=`bg-rose-500`,d.__docgenInfo={description:`What customers say about a company's product, for a job application: the overall split of positive and
negative, the same over the last year, who is talking, then each part of the product (user experience,
product experience, billing, support…) with its own split and the reviews behind it, word for word, and
the angles he could pitch from either side.`,methods:[],displayName:`CustomerSentiment`,props:{data:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  company: string;
  asOf?: string;
  overall: SentimentSplit;
  /** The same split over the last 12 months, when it differs from all time. */
  recent?: SentimentSplit;
  /** By who is talking: fans and creators, buyers and sellers… */
  segments?: (SentimentSplit & { name: string })[];
  areas: SentimentArea[];
  pitches?: SentimentPitch[];
  sources?: { name: string; detail?: string; url?: string }[];
  /** Anything the reader should keep out of what goes to the company. */
  caution?: string;
}`,signature:{properties:[{key:`company`,value:{name:`string`,required:!0}},{key:`asOf`,value:{name:`string`,required:!1}},{key:`overall`,value:{name:`signature`,type:`object`,raw:`{
  positive: number;
  negative: number;
  basis?: string;
  /** \`false\` when too few accounts stand behind it: the bar greys out and says so instead of giving a share. */
  scoreable?: boolean;
}`,signature:{properties:[{key:`positive`,value:{name:`number`,required:!0}},{key:`negative`,value:{name:`number`,required:!0}},{key:`basis`,value:{name:`string`,required:!1}},{key:`scoreable`,value:{name:`boolean`,required:!1},description:"`false` when too few accounts stand behind it: the bar greys out and says so instead of giving a share."}]},required:!1}},{key:`recent`,value:{name:`signature`,type:`object`,raw:`{
  positive: number;
  negative: number;
  basis?: string;
  /** \`false\` when too few accounts stand behind it: the bar greys out and says so instead of giving a share. */
  scoreable?: boolean;
}`,signature:{properties:[{key:`positive`,value:{name:`number`,required:!0}},{key:`negative`,value:{name:`number`,required:!0}},{key:`basis`,value:{name:`string`,required:!1}},{key:`scoreable`,value:{name:`boolean`,required:!1},description:"`false` when too few accounts stand behind it: the bar greys out and says so instead of giving a share."}]},required:!1},description:`The same split over the last 12 months, when it differs from all time.`},{key:`segments`,value:{name:`Array`,elements:[{name:`unknown`}],raw:`(SentimentSplit & { name: string })[]`,required:!1},description:`By who is talking: fans and creators, buyers and sellers…`},{key:`areas`,value:{name:`Array`,elements:[{name:`intersection`,raw:`SentimentSplit & {
  area: string;
  summary?: string;
  quotes?: SentimentQuote[];
}`,elements:[{name:`signature`,type:`object`,raw:`{
  positive: number;
  negative: number;
  basis?: string;
  /** \`false\` when too few accounts stand behind it: the bar greys out and says so instead of giving a share. */
  scoreable?: boolean;
}`,signature:{properties:[{key:`positive`,value:{name:`number`,required:!0}},{key:`negative`,value:{name:`number`,required:!0}},{key:`basis`,value:{name:`string`,required:!1}},{key:`scoreable`,value:{name:`boolean`,required:!1},description:"`false` when too few accounts stand behind it: the bar greys out and says so instead of giving a share."}]},required:!1},{name:`signature`,type:`object`,raw:`{
  area: string;
  summary?: string;
  quotes?: SentimentQuote[];
}`,signature:{properties:[{key:`area`,value:{name:`string`,required:!0}},{key:`summary`,value:{name:`string`,required:!1}},{key:`quotes`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  text: string;
  sentiment: 'positive' | 'negative';
  /** Where it was posted: "App Store", "Trustpilot", "Reddit"… */
  source: string;
  /** Stars, when the source has them. */
  rating?: number;
  /** As the source dates it: "2026-11", "Aug 2026"… */
  date?: string;
  url?: string;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0}},{key:`sentiment`,value:{name:`union`,raw:`'positive' | 'negative'`,elements:[{name:`literal`,value:`'positive'`},{name:`literal`,value:`'negative'`}],required:!0}},{key:`source`,value:{name:`string`,required:!0},description:`Where it was posted: "App Store", "Trustpilot", "Reddit"…`},{key:`rating`,value:{name:`number`,required:!1},description:`Stars, when the source has them.`},{key:`date`,value:{name:`string`,required:!1},description:`As the source dates it: "2026-11", "Aug 2026"…`},{key:`url`,value:{name:`string`,required:!1}}]}}],raw:`SentimentQuote[]`,required:!1}}]}}]}],raw:`SentimentArea[]`,required:!0}},{key:`pitches`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ side: 'positive' | 'negative'; angle: string; proof?: string }`,signature:{properties:[{key:`side`,value:{name:`union`,raw:`'positive' | 'negative'`,elements:[{name:`literal`,value:`'positive'`},{name:`literal`,value:`'negative'`}],required:!0}},{key:`angle`,value:{name:`string`,required:!0}},{key:`proof`,value:{name:`string`,required:!1}}]}}],raw:`SentimentPitch[]`,required:!1}},{key:`sources`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ name: string; detail?: string; url?: string }`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`detail`,value:{name:`string`,required:!1}},{key:`url`,value:{name:`string`,required:!1}}]}}],raw:`{ name: string; detail?: string; url?: string }[]`,required:!1}},{key:`caution`,value:{name:`string`,required:!1},description:`Anything the reader should keep out of what goes to the company.`}]}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var _,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),g(),r(),{expect:_}=__STORYBOOK_MODULE_TEST__,v=a.meta({component:d,parameters:{layout:`padded`},args:{data:{company:`Acme Tickets`,asOf:`Dec 2026`,overall:{positive:88,negative:9,basis:`From 1,200 star ratings, all time.`},recent:{positive:35,negative:62,basis:`From every written review in the last 12 months (40).`},segments:[{name:`Buyers`,positive:40,negative:57},{name:`Sellers`,positive:0,negative:100,basis:`Only 2 first-hand accounts.`,scoreable:!1}],caution:`Keep the percentages to yourself. In front of the company, say "about 40 public reviews".`,areas:[{area:`User experience`,positive:60,negative:40,summary:`People like how quickly they find an event; the seat map confuses some.`,quotes:[{text:`Found my seats in under a minute.`,sentiment:`positive`,source:`App Store`,rating:5,date:`Nov 2026`},{text:`The seat map jumps around when I zoom.`,sentiment:`negative`,source:`Google Play`,rating:2,date:`Oct 2026`}]},{area:`Product experience`,positive:55,negative:45,quotes:[{text:`Everything I follow is in one place now.`,sentiment:`positive`,source:`Trustpilot`,rating:4,date:`Sep 2026`}]},{area:`Billing and refunds`,positive:10,negative:90,summary:`Most complaints are about money moments: fees shown late and refunds.`,quotes:[{text:`The fee only showed up on the last screen.`,sentiment:`negative`,source:`Trustpilot`,rating:1,date:`Dec 2026`,url:`https://example.com/review`}]}],pitches:[{side:`positive`,angle:`Everything in one place, so make it faster to scan.`,proof:`A design system several teams built from.`},{side:`negative`,angle:`Show the full price before the last step.`,proof:`A one-page setup that kept every step in view.`}],sources:[{name:`App Store`,detail:`1,200 ratings`},{name:`Trustpilot`,detail:`25 reviews`,url:`https://example.com`}]}}}),y=v.story({play:async({canvas:e})=>{await _(e.getByRole(`img`,{name:`All time: 88% positive, 9% negative`})).toBeVisible(),await _(e.getByRole(`article`,{name:`Billing and refunds`})).toBeVisible(),await _(e.getByText(`“The fee only showed up on the last screen.”`)).toBeVisible(),await _(e.getByText(`Fix what hurts trust`)).toBeVisible(),await _(e.getByRole(`img`,{name:`Sellers: not scoreable`})).toBeVisible()}}),b=v.story({args:{data:{company:`Acme Tickets`,overall:{positive:70,negative:30},areas:[{area:`User experience`,positive:70,negative:30}]}},play:async({canvas:e})=>{await _(e.queryByText(`Last 12 months`)).toBeNull(),await _(e.queryByText(`Angles you could pitch`)).toBeNull()}}),x=v.story({args:{data:{company:`Acme Tickets`,overall:{positive:5,negative:95},areas:[{area:`Billing and refunds`,positive:5,negative:95,quotes:[{text:`I was charged twice.`,sentiment:`negative`,source:`Reddit`,date:`Dec 2026`}]}]}},play:async({canvas:e})=>{await _(e.getByText(`No praise found for this.`)).toBeVisible()}}),S=[`Default`,`Minimal`,`OnlyComplaints`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'All time: 88% positive, 9% negative' })).toBeVisible();
    await expect(canvas.getByRole('article', { name: 'Billing and refunds' })).toBeVisible();
    await expect(canvas.getByText('“The fee only showed up on the last screen.”')).toBeVisible();
    await expect(canvas.getByText('Fix what hurts trust')).toBeVisible();
    await expect(canvas.getByRole('img', { name: 'Sellers: not scoreable' })).toBeVisible();
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    data: {
      company: 'Acme Tickets',
      overall: { positive: 70, negative: 30 },
      areas: [{ area: 'User experience', positive: 70, negative: 30 }],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Last 12 months')).toBeNull();
    await expect(canvas.queryByText('Angles you could pitch')).toBeNull();
  },
})`,...b.input.parameters?.docs?.source},description:{story:`Only the overall split and one area: no recent split, no segments, no pitches, no sources.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    data: {
      company: 'Acme Tickets',
      overall: { positive: 5, negative: 95 },
      areas: [
        {
          area: 'Billing and refunds',
          positive: 5,
          negative: 95,
          quotes: [{ text: 'I was charged twice.', sentiment: 'negative', source: 'Reddit', date: 'Dec 2026' }],
        },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No praise found for this.')).toBeVisible();
  },
})`,...x.input.parameters?.docs?.source},description:{story:`An area with only complaints says so in the praise column instead of leaving it blank.`,...x.input.parameters?.docs?.description}}}})))()}C();export{y as Default,b as Minimal,x as OnlyComplaints,S as __namedExportsOrder};