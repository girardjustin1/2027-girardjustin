import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,W as n}from"./iframe-0CB2prsV.js";import{n as r,t as i}from"./createLucideIcon-BeTQyIMp.js";import{n as a,t as o}from"./arrow-left-D8vfVj3Q.js";import{n as s,t as c}from"./arrow-right-BVIYW0rP.js";import{a as l,i as u,n as d,r as f}from"./phone-browser-BIg6RwJF.js";import{n as p,t as m}from"./lock-PyBnz4uU.js";import{n as h,t as g}from"./x-V1CbECJ9.js";import{n as _,t as v}from"./dist-B1ljAZPu.js";import{n as y,t as b}from"./component-collage-V-YC6mEF.js";import{n as x,t as S}from"./composite-figure-CA30w0JQ.js";var C,w;function T(){return(T=e((()=>{r(),C={name:`maximize-2`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`m21 3-7 7`,key:`1l2asr`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M9 21H3v-6`,key:`wtvkvv`}]]},C.node,w=i(C)})))()}function E({url:e,aspect:t=1.6,children:n,className:r}){return(0,k.jsxs)(`div`,{className:v(`rounded-2xl border border-line-strong/70 bg-muted p-1.5 shadow-[0_2px_6px_rgba(12,10,8,0.05),0_24px_60px_rgba(12,10,8,0.11)]`,r),children:[(0,k.jsxs)(`div`,{className:`flex h-9 items-center gap-3 px-2.5`,children:[(0,k.jsxs)(`span`,{className:`flex gap-1.5`,children:[(0,k.jsx)(`i`,{className:`size-2.5 rounded-full bg-line-strong`}),(0,k.jsx)(`i`,{className:`size-2.5 rounded-full bg-line-strong`}),(0,k.jsx)(`i`,{className:`size-2.5 rounded-full bg-line-strong`})]}),(0,k.jsxs)(`span`,{className:`flex h-6 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-surface-strong px-3 text-xs text-muted-foreground`,children:[(0,k.jsx)(m,{"aria-hidden":!0,className:`size-3 shrink-0 opacity-60`}),(0,k.jsx)(`span`,{className:`truncate`,children:e})]}),(0,k.jsx)(`span`,{className:`w-10`})]}),(0,k.jsx)(`div`,{className:`relative overflow-hidden rounded-xl bg-white`,style:{aspectRatio:`${t}`},children:n})]})}function D({slides:e,aspect:t=1.6,designWidth:n=1280,caption:r}){let i=(0,O.useRef)(null),[a,s]=(0,O.useState)(0),[l,d]=(0,O.useState)(0),[f,p]=(0,O.useState)(!1),[m,h]=(0,O.useState)(!1);(0,O.useEffect)(()=>{let e=i.current;if(!e)return;let t=new ResizeObserver(([e])=>s(e.contentRect.width));t.observe(e);let n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(h(!0),n.disconnect())},{rootMargin:`600px 0px`});return n.observe(e),()=>{t.disconnect(),n.disconnect()}},[]);let _=(0,O.useCallback)(t=>d(Math.max(0,Math.min(e.length-1,t))),[e.length]);(0,O.useEffect)(()=>{if(!f)return;let e=e=>{e.key===`Escape`&&p(!1),e.key===`ArrowRight`&&_(l+1),e.key===`ArrowLeft`&&_(l-1)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[f,l,_]);let y=Math.max(240,Math.min(1240,a-(a>900?96:28))),b=e[l];return(0,k.jsxs)(`figure`,{className:`flex flex-col gap-4`,children:[(0,k.jsx)(`div`,{ref:i,className:`overflow-clip py-6 min-[1100px]:w-[calc(100%+(100vw-1100px)/2+88px)]`,onKeyDown:e=>{e.key===`ArrowRight`&&_(l+1),e.key===`ArrowLeft`&&_(l-1)},children:(0,k.jsx)(`div`,{className:`flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`,style:{gap:24,transform:`translateX(${-l*(y+24)}px)`},children:e.map((e,r)=>{let i=Math.abs(r-l)<=1,o=r===l;return(0,k.jsxs)(`div`,{className:v(`relative shrink-0 transition-opacity duration-500`,!o&&`opacity-45`),style:{width:y},"aria-hidden":!o,children:[(0,k.jsx)(E,{url:e.url,aspect:t,children:i&&m&&a>0?(0,k.jsx)(u,{src:e.src,title:e.title,designWidth:e.designWidth??n}):null}),!o&&(0,k.jsx)(`button`,{type:`button`,"aria-label":`Show ${e.title}`,tabIndex:-1,onClick:()=>_(r),className:`absolute inset-0 cursor-pointer`})]},e.src)})})}),(0,k.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-4 gap-y-3`,children:[(0,k.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,k.jsx)(`button`,{type:`button`,className:A,onClick:()=>_(l-1),disabled:l===0,"aria-label":`Previous screen`,children:(0,k.jsx)(o,{className:`size-4`})}),(0,k.jsx)(`button`,{type:`button`,className:A,onClick:()=>_(l+1),disabled:l===e.length-1,"aria-label":`Next screen`,children:(0,k.jsx)(c,{className:`size-4`})})]}),(0,k.jsxs)(`p`,{className:`min-w-0 flex-1 text-sm`,"aria-live":`polite`,children:[(0,k.jsxs)(`span`,{className:`font-mono text-xs text-muted-foreground`,children:[String(l+1).padStart(2,`0`),` / `,String(e.length).padStart(2,`0`)]}),(0,k.jsx)(`span`,{className:`ml-3 text-foreground`,children:b.title})]}),(0,k.jsxs)(`button`,{type:`button`,onClick:()=>p(!0),className:`flex items-center gap-2 rounded-full border border-border px-3.5 py-2 font-mono text-xs tracking-wide text-foreground uppercase transition-colors hover:bg-muted`,children:[(0,k.jsx)(w,{className:`size-3.5`}),`Expand`]})]}),r&&(0,k.jsx)(`figcaption`,{className:`text-sm text-muted-foreground`,children:r}),f&&(0,k.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":b.title,className:`fixed inset-0 z-[100] flex flex-col bg-black/85 p-4 backdrop-blur-sm sm:p-6`,children:[(0,k.jsxs)(`div`,{className:`mb-3 flex items-center gap-3 text-white`,children:[(0,k.jsx)(`button`,{type:`button`,className:v(A,`border-white/25 bg-white/10 text-white hover:bg-white/20`),onClick:()=>_(l-1),disabled:l===0,"aria-label":`Previous screen`,children:(0,k.jsx)(o,{className:`size-4`})}),(0,k.jsx)(`button`,{type:`button`,className:v(A,`border-white/25 bg-white/10 text-white hover:bg-white/20`),onClick:()=>_(l+1),disabled:l===e.length-1,"aria-label":`Next screen`,children:(0,k.jsx)(c,{className:`size-4`})}),(0,k.jsxs)(`p`,{className:`min-w-0 flex-1 truncate text-sm`,children:[(0,k.jsxs)(`span`,{className:`font-mono text-xs opacity-60`,children:[String(l+1).padStart(2,`0`),` / `,String(e.length).padStart(2,`0`)]}),(0,k.jsx)(`span`,{className:`ml-3`,children:b.title})]}),(0,k.jsx)(`button`,{type:`button`,className:v(A,`border-white/25 bg-white/10 text-white hover:bg-white/20`),onClick:()=>p(!1),"aria-label":`Close`,children:(0,k.jsx)(g,{className:`size-4`})})]}),(0,k.jsx)(`div`,{className:`relative min-h-0 flex-1`,children:(0,k.jsx)(`div`,{className:`absolute inset-0 overflow-hidden rounded-xl bg-white`,children:(0,k.jsx)(u,{src:b.src,title:b.title,designWidth:Math.max(n,1440)},b.src)})})]})]})}var O,k,A;function j(){return(j=e((()=>{O=n(),a(),s(),p(),T(),h(),_(),l(),k=t(),A=`flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-35`,E.__docgenInfo={description:`Plain DOM browser chrome: three dots and an address pill. No tabs.`,methods:[],displayName:`BrowserFrame`,props:{url:{required:!0,tsType:{name:`string`},description:``},aspect:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.6`,computed:!1}},children:{required:!0,tsType:{name:`ReactNode`},description:``},className:{required:!1,tsType:{name:`string`},description:``}}},D.__docgenInfo={description:`Carousel of live screens (prototype routes or Storybook stories), one large slide at a time.
Bleeds off the right edge on wide screens so the next slide peeks in. Only the current slide and
its neighbours load. "Expand" opens the current slide near full screen.`,methods:[],displayName:`LiveCarousel`,props:{slides:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Tab label. */
  title: string;
  /** Address shown in the bar (shortened). */
  url: string;
  /** The page loaded live. */
  src: string;
  /** Layout width for this tab (smaller = content shown larger). Defaults to the window's. */
  designWidth?: number;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0},description:`Tab label.`},{key:`url`,value:{name:`string`,required:!0},description:`Address shown in the bar (shortened).`},{key:`src`,value:{name:`string`,required:!0},description:`The page loaded live.`},{key:`designWidth`,value:{name:`number`,required:!1},description:`Layout width for this tab (smaller = content shown larger). Defaults to the window's.`}]}}],raw:`LiveTab[]`},description:``},aspect:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.6`,computed:!1}},designWidth:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1280`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function M({figure:e,className:t}){return(0,z.jsxs)(`figure`,{className:v(`flex flex-col gap-2.5`,t),children:[(0,z.jsx)(`div`,{className:`flex w-full items-center justify-center overflow-hidden`,style:{aspectRatio:e.aspect??`16 / 10`,background:e.background??`var(--color-muted)`},children:e.src?e.inset?(0,z.jsx)(`img`,{src:e.src,alt:e.caption??``,className:`max-h-[86%] max-w-[88%] rounded-[4px] object-contain shadow-[0_2px_6px_rgba(0,0,0,0.08),0_16px_40px_rgba(0,0,0,0.12)]`}):(0,z.jsx)(`img`,{src:e.src,alt:e.caption??``,className:`size-full object-cover`}):(0,z.jsx)(`span`,{className:`px-6 text-center font-mono text-xs tracking-wide text-foreground/50`,children:e.caption??`Figure`})}),e.caption&&(0,z.jsx)(`figcaption`,{className:`text-sm text-muted-foreground`,children:e.caption})]})}function N({items:e,scaleLabel:t,caption:n}){let r=Math.max(...e.map(e=>e.minutes));return(0,z.jsxs)(`figure`,{className:`flex flex-col gap-4`,children:[(0,z.jsx)(`ol`,{className:`flex flex-col border-t border-border`,children:e.map(e=>(0,z.jsxs)(`li`,{className:`grid grid-cols-[84px_minmax(0,1fr)] items-center gap-x-5 gap-y-2 border-b border-border py-4 sm:grid-cols-[104px_minmax(0,1fr)]`,children:[(0,z.jsx)(`span`,{className:`font-heading text-xl tracking-tight text-foreground sm:text-2xl`,children:e.value}),(0,z.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-2`,children:[(0,z.jsx)(`span`,{className:`text-sm text-foreground/85`,children:e.label}),(0,z.jsx)(`span`,{className:`relative block h-1.5 w-full overflow-hidden rounded-full bg-muted`,"aria-hidden":!0,children:(0,z.jsx)(`span`,{className:`absolute inset-y-0 left-0 rounded-full bg-brand`,style:{width:`${Math.max(e.minutes/r*100,1.5)}%`}})})]})]},e.label))}),(t||n)&&(0,z.jsxs)(`figcaption`,{className:`flex flex-wrap justify-between gap-2 text-sm text-muted-foreground`,children:[n&&(0,z.jsx)(`span`,{children:n}),t&&(0,z.jsx)(`span`,{className:`font-mono text-xs`,children:t})]})]})}function P({block:e}){switch(e.type){case`heading`:return(0,z.jsx)(`h2`,{className:`font-heading text-2xl leading-snug font-normal tracking-tight text-foreground sm:text-[28px]`,children:e.text});case`subheading`:return(0,z.jsx)(`h3`,{className:`font-heading text-lg font-medium text-foreground`,children:e.text});case`paragraph`:return(0,z.jsx)(`p`,{className:`text-[15px] leading-relaxed text-muted-foreground`,children:e.text});case`figure`:return(0,z.jsx)(M,{figure:e.figure});case`figureRow`:return(0,z.jsx)(`div`,{className:v(`grid grid-cols-1 gap-4`,e.columns===2?`sm:grid-cols-2`:`sm:grid-cols-3`),children:e.figures.map((e,t)=>(0,z.jsx)(M,{figure:e},t))});case`options`:return(0,z.jsx)(`div`,{className:`flex flex-col gap-10`,children:e.items.map(e=>(0,z.jsxs)(`div`,{className:`grid grid-cols-1 items-end gap-4 sm:grid-cols-[2fr_1fr]`,children:[(0,z.jsx)(M,{figure:{...e.figure,caption:void 0}}),(0,z.jsxs)(`div`,{className:`flex flex-col gap-1.5 pb-1`,children:[(0,z.jsx)(`p`,{className:`text-sm font-medium text-foreground`,children:e.title}),(0,z.jsx)(`p`,{className:`text-sm leading-relaxed text-muted-foreground`,children:e.text})]})]},e.title))});case`decision`:return(0,z.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,z.jsx)(`h3`,{className:`font-heading text-lg font-medium text-foreground`,children:e.title}),(0,z.jsx)(`p`,{className:`text-[15px] leading-relaxed text-muted-foreground`,children:e.text}),e.figure&&(0,z.jsx)(M,{figure:e.figure})]});case`stats`:return(0,z.jsx)(`dl`,{className:`grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3`,children:e.items.map(e=>(0,z.jsxs)(`div`,{className:`flex flex-col gap-1 bg-background p-5`,children:[(0,z.jsx)(`dt`,{className:`order-2 text-sm text-muted-foreground`,children:e.label}),(0,z.jsx)(`dd`,{className:`order-1 font-heading text-4xl tracking-tight text-foreground`,children:e.value})]},e.label))});case`steps`:return(0,z.jsx)(`ol`,{className:v(`grid grid-cols-1 gap-4`,e.items.length===3?`sm:grid-cols-3`:`sm:grid-cols-2`),children:e.items.map((e,t)=>(0,z.jsxs)(`li`,{className:`flex flex-col gap-2 bg-muted p-5`,children:[(0,z.jsx)(`span`,{className:`font-mono text-xs text-brand`,children:String(t+1).padStart(2,`0`)}),(0,z.jsx)(`p`,{className:`text-sm font-medium text-foreground`,children:e.title}),e.text&&(0,z.jsx)(`p`,{className:`text-sm leading-relaxed text-muted-foreground`,children:e.text})]},e.title))});case`browser`:return(0,z.jsx)(D,{slides:e.tabs,aspect:e.aspect,designWidth:e.designWidth,caption:e.caption});case`collage`:return(0,z.jsx)(b,{collage:e.collage});case`composite`:return(0,z.jsx)(S,{composite:e.composite});case`tiles`:return(0,z.jsx)(`div`,{className:v(`grid grid-cols-1 gap-4`,e.columns===3?`sm:grid-cols-3`:`sm:grid-cols-2`),children:e.items.map((e,t)=>(0,z.jsxs)(`div`,{className:`flex flex-col gap-2.5`,children:[(0,z.jsx)(S,{composite:e.composite}),e.title&&(0,z.jsx)(`p`,{className:`text-sm font-medium text-foreground`,children:e.title}),e.text&&(0,z.jsx)(`p`,{className:`text-sm leading-relaxed text-muted-foreground`,children:e.text})]},t))});case`timeline`:return(0,z.jsx)(N,{items:e.items,scaleLabel:e.scaleLabel,caption:e.caption});case`choices`:return(0,z.jsxs)(`figure`,{className:`flex flex-col gap-2.5`,children:[(0,z.jsx)(`ol`,{className:`flex flex-col gap-3`,children:e.items.map(t=>(0,z.jsxs)(`li`,{className:`grid grid-cols-1 items-start gap-3 p-4 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-5 sm:p-5`,style:{background:e.background??`var(--color-muted)`},children:[(0,z.jsxs)(`p`,{className:`flex items-baseline gap-2.5 sm:flex-col sm:gap-1`,children:[(0,z.jsx)(`span`,{className:`font-heading text-2xl tracking-tight text-foreground`,children:t.key}),(0,z.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:t.title})]}),(0,z.jsx)(`img`,{src:t.src,alt:`Option ${t.key}: ${t.title}`,className:`w-full rounded-[4px] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_10px_28px_rgba(0,0,0,0.08)]`})]},t.key))}),e.caption&&(0,z.jsx)(`figcaption`,{className:`text-sm text-muted-foreground`,children:e.caption})]});case`phones`:return(0,z.jsx)(d,{screens:e.screens,caption:e.caption});case`note`:return(0,z.jsxs)(`div`,{className:`flex flex-col gap-2 border-l-2 border-line-strong bg-muted px-5 py-4`,children:[e.title&&(0,z.jsx)(`p`,{className:`font-mono text-[11px] tracking-wide text-muted-foreground uppercase`,children:e.title}),(0,z.jsx)(`p`,{className:`text-sm leading-relaxed text-muted-foreground`,children:e.text})]});case`reflections`:return(0,z.jsx)(`div`,{className:v(`grid grid-cols-1 gap-4`,e.items.length>=3?`sm:grid-cols-3`:`sm:grid-cols-2`),children:e.items.map(e=>(0,z.jsxs)(`div`,{className:`flex flex-col gap-2 bg-muted p-5`,children:[(0,z.jsx)(`p`,{className:`text-sm font-medium text-foreground`,children:e.title}),(0,z.jsx)(`p`,{className:`text-sm leading-relaxed text-muted-foreground`,children:e.text})]},e.title))})}}function F(e){let[t,n]=(0,R.useState)(e[0]);return(0,R.useEffect)(()=>{let t=new IntersectionObserver(e=>{let t=e.filter(e=>e.isIntersecting);t.length&&n(t[0].target.id)},{rootMargin:`-25% 0px -65% 0px`});return e.forEach(e=>{let n=document.getElementById(e);n&&t.observe(n)}),()=>t.disconnect()},[e]),t}function I({sections:e,active:t}){return(0,z.jsx)(`nav`,{"aria-label":`On this page`,children:(0,z.jsx)(`ul`,{className:`flex flex-col gap-1.5`,children:e.map(e=>(0,z.jsx)(`li`,{children:(0,z.jsxs)(`a`,{href:`#${e.id}`,onClick:t=>{let n=document.getElementById(e.id);n&&(t.preventDefault(),n.scrollIntoView({behavior:`smooth`,block:`start`}))},"aria-current":e.id===t?`location`:void 0,className:v(`relative text-sm transition-colors`,e.id===t?`text-brand`:`text-muted-foreground hover:text-foreground`),children:[e.id===t&&(0,z.jsx)(`span`,{"aria-hidden":!0,className:`absolute top-1/2 -left-2.5 size-1 -translate-y-1/2 rounded-full bg-brand`}),e.label]})},e.id))})})}function L({study:e,workHref:t=`#`,topBar:n}){let r=F(e.sections.map(e=>e.id));return(0,z.jsxs)(`div`,{className:`min-h-svh overflow-x-clip bg-background text-foreground`,children:[n,(0,z.jsxs)(`header`,{className:v(`text-sm`,n?`mx-auto w-full max-w-[1100px] px-6 pt-6`:`px-6 py-5`),children:[(0,z.jsx)(`a`,{href:t,target:`_top`,className:`text-muted-foreground hover:text-foreground`,children:`Work`}),(0,z.jsx)(`span`,{className:`mx-1.5 text-muted-foreground/60`,children:`/`}),(0,z.jsx)(`span`,{className:`text-foreground`,children:e.project})]}),(0,z.jsxs)(`div`,{className:`mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-10 px-6 pt-10 pb-28 lg:grid-cols-[180px_minmax(0,720px)] lg:gap-16`,children:[(0,z.jsx)(`aside`,{className:`hidden lg:block`,children:(0,z.jsx)(`div`,{className:`sticky top-24 pl-2.5`,children:(0,z.jsx)(I,{sections:e.sections,active:r})})}),(0,z.jsxs)(`article`,{className:`flex min-w-0 flex-col gap-16`,children:[(0,z.jsxs)(`header`,{className:`flex flex-col gap-8`,children:[(0,z.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[e.tags&&(0,z.jsx)(`p`,{className:`flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase`,children:e.tags.map((e,t)=>t===0?(0,z.jsxs)(`span`,{children:[e,` ·`]},e):(0,z.jsx)(`span`,{className:`rounded-sm border border-border px-1.5 py-0.5`,children:e},e))}),(0,z.jsx)(`h1`,{className:`font-heading text-3xl leading-tight font-normal tracking-tight sm:text-[40px]`,children:e.title}),e.subtitle&&(0,z.jsx)(`p`,{className:`text-lg leading-relaxed text-muted-foreground`,children:e.subtitle}),e.role&&(0,z.jsx)(`p`,{className:`font-mono text-xs text-muted-foreground`,children:e.role})]}),e.heroCollage?(0,z.jsx)(b,{collage:e.heroCollage}):e.heroComposite?(0,z.jsx)(S,{composite:e.heroComposite}):e.hero&&(0,z.jsx)(M,{figure:e.hero}),(0,z.jsx)(`dl`,{className:`grid grid-cols-2 gap-6 text-sm sm:grid-cols-3`,children:e.meta.map(e=>(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{className:`text-muted-foreground`,children:e.label}),e.values.map(e=>(0,z.jsx)(`dd`,{className:`mt-1 text-foreground/85`,children:e},e))]},e.label))})]}),e.sections.map(e=>(0,z.jsxs)(`section`,{id:e.id,className:`flex scroll-mt-24 flex-col gap-6`,children:[(0,z.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e.label}),e.blocks.map((e,t)=>(0,z.jsx)(P,{block:e},t))]},e.id))]})]})]})}var R,z;function B(){return(B=e((()=>{R=n(),_(),y(),x(),j(),l(),f(),z=t(),I.__docgenInfo={description:``,methods:[],displayName:`CaseStudyToc`,props:{sections:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  /** Label in the table of contents and above the section. */
  label: string;
  blocks: CsBlock[];
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0},description:`Label in the table of contents and above the section.`},{key:`blocks`,value:{name:`Array`,elements:[{name:`union`,raw:`| { type: 'heading'; text: string }
| { type: 'subheading'; text: string }
| { type: 'paragraph'; text: string }
| { type: 'figure'; figure: CsFigure }
| { type: 'figureRow'; figures: CsFigure[]; columns?: 2 | 3 }
| { type: 'options'; items: { title: string; text: string; figure: CsFigure }[] }
| { type: 'decision'; title: string; text: string; figure?: CsFigure }
| { type: 'reflections'; items: { title: string; text: string }[] }
/** Big numbers row (carlthomasiv.com "Outcomes"). */
| { type: 'stats'; items: { value: string; label: string }[] }
/** Numbered cards, e.g. principles or a flow: 01 Title / text. */
| { type: 'steps'; items: { title: string; text?: string }[] }
/** Live screens in a large carousel of browser frames (no tabs), with an Expand view. */
| { type: 'browser'; tabs: LiveTab[]; caption?: string; aspect?: number; designWidth?: number }
/** Real components from the design system, arranged on the container surface. */
| { type: 'collage'; collage: Collage }
/** Backdrop + device cut-outs layered in code. */
| { type: 'composite'; composite: CsComposite }
/** Row of composites, optionally with a title and a line under each. */
| { type: 'tiles'; items: { composite: CsComposite; title?: string; text?: string }[]; columns?: 2 | 3 }
/** Turnaround bars on one shared linear scale (minutes). */
| { type: 'timeline'; items: { value: string; label: string; minutes: number }[]; scaleLabel?: string; caption?: string }
/** Lettered alternatives stacked at full width, e.g. options A to D from one review. */
| { type: 'choices'; items: { key: string; title: string; src: string }[]; background?: string; caption?: string }
/** Mobile web screens, live, each in a phone with a browser around it. */
| { type: 'phones'; screens: PhoneScreen[]; caption?: string }
/** Quiet bordered note, e.g. the limits of the work. */
| { type: 'note'; title?: string; text: string }`,elements:[{name:`signature`,type:`object`,raw:`{ type: 'heading'; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'heading'`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'subheading'; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'subheading'`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'paragraph'; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'paragraph'`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'figure'; figure: CsFigure }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'figure'`,required:!0}},{key:`figure`,value:{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'figureRow'; figures: CsFigure[]; columns?: 2 | 3 }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'figureRow'`,required:!0}},{key:`figures`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}],raw:`CsFigure[]`,required:!0}},{key:`columns`,value:{name:`union`,raw:`2 | 3`,elements:[{name:`literal`,value:`2`},{name:`literal`,value:`3`}],required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'options'; items: { title: string; text: string; figure: CsFigure }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'options'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ title: string; text: string; figure: CsFigure }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!0}},{key:`figure`,value:{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}}]}}],raw:`{ title: string; text: string; figure: CsFigure }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'decision'; title: string; text: string; figure?: CsFigure }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'decision'`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!0}},{key:`figure`,value:{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'reflections'; items: { title: string; text: string }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'reflections'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ title: string; text: string }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}}],raw:`{ title: string; text: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'stats'; items: { value: string; label: string }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'stats'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ value: string; label: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}}]}}],raw:`{ value: string; label: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'steps'; items: { title: string; text?: string }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'steps'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ title: string; text?: string }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!1}}]}}],raw:`{ title: string; text?: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'browser'; tabs: LiveTab[]; caption?: string; aspect?: number; designWidth?: number }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'browser'`,required:!0}},{key:`tabs`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Tab label. */
  title: string;
  /** Address shown in the bar (shortened). */
  url: string;
  /** The page loaded live. */
  src: string;
  /** Layout width for this tab (smaller = content shown larger). Defaults to the window's. */
  designWidth?: number;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0},description:`Tab label.`},{key:`url`,value:{name:`string`,required:!0},description:`Address shown in the bar (shortened).`},{key:`src`,value:{name:`string`,required:!0},description:`The page loaded live.`},{key:`designWidth`,value:{name:`number`,required:!1},description:`Layout width for this tab (smaller = content shown larger). Defaults to the window's.`}]}}],raw:`LiveTab[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}},{key:`aspect`,value:{name:`number`,required:!1}},{key:`designWidth`,value:{name:`number`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'collage'; collage: Collage }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'collage'`,required:!0}},{key:`collage`,value:{name:`signature`,type:`object`,raw:`{
  aspect?: string;
  /** Surface behind the pieces (CSS). Default: the warm container colour. */
  background?: string;
  /** Brand colour; a few percent of it tints the surface so each project reads differently. */
  tint?: string;
  items: CollageItem[];
  caption?: string;
}`,signature:{properties:[{key:`aspect`,value:{name:`string`,required:!1}},{key:`background`,value:{name:`string`,required:!1},description:`Surface behind the pieces (CSS). Default: the warm container colour.`},{key:`tint`,value:{name:`string`,required:!1},description:`Brand colour; a few percent of it tints the surface so each project reads differently.`},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the tile (0–1). */
  width: number;
  /** Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge. */
  x: number;
  /** Top edge (0–1). */
  y: number;
  /** Put the capture on a white card with padding. Use for loose elements with no surface of their own. */
  card?: boolean;
  /** Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape. */
  radius?: number;
  /** No shadow, for logos and illustrations that should sit flat on the surface. */
  flat?: boolean;
  rotate?: number;
  z?: number;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the tile (0–1).`},{key:`x`,value:{name:`number`,required:!0},description:`Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge.`},{key:`y`,value:{name:`number`,required:!0},description:`Top edge (0–1).`},{key:`card`,value:{name:`boolean`,required:!1},description:`Put the capture on a white card with padding. Use for loose elements with no surface of their own.`},{key:`radius`,value:{name:`number`,required:!1},description:`Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape.`},{key:`flat`,value:{name:`boolean`,required:!1},description:`No shadow, for logos and illustrations that should sit flat on the surface.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`z`,value:{name:`number`,required:!1}}]}}],raw:`CollageItem[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}}]},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'composite'; composite: CsComposite }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'composite'`,required:!0}},{key:`composite`,value:{name:`signature`,type:`object`,raw:`{
  /** Photo or texture behind the devices (AI-generated backdrops hold no UI and no text). */
  backdrop?: string;
  /** CSS background used with or instead of the backdrop image. */
  background?: string;
  aspect?: string;
  layers?: CsLayer[];
  caption?: string;
  /** Darkens the backdrop, 0–1, so light devices stand out. */
  scrim?: number;
}`,signature:{properties:[{key:`backdrop`,value:{name:`string`,required:!1},description:`Photo or texture behind the devices (AI-generated backdrops hold no UI and no text).`},{key:`background`,value:{name:`string`,required:!1},description:`CSS background used with or instead of the backdrop image.`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`layers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the figure. */
  width: number;
  /** Horizontal centre of the layer (0.5 = middle). */
  x?: number;
  /** Top edge of the layer; values near 1 push it off the bottom so it bleeds. */
  y?: number;
  rotate?: number;
  /** Soft drop shadow under the device (on by default). */
  shadow?: boolean;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the figure.`},{key:`x`,value:{name:`number`,required:!1},description:`Horizontal centre of the layer (0.5 = middle).`},{key:`y`,value:{name:`number`,required:!1},description:`Top edge of the layer; values near 1 push it off the bottom so it bleeds.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`shadow`,value:{name:`boolean`,required:!1},description:`Soft drop shadow under the device (on by default).`}]}}],raw:`CsLayer[]`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}},{key:`scrim`,value:{name:`number`,required:!1},description:`Darkens the backdrop, 0–1, so light devices stand out.`}]},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'tiles'; items: { composite: CsComposite; title?: string; text?: string }[]; columns?: 2 | 3 }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'tiles'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ composite: CsComposite; title?: string; text?: string }`,signature:{properties:[{key:`composite`,value:{name:`signature`,type:`object`,raw:`{
  /** Photo or texture behind the devices (AI-generated backdrops hold no UI and no text). */
  backdrop?: string;
  /** CSS background used with or instead of the backdrop image. */
  background?: string;
  aspect?: string;
  layers?: CsLayer[];
  caption?: string;
  /** Darkens the backdrop, 0–1, so light devices stand out. */
  scrim?: number;
}`,signature:{properties:[{key:`backdrop`,value:{name:`string`,required:!1},description:`Photo or texture behind the devices (AI-generated backdrops hold no UI and no text).`},{key:`background`,value:{name:`string`,required:!1},description:`CSS background used with or instead of the backdrop image.`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`layers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the figure. */
  width: number;
  /** Horizontal centre of the layer (0.5 = middle). */
  x?: number;
  /** Top edge of the layer; values near 1 push it off the bottom so it bleeds. */
  y?: number;
  rotate?: number;
  /** Soft drop shadow under the device (on by default). */
  shadow?: boolean;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the figure.`},{key:`x`,value:{name:`number`,required:!1},description:`Horizontal centre of the layer (0.5 = middle).`},{key:`y`,value:{name:`number`,required:!1},description:`Top edge of the layer; values near 1 push it off the bottom so it bleeds.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`shadow`,value:{name:`boolean`,required:!1},description:`Soft drop shadow under the device (on by default).`}]}}],raw:`CsLayer[]`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}},{key:`scrim`,value:{name:`number`,required:!1},description:`Darkens the backdrop, 0–1, so light devices stand out.`}]},required:!0}},{key:`title`,value:{name:`string`,required:!1}},{key:`text`,value:{name:`string`,required:!1}}]}}],raw:`{ composite: CsComposite; title?: string; text?: string }[]`,required:!0}},{key:`columns`,value:{name:`union`,raw:`2 | 3`,elements:[{name:`literal`,value:`2`},{name:`literal`,value:`3`}],required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'timeline'; items: { value: string; label: string; minutes: number }[]; scaleLabel?: string; caption?: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'timeline'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ value: string; label: string; minutes: number }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`minutes`,value:{name:`number`,required:!0}}]}}],raw:`{ value: string; label: string; minutes: number }[]`,required:!0}},{key:`scaleLabel`,value:{name:`string`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'choices'; items: { key: string; title: string; src: string }[]; background?: string; caption?: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'choices'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ key: string; title: string; src: string }`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`src`,value:{name:`string`,required:!0}}]}}],raw:`{ key: string; title: string; src: string }[]`,required:!0}},{key:`background`,value:{name:`string`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'phones'; screens: PhoneScreen[]; caption?: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'phones'`,required:!0}},{key:`screens`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Label under the phone. */
  title: string;
  /** Domain shown in the address bar. */
  domain: string;
  /** Live page, laid out at phone width. */
  src?: string;
  /** Static screenshot instead of a live page (shown from the top). */
  image?: string;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0},description:`Label under the phone.`},{key:`domain`,value:{name:`string`,required:!0},description:`Domain shown in the address bar.`},{key:`src`,value:{name:`string`,required:!1},description:`Live page, laid out at phone width.`},{key:`image`,value:{name:`string`,required:!1},description:`Static screenshot instead of a live page (shown from the top).`}]}}],raw:`PhoneScreen[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'note'; title?: string; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'note'`,required:!0}},{key:`title`,value:{name:`string`,required:!1}},{key:`text`,value:{name:`string`,required:!0}}]}}]}],raw:`CsBlock[]`,required:!0}}]}}],raw:`CsSection[]`},description:``},active:{required:!0,tsType:{name:`string`},description:``}}},L.__docgenInfo={description:`Case study page modelled on rachelchen.tech: breadcrumb, sticky TOC, title + meta, sectioned story.`,methods:[],displayName:`CaseStudyPage`,props:{study:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  title: string;
  /** One line under the title. */
  subtitle?: string;
  /** Small tags above the title, e.g. company and disciplines. */
  tags?: string[];
  /** Role and status line, e.g. "Design Systems Designer (Contract) · 2026". */
  role?: string;
  /** Lead image under the header. */
  hero?: CsFigure;
  /** Lead composite (backdrop + devices); used instead of \`hero\` when set. */
  heroComposite?: CsComposite;
  /** Lead image built from real components; used first when set. */
  heroCollage?: Collage;
  /** Breadcrumb project name, e.g. "Nimbus". */
  project: string;
  meta: { label: string; values: string[] }[];
  sections: CsSection[];
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`subtitle`,value:{name:`string`,required:!1},description:`One line under the title.`},{key:`tags`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`Small tags above the title, e.g. company and disciplines.`},{key:`role`,value:{name:`string`,required:!1},description:`Role and status line, e.g. "Design Systems Designer (Contract) · 2026".`},{key:`hero`,value:{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1},description:`Lead image under the header.`},{key:`heroComposite`,value:{name:`signature`,type:`object`,raw:`{
  /** Photo or texture behind the devices (AI-generated backdrops hold no UI and no text). */
  backdrop?: string;
  /** CSS background used with or instead of the backdrop image. */
  background?: string;
  aspect?: string;
  layers?: CsLayer[];
  caption?: string;
  /** Darkens the backdrop, 0–1, so light devices stand out. */
  scrim?: number;
}`,signature:{properties:[{key:`backdrop`,value:{name:`string`,required:!1},description:`Photo or texture behind the devices (AI-generated backdrops hold no UI and no text).`},{key:`background`,value:{name:`string`,required:!1},description:`CSS background used with or instead of the backdrop image.`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`layers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the figure. */
  width: number;
  /** Horizontal centre of the layer (0.5 = middle). */
  x?: number;
  /** Top edge of the layer; values near 1 push it off the bottom so it bleeds. */
  y?: number;
  rotate?: number;
  /** Soft drop shadow under the device (on by default). */
  shadow?: boolean;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the figure.`},{key:`x`,value:{name:`number`,required:!1},description:`Horizontal centre of the layer (0.5 = middle).`},{key:`y`,value:{name:`number`,required:!1},description:`Top edge of the layer; values near 1 push it off the bottom so it bleeds.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`shadow`,value:{name:`boolean`,required:!1},description:`Soft drop shadow under the device (on by default).`}]}}],raw:`CsLayer[]`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}},{key:`scrim`,value:{name:`number`,required:!1},description:`Darkens the backdrop, 0–1, so light devices stand out.`}]},required:!0},description:"Lead composite (backdrop + devices); used instead of `hero` when set."},{key:`heroCollage`,value:{name:`signature`,type:`object`,raw:`{
  aspect?: string;
  /** Surface behind the pieces (CSS). Default: the warm container colour. */
  background?: string;
  /** Brand colour; a few percent of it tints the surface so each project reads differently. */
  tint?: string;
  items: CollageItem[];
  caption?: string;
}`,signature:{properties:[{key:`aspect`,value:{name:`string`,required:!1}},{key:`background`,value:{name:`string`,required:!1},description:`Surface behind the pieces (CSS). Default: the warm container colour.`},{key:`tint`,value:{name:`string`,required:!1},description:`Brand colour; a few percent of it tints the surface so each project reads differently.`},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the tile (0–1). */
  width: number;
  /** Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge. */
  x: number;
  /** Top edge (0–1). */
  y: number;
  /** Put the capture on a white card with padding. Use for loose elements with no surface of their own. */
  card?: boolean;
  /** Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape. */
  radius?: number;
  /** No shadow, for logos and illustrations that should sit flat on the surface. */
  flat?: boolean;
  rotate?: number;
  z?: number;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the tile (0–1).`},{key:`x`,value:{name:`number`,required:!0},description:`Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge.`},{key:`y`,value:{name:`number`,required:!0},description:`Top edge (0–1).`},{key:`card`,value:{name:`boolean`,required:!1},description:`Put the capture on a white card with padding. Use for loose elements with no surface of their own.`},{key:`radius`,value:{name:`number`,required:!1},description:`Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape.`},{key:`flat`,value:{name:`boolean`,required:!1},description:`No shadow, for logos and illustrations that should sit flat on the surface.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`z`,value:{name:`number`,required:!1}}]}}],raw:`CollageItem[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}}]},required:!0},description:`Lead image built from real components; used first when set.`},{key:`project`,value:{name:`string`,required:!0},description:`Breadcrumb project name, e.g. "Nimbus".`},{key:`meta`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; values: string[] }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`values`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`{ label: string; values: string[] }[]`,required:!0}},{key:`sections`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  /** Label in the table of contents and above the section. */
  label: string;
  blocks: CsBlock[];
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0},description:`Label in the table of contents and above the section.`},{key:`blocks`,value:{name:`Array`,elements:[{name:`union`,raw:`| { type: 'heading'; text: string }
| { type: 'subheading'; text: string }
| { type: 'paragraph'; text: string }
| { type: 'figure'; figure: CsFigure }
| { type: 'figureRow'; figures: CsFigure[]; columns?: 2 | 3 }
| { type: 'options'; items: { title: string; text: string; figure: CsFigure }[] }
| { type: 'decision'; title: string; text: string; figure?: CsFigure }
| { type: 'reflections'; items: { title: string; text: string }[] }
/** Big numbers row (carlthomasiv.com "Outcomes"). */
| { type: 'stats'; items: { value: string; label: string }[] }
/** Numbered cards, e.g. principles or a flow: 01 Title / text. */
| { type: 'steps'; items: { title: string; text?: string }[] }
/** Live screens in a large carousel of browser frames (no tabs), with an Expand view. */
| { type: 'browser'; tabs: LiveTab[]; caption?: string; aspect?: number; designWidth?: number }
/** Real components from the design system, arranged on the container surface. */
| { type: 'collage'; collage: Collage }
/** Backdrop + device cut-outs layered in code. */
| { type: 'composite'; composite: CsComposite }
/** Row of composites, optionally with a title and a line under each. */
| { type: 'tiles'; items: { composite: CsComposite; title?: string; text?: string }[]; columns?: 2 | 3 }
/** Turnaround bars on one shared linear scale (minutes). */
| { type: 'timeline'; items: { value: string; label: string; minutes: number }[]; scaleLabel?: string; caption?: string }
/** Lettered alternatives stacked at full width, e.g. options A to D from one review. */
| { type: 'choices'; items: { key: string; title: string; src: string }[]; background?: string; caption?: string }
/** Mobile web screens, live, each in a phone with a browser around it. */
| { type: 'phones'; screens: PhoneScreen[]; caption?: string }
/** Quiet bordered note, e.g. the limits of the work. */
| { type: 'note'; title?: string; text: string }`,elements:[{name:`signature`,type:`object`,raw:`{ type: 'heading'; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'heading'`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'subheading'; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'subheading'`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'paragraph'; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'paragraph'`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'figure'; figure: CsFigure }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'figure'`,required:!0}},{key:`figure`,value:{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'figureRow'; figures: CsFigure[]; columns?: 2 | 3 }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'figureRow'`,required:!0}},{key:`figures`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}],raw:`CsFigure[]`,required:!0}},{key:`columns`,value:{name:`union`,raw:`2 | 3`,elements:[{name:`literal`,value:`2`},{name:`literal`,value:`3`}],required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'options'; items: { title: string; text: string; figure: CsFigure }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'options'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ title: string; text: string; figure: CsFigure }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!0}},{key:`figure`,value:{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}}]}}],raw:`{ title: string; text: string; figure: CsFigure }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'decision'; title: string; text: string; figure?: CsFigure }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'decision'`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!0}},{key:`figure`,value:{name:`signature`,type:`object`,raw:`{
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
}`,signature:{properties:[{key:`caption`,value:{name:`string`,required:!1}},{key:`src`,value:{name:`string`,required:!1},description:`Image URL; without it a tinted placeholder shows the caption.`},{key:`background`,value:{name:`string`,required:!1},description:`Background behind the figure (CSS color/gradient).`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`inset`,value:{name:`boolean`,required:!1},description:`Show the image inset on its background with a soft shadow (screenshots on a colour).`}]},required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'reflections'; items: { title: string; text: string }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'reflections'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ title: string; text: string }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!0}}]}}],raw:`{ title: string; text: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'stats'; items: { value: string; label: string }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'stats'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ value: string; label: string }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}}]}}],raw:`{ value: string; label: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'steps'; items: { title: string; text?: string }[] }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'steps'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ title: string; text?: string }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!1}}]}}],raw:`{ title: string; text?: string }[]`,required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'browser'; tabs: LiveTab[]; caption?: string; aspect?: number; designWidth?: number }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'browser'`,required:!0}},{key:`tabs`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Tab label. */
  title: string;
  /** Address shown in the bar (shortened). */
  url: string;
  /** The page loaded live. */
  src: string;
  /** Layout width for this tab (smaller = content shown larger). Defaults to the window's. */
  designWidth?: number;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0},description:`Tab label.`},{key:`url`,value:{name:`string`,required:!0},description:`Address shown in the bar (shortened).`},{key:`src`,value:{name:`string`,required:!0},description:`The page loaded live.`},{key:`designWidth`,value:{name:`number`,required:!1},description:`Layout width for this tab (smaller = content shown larger). Defaults to the window's.`}]}}],raw:`LiveTab[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}},{key:`aspect`,value:{name:`number`,required:!1}},{key:`designWidth`,value:{name:`number`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'collage'; collage: Collage }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'collage'`,required:!0}},{key:`collage`,value:{name:`signature`,type:`object`,raw:`{
  aspect?: string;
  /** Surface behind the pieces (CSS). Default: the warm container colour. */
  background?: string;
  /** Brand colour; a few percent of it tints the surface so each project reads differently. */
  tint?: string;
  items: CollageItem[];
  caption?: string;
}`,signature:{properties:[{key:`aspect`,value:{name:`string`,required:!1}},{key:`background`,value:{name:`string`,required:!1},description:`Surface behind the pieces (CSS). Default: the warm container colour.`},{key:`tint`,value:{name:`string`,required:!1},description:`Brand colour; a few percent of it tints the surface so each project reads differently.`},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the tile (0–1). */
  width: number;
  /** Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge. */
  x: number;
  /** Top edge (0–1). */
  y: number;
  /** Put the capture on a white card with padding. Use for loose elements with no surface of their own. */
  card?: boolean;
  /** Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape. */
  radius?: number;
  /** No shadow, for logos and illustrations that should sit flat on the surface. */
  flat?: boolean;
  rotate?: number;
  z?: number;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the tile (0–1).`},{key:`x`,value:{name:`number`,required:!0},description:`Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge.`},{key:`y`,value:{name:`number`,required:!0},description:`Top edge (0–1).`},{key:`card`,value:{name:`boolean`,required:!1},description:`Put the capture on a white card with padding. Use for loose elements with no surface of their own.`},{key:`radius`,value:{name:`number`,required:!1},description:`Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape.`},{key:`flat`,value:{name:`boolean`,required:!1},description:`No shadow, for logos and illustrations that should sit flat on the surface.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`z`,value:{name:`number`,required:!1}}]}}],raw:`CollageItem[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}}]},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'composite'; composite: CsComposite }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'composite'`,required:!0}},{key:`composite`,value:{name:`signature`,type:`object`,raw:`{
  /** Photo or texture behind the devices (AI-generated backdrops hold no UI and no text). */
  backdrop?: string;
  /** CSS background used with or instead of the backdrop image. */
  background?: string;
  aspect?: string;
  layers?: CsLayer[];
  caption?: string;
  /** Darkens the backdrop, 0–1, so light devices stand out. */
  scrim?: number;
}`,signature:{properties:[{key:`backdrop`,value:{name:`string`,required:!1},description:`Photo or texture behind the devices (AI-generated backdrops hold no UI and no text).`},{key:`background`,value:{name:`string`,required:!1},description:`CSS background used with or instead of the backdrop image.`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`layers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the figure. */
  width: number;
  /** Horizontal centre of the layer (0.5 = middle). */
  x?: number;
  /** Top edge of the layer; values near 1 push it off the bottom so it bleeds. */
  y?: number;
  rotate?: number;
  /** Soft drop shadow under the device (on by default). */
  shadow?: boolean;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the figure.`},{key:`x`,value:{name:`number`,required:!1},description:`Horizontal centre of the layer (0.5 = middle).`},{key:`y`,value:{name:`number`,required:!1},description:`Top edge of the layer; values near 1 push it off the bottom so it bleeds.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`shadow`,value:{name:`boolean`,required:!1},description:`Soft drop shadow under the device (on by default).`}]}}],raw:`CsLayer[]`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}},{key:`scrim`,value:{name:`number`,required:!1},description:`Darkens the backdrop, 0–1, so light devices stand out.`}]},required:!0}}]}},{name:`signature`,type:`object`,raw:`{ type: 'tiles'; items: { composite: CsComposite; title?: string; text?: string }[]; columns?: 2 | 3 }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'tiles'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ composite: CsComposite; title?: string; text?: string }`,signature:{properties:[{key:`composite`,value:{name:`signature`,type:`object`,raw:`{
  /** Photo or texture behind the devices (AI-generated backdrops hold no UI and no text). */
  backdrop?: string;
  /** CSS background used with or instead of the backdrop image. */
  background?: string;
  aspect?: string;
  layers?: CsLayer[];
  caption?: string;
  /** Darkens the backdrop, 0–1, so light devices stand out. */
  scrim?: number;
}`,signature:{properties:[{key:`backdrop`,value:{name:`string`,required:!1},description:`Photo or texture behind the devices (AI-generated backdrops hold no UI and no text).`},{key:`background`,value:{name:`string`,required:!1},description:`CSS background used with or instead of the backdrop image.`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`layers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the figure. */
  width: number;
  /** Horizontal centre of the layer (0.5 = middle). */
  x?: number;
  /** Top edge of the layer; values near 1 push it off the bottom so it bleeds. */
  y?: number;
  rotate?: number;
  /** Soft drop shadow under the device (on by default). */
  shadow?: boolean;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the figure.`},{key:`x`,value:{name:`number`,required:!1},description:`Horizontal centre of the layer (0.5 = middle).`},{key:`y`,value:{name:`number`,required:!1},description:`Top edge of the layer; values near 1 push it off the bottom so it bleeds.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`shadow`,value:{name:`boolean`,required:!1},description:`Soft drop shadow under the device (on by default).`}]}}],raw:`CsLayer[]`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}},{key:`scrim`,value:{name:`number`,required:!1},description:`Darkens the backdrop, 0–1, so light devices stand out.`}]},required:!0}},{key:`title`,value:{name:`string`,required:!1}},{key:`text`,value:{name:`string`,required:!1}}]}}],raw:`{ composite: CsComposite; title?: string; text?: string }[]`,required:!0}},{key:`columns`,value:{name:`union`,raw:`2 | 3`,elements:[{name:`literal`,value:`2`},{name:`literal`,value:`3`}],required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'timeline'; items: { value: string; label: string; minutes: number }[]; scaleLabel?: string; caption?: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'timeline'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ value: string; label: string; minutes: number }`,signature:{properties:[{key:`value`,value:{name:`string`,required:!0}},{key:`label`,value:{name:`string`,required:!0}},{key:`minutes`,value:{name:`number`,required:!0}}]}}],raw:`{ value: string; label: string; minutes: number }[]`,required:!0}},{key:`scaleLabel`,value:{name:`string`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'choices'; items: { key: string; title: string; src: string }[]; background?: string; caption?: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'choices'`,required:!0}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ key: string; title: string; src: string }`,signature:{properties:[{key:`key`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`src`,value:{name:`string`,required:!0}}]}}],raw:`{ key: string; title: string; src: string }[]`,required:!0}},{key:`background`,value:{name:`string`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'phones'; screens: PhoneScreen[]; caption?: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'phones'`,required:!0}},{key:`screens`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  /** Label under the phone. */
  title: string;
  /** Domain shown in the address bar. */
  domain: string;
  /** Live page, laid out at phone width. */
  src?: string;
  /** Static screenshot instead of a live page (shown from the top). */
  image?: string;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0},description:`Label under the phone.`},{key:`domain`,value:{name:`string`,required:!0},description:`Domain shown in the address bar.`},{key:`src`,value:{name:`string`,required:!1},description:`Live page, laid out at phone width.`},{key:`image`,value:{name:`string`,required:!1},description:`Static screenshot instead of a live page (shown from the top).`}]}}],raw:`PhoneScreen[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{ type: 'note'; title?: string; text: string }`,signature:{properties:[{key:`type`,value:{name:`literal`,value:`'note'`,required:!0}},{key:`title`,value:{name:`string`,required:!1}},{key:`text`,value:{name:`string`,required:!0}}]}}]}],raw:`CsBlock[]`,required:!0}}]}}],raw:`CsSection[]`,required:!0}}]}},description:``},workHref:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'#'`,computed:!1}},topBar:{required:!1,tsType:{name:`ReactNode`},description:`The global nav (SiteNav), rendered above the breadcrumb.`}}}})))()}export{j as i,B as n,D as r,L as t};