import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-0CB2prsV.js";import{n as s,t as c}from"./faq-list-jy1VDlK6.js";import{n as l,t as u}from"./dist-B1ljAZPu.js";import{n as d,t as ee}from"./cover-row-CpmRjyko.js";import{n as f,t as p}from"./hairline-figure-CqSeEsM-.js";import{i as m,n as h,o as g,r as _,s as v}from"./landing-CqJaJ7JA.js";import{n as y,t as b}from"./app-dock-BvTDXIJo.js";import{n as x,r as S,t as C}from"./page-sections-CwnYiFOG.js";import{n as w,t as te}from"./booking-footer-DqcfpN4E.js";import{i as ne,l as re,r as ie,u as T}from"./tokens-C4zsVE7i.js";import{n as ae,t as oe}from"./pill-button-CmGOusWx.js";import{n as se,t as E}from"./landing-nav-BPFBpNC-.js";import{n as ce,t as le}from"./landing-header-_TK3Nsae.js";import{n as D,t as O}from"./logo-grid-CJER0DA8.js";import{n as k,t as ue}from"./quote-pile-Di-Lr0Sz.js";import{n as de,t as fe}from"./service-cards-CiV3tuSX.js";import{n as pe,t as me}from"./step-cards-CxVGzjew.js";import{n as he,t as ge}from"./why-grid-BY3m--6h.js";var A,j,M;function N(){return(N=e((()=>{C(),A=[{slug:`work`,titleId:`about-work`},{slug:`process`,titleId:`about-process`},{slug:`why`,titleId:`about-why`},{slug:`what-i-do`,titleId:`about-design`},{slug:`tools`,titleId:`about-tools`},{slug:`clients`,titleId:`about-logos`},{slug:`quotes`,titleId:`about-quotes`},{slug:`faq`,titleId:`about-faq`},{slug:`contact`,titleId:`about-booking`}],j=(e,t=document)=>x(A,e,t),M=(e,t)=>S(A,e,t)})))()}function P({title:e}){let t=(0,I.useRef)(null),[n,r]=(0,I.useState)(0);(0,I.useLayoutEffect)(()=>{let e=t.current;if(!e)return;let n=()=>r(e.clientWidth);n();let i=new ResizeObserver(n);return i.observe(e),()=>i.disconnect()},[]);let i=Math.round(Math.min(120,Math.max(24,n*.8/R))),a=n>0&&n<z,o=Math.round(i*(a?2.5:1.5)),s=i*(a?3.2:2.4);return(0,L.jsxs)(`section`,{"aria-labelledby":`about-tools`,className:`mt-[clamp(64px,9vw,144px)] text-center`,children:[(0,L.jsx)(`h3`,{id:`about-tools`,className:`m-0 font-heading text-[clamp(22px,2.4vw,36px)] leading-none font-medium tracking-[-0.02em] text-foreground/80`,children:e}),(0,L.jsx)(`div`,{ref:t,role:`group`,"aria-labelledby":`about-tools`,className:`relative mx-auto mt-2`,style:{height:o+Math.max(56,i*.9)},children:n>0&&(0,L.jsx)(b,{theme:`dark`,position:`bottom`,baseItemSize:i,magnification:o,distance:s,running:!1,linkOut:!1,labelSize:Math.round(Math.max(13,i*.2))})})]})}function F({nav:e,navOutside:t=!1,header:n,work:r,steps:i,logos:a,design:o,why:s,quotes:l,faq:d,booking:f,onSection:m,className:h}){let g=(0,I.useRef)(null);M(g,m);let[_,v]=(0,I.useState)(0),[y,b]=(0,I.useState)(0),x=_!==y,S=(0,I.useRef)(0),C=e=>{e!==_&&(v(e),window.clearTimeout(S.current),S.current=window.setTimeout(()=>b(e),200))},w=r.filters?.[y]?.tag,T=(0,I.useMemo)(()=>w?r.items.filter(e=>e.tags?.includes(w)):r.items,[r.items,w]);return(0,L.jsxs)(`div`,{ref:g,className:u(`min-h-svh bg-background font-sans text-foreground`,h),children:[e&&!t?(0,L.jsx)(E,{...e}):null,(0,L.jsx)(le,{...n,bar:n.bar??!e}),(0,L.jsxs)(`main`,{children:[(0,L.jsx)(`section`,{"aria-labelledby":`about-work`,className:u(re,`dark mx-[clamp(6px,0.8vw,14px)] rounded-[clamp(32px,5vw,72px)] bg-background py-[clamp(72px,10vw,176px)] text-foreground`),children:(0,L.jsxs)(`div`,{className:ie,children:[(0,L.jsxs)(`div`,{className:`text-center`,children:[(0,L.jsx)(`h2`,{id:`about-work`,className:ne,children:r.title}),r.text&&(0,L.jsx)(`p`,{className:u(`text-[clamp(17px,1.6vw,23px)] leading-[1.3] tracking-[0.01em]`,`mx-auto mt-5 max-w-[46ch] text-balance text-muted-foreground`),children:r.text})]}),r.filters&&r.filters.length>1&&(0,L.jsx)(`ul`,{"aria-label":`Show projects`,className:`m-0 mt-[clamp(28px,3.6vw,56px)] flex list-none flex-wrap justify-center gap-x-[clamp(20px,3.4vw,56px)] gap-y-3 p-0`,children:r.filters.map((e,t)=>(0,L.jsx)(`li`,{children:(0,L.jsx)(`button`,{type:`button`,"aria-pressed":t===_,onClick:()=>C(t),className:u(`cursor-pointer border-b pb-1.5 text-[clamp(17px,1.55vw,24px)] outline-offset-4 transition-colors duration-300`,t===_?`border-foreground text-foreground`:`border-transparent text-foreground/55 hover:text-foreground`),children:e.label})},e.label))}),(0,L.jsx)(`div`,{className:u(`transition-opacity duration-200 ease-out motion-reduce:transition-none`,x&&`opacity-0`),children:(0,L.jsx)(ee,{label:r.title,items:T,perRow:r.perRow,action:r.action,hiddenId:r.hiddenId,still:r.still,grownOnArrival:r.grownOnArrival,className:r.filters&&r.filters.length>1?`mt-[clamp(24px,3.4vw,52px)]`:`mt-[clamp(32px,5vw,72px)]`})}),r.more&&r.more.links.length>0&&(0,L.jsxs)(`div`,{className:`mt-[clamp(28px,3.5vw,48px)] flex flex-wrap items-center gap-x-6 gap-y-4`,children:[(0,L.jsx)(`h3`,{className:`text-[clamp(12px,1vw,14.4px)] leading-none font-semibold tracking-normal uppercase text-muted-foreground`,children:r.more.label}),(0,L.jsx)(`ul`,{className:`m-0 flex list-none flex-wrap gap-3 p-0`,children:r.more.links.map(e=>(0,L.jsx)(`li`,{children:(0,L.jsx)(oe,{href:e.href,children:e.label})},e.href))})]})]})}),i&&i.items.length>0&&(0,L.jsx)(me,{title:i.title,titleId:`about-process`,intro:i.intro,steps:i.items,renderArt:(e,t)=>{let n=i.items[e].figure;return n?(0,L.jsx)(p,{figure:n,play:t,accent:!0,tone:`bright`,className:`h-full w-auto`}):null}}),(0,L.jsx)(ge,{label:s.label,labelId:`about-why`,text:s.text,cards:s.cards}),(0,L.jsx)(fe,{title:o.title,titleId:`about-design`,intro:o.intro,label:o.label,statement:o.statement,items:o.items,carouselOnPhone:!!o.art,renderArt:(e,t)=>{let n=o.art?.[e];if(n)return(0,L.jsx)(n,{className:u(`h-auto max-h-full w-auto`,t===`carousel`?`max-w-[88%] text-white/85`:`max-w-[62%] text-white/80`)});let r=o.items[e].figure;return r?(0,L.jsx)(p,{figure:r,accent:!0,tone:`bright`,className:`h-full w-auto max-w-full`}):null},children:o.tools&&(0,L.jsx)(P,{title:o.tools.title})}),(0,L.jsx)(O,{title:a.title,titleId:`about-logos`,logos:a.logos}),l&&l.quotes.length>0&&(0,L.jsx)(ue,{title:l.title,titleId:`about-quotes`,quotes:l.quotes,placeholder:l.placeholder})]}),(0,L.jsxs)(`div`,{className:`dark rounded-t-[clamp(32px,5vw,72px)] bg-background text-foreground`,children:[d&&d.items.length>0&&(0,L.jsx)(c,{title:d.title,titleId:`about-faq`,intro:d.intro,items:d.items,openOnArrival:d.openOnArrival}),(0,L.jsx)(te,{...f,titleId:`about-booking`})]})]})}var I,L,R,z;function B(){return(B=e((()=>{I=i(),f(),y(),d(),l(),w(),s(),ce(),se(),N(),D(),ae(),k(),de(),pe(),T(),he(),L=t(),R=11.1,z=520,F.__docgenInfo={description:`The landing page, in this order: a header with a headline as wide as the page; "What I do" as a
dark sheet of cards; project cards ("Selected work"); reasons to work with Justin; logos in cards
that grow into a grid; and a dark close with questions and answers and a booking calendar. Two
sections are optional and off the page for now: "How I work" (cards that turn dark, after the
work) and client quotes (after the logos).
Layout references Justin picked on Dec 3 2026: klarna.com/us (project cards), cuberto.com (step
cards, reasons, quotes, FAQ, dark close), outcrowd.io (logos, "What I do", the foot) and a
designer's portfolio header. Nothing of theirs is used.
Each section has a name for an address (\`LANDING_SECTIONS\`: what-i-do, tools, work, process, why,
clients, quotes, faq, contact): \`landingSectionElement\` finds one to scroll to, \`onSection\` reports the one in view.`,methods:[],displayName:`LandingPage`,props:{nav:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  /**
   * The initials shown at rest, and the name they become under the pointer or keyboard focus. With
   * \`via\` they open into that word first, which is then deciphered into the name.
   */
  brand: { short: string; via?: string; full: string };
  /** Where the brand leads. Default: the top of the page (\`#/\`). */
  href?: string;
  links?: { label: string; href: string }[];
  /** Fixed to the top of the window (default), or in the flow where it is put. */
  fixed?: boolean;
  /** Out of sight and out of reach, for as long as something lies over the page. */
  hidden?: boolean;
  /** Called for a click on the brand or a link, before the address changes. */
  onLink?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
}`,signature:{properties:[{key:`brand`,value:{name:`signature`,type:`object`,raw:`{ short: string; via?: string; full: string }`,signature:{properties:[{key:`short`,value:{name:`string`,required:!0}},{key:`via`,value:{name:`string`,required:!1}},{key:`full`,value:{name:`string`,required:!0}}]},required:!0},description:"The initials shown at rest, and the name they become under the pointer or keyboard focus. With\n`via` they open into that word first, which is then deciphered into the name."},{key:`href`,value:{name:`string`,required:!1},description:"Where the brand leads. Default: the top of the page (`#/`)."},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!1}},{key:`fixed`,value:{name:`boolean`,required:!1},description:`Fixed to the top of the window (default), or in the flow where it is put.`},{key:`hidden`,value:{name:`boolean`,required:!1},description:`Out of sight and out of reach, for as long as something lies over the page.`},{key:`onLink`,value:{name:`MouseEventHandler`,elements:[{name:`HTMLAnchorElement`}],raw:`MouseEventHandler<HTMLAnchorElement>`,required:!1},description:`Called for a click on the brand or a link, before the address changes.`},{key:`className`,value:{name:`string`,required:!1}}]}},description:`The bar fixed to the top of the window: initials that open into the name, and the page's links.
With it, the header leaves out its own row of name and links. Leave out for the header's row.`},navOutside:{required:!1,tsType:{name:`boolean`},description:`The bar is drawn by whoever holds the page, outside it (the app does, because its smooth
scrolling moves the page with a transform, and nothing fixed can live inside that). The page
then only keeps the bar's room.`,defaultValue:{value:`false`,computed:!1}},header:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  name: string;
  links?: { label: string; href: string }[];
  /**
   * The row with the name and the links. Turn it off where a bar of its own stands over the page
   * (\`LandingNav\`): the row's room is kept, empty, so nothing below moves. Default true.
   */
  bar?: boolean;
  /** Short facts in a row above the headline, shown in capitals. */
  meta?: string[];
  /** Two or three words, set as large as the page is wide, one word per line. */
  headline: string;
  /**
   * What stands as the headline's full stop. Default: a round black dot. Give something of your own
   * (an animated avatar, say) and it is drawn in a square box \`stopSize\` wide; make it fill that box.
   */
  stop?: ReactNode;
  /** Width of the full stop, in ems of the headline. Default 0.19 for the dot. */
  stopSize?: number;
  /**
   * How far below the baseline the full stop's box hangs, as a share of its size. The box stands on
   * the baseline; a drawing that leaves room under its figure (an avatar with space to land in)
   * needs a little drop for the figure itself to stand on the line. Default 0.
   */
  stopDrop?: number;
  /**
   * How the headline arrives on load. \`rise\`: each word rises out of a mask. \`cipher\`: the letters
   * come in left to right as a flicker of other letters that settles into the word, one word after
   * the other. Either way the full stop comes last. Default \`rise\`.
   */
  reveal?: 'rise' | 'cipher';
  /** Change it to play the headline's entrance again (the home page does each time it is arrived at). */
  replay?: number;
  photo?: { src: string; alt: string; position?: string };
  /** More than one photo: they are laid out as a fan of prints (\`PhotoFan\`) in place of the single \`photo\`. */
  photos?: FanPhoto[];
  caption?: string;
  /** One short line under the headline, what he does in a phrase ("Design systems, built as working code."). */
  line?: string;
  /** A link at the end of the statement's text (to the About page, say). */
  more?: { label: string; href: string };
  /** Beside the photo: a short line and a sentence or two. */
  statement?: {
    /** A short line above the text: a greeting, say. */
    title?: string;
    /** A waving hand after the title. */
    wave?: boolean;
    text: string;
  };
  actions?: { label: string; href: string }[];
  className?: string;
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!1}},{key:`bar`,value:{name:`boolean`,required:!1},description:"The row with the name and the links. Turn it off where a bar of its own stands over the page\n(`LandingNav`): the row's room is kept, empty, so nothing below moves. Default true."},{key:`meta`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:`Short facts in a row above the headline, shown in capitals.`},{key:`headline`,value:{name:`string`,required:!0},description:`Two or three words, set as large as the page is wide, one word per line.`},{key:`stop`,value:{name:`ReactNode`,required:!1},description:"What stands as the headline's full stop. Default: a round black dot. Give something of your own\n(an animated avatar, say) and it is drawn in a square box `stopSize` wide; make it fill that box."},{key:`stopSize`,value:{name:`number`,required:!1},description:`Width of the full stop, in ems of the headline. Default 0.19 for the dot.`},{key:`stopDrop`,value:{name:`number`,required:!1},description:`How far below the baseline the full stop's box hangs, as a share of its size. The box stands on
the baseline; a drawing that leaves room under its figure (an avatar with space to land in)
needs a little drop for the figure itself to stand on the line. Default 0.`},{key:`reveal`,value:{name:`union`,raw:`'rise' | 'cipher'`,elements:[{name:`literal`,value:`'rise'`},{name:`literal`,value:`'cipher'`}],required:!1},description:"How the headline arrives on load. `rise`: each word rises out of a mask. `cipher`: the letters\ncome in left to right as a flicker of other letters that settles into the word, one word after\nthe other. Either way the full stop comes last. Default `rise`."},{key:`replay`,value:{name:`number`,required:!1},description:`Change it to play the headline's entrance again (the home page does each time it is arrived at).`},{key:`photo`,value:{name:`signature`,type:`object`,raw:`{ src: string; alt: string; position?: string }`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`position`,value:{name:`string`,required:!1}}]},required:!1}},{key:`photos`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:"{ src: string; alt: string; /** `object-position`, to keep the people in the crop. */ position?: string }",signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`position`,value:{name:`string`,required:!1},description:"`object-position`, to keep the people in the crop."}]}}],raw:`FanPhoto[]`,required:!1},description:"More than one photo: they are laid out as a fan of prints (`PhotoFan`) in place of the single `photo`."},{key:`caption`,value:{name:`string`,required:!1}},{key:`line`,value:{name:`string`,required:!1},description:`One short line under the headline, what he does in a phrase ("Design systems, built as working code.").`},{key:`more`,value:{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]},required:!1},description:`A link at the end of the statement's text (to the About page, say).`},{key:`statement`,value:{name:`signature`,type:`object`,raw:`{
  /** A short line above the text: a greeting, say. */
  title?: string;
  /** A waving hand after the title. */
  wave?: boolean;
  text: string;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!1},description:`A short line above the text: a greeting, say.`},{key:`wave`,value:{name:`boolean`,required:!1},description:`A waving hand after the title.`},{key:`text`,value:{name:`string`,required:!0}}]},required:!1},description:`Beside the photo: a short line and a sentence or two.`},{key:`actions`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!1}},{key:`className`,value:{name:`string`,required:!1}}]}},description:``},work:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  title: string;
  text?: string;
  items: CoverRowItem[];
  hiddenId?: string | null;
  still?: boolean;
  /** A card to show grown the first time the row comes into view (see CoverRow). */
  grownOnArrival?: number;
  /** How many cards sit in one row on a wide screen. Default 4. */
  perRow?: number;
  /** Words for the small button beside the name on the grown card, e.g. "View Project" (see CoverRow). */
  action?: string;
  /**
   * Tabs above the cards that narrow them to one kind of work. Each names a tag carried by the
   * items (\`tags\`); a tab with no tag shows every project. Leave out for no tabs.
   */
  filters?: { label: string; tag?: string }[];
  more?: { label: string; links: { label: string; href: string }[] };
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!1}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  /** Shown beside the name on the wide card. */
  category?: string;
  href: string;
  image: { src: string; alt: string; position?: string };
  /** Kinds of work the project covers (for a filter above the row), e.g. \`websites\`, \`branding\`. */
  tags?: string[];
  /** A small tag that always shows in the card's top corner, e.g. "Personal project". */
  badge?: string;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`category`,value:{name:`string`,required:!1},description:`Shown beside the name on the wide card.`},{key:`href`,value:{name:`string`,required:!0}},{key:`image`,value:{name:`signature`,type:`object`,raw:`{ src: string; alt: string; position?: string }`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`position`,value:{name:`string`,required:!1}}]},required:!0}},{key:`tags`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1},description:"Kinds of work the project covers (for a filter above the row), e.g. `websites`, `branding`."},{key:`badge`,value:{name:`string`,required:!1},description:`A small tag that always shows in the card's top corner, e.g. "Personal project".`}]}}],raw:`CoverRowItem[]`,required:!0}},{key:`hiddenId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`still`,value:{name:`boolean`,required:!1}},{key:`grownOnArrival`,value:{name:`number`,required:!1},description:`A card to show grown the first time the row comes into view (see CoverRow).`},{key:`perRow`,value:{name:`number`,required:!1},description:`How many cards sit in one row on a wide screen. Default 4.`},{key:`action`,value:{name:`string`,required:!1},description:`Words for the small button beside the name on the grown card, e.g. "View Project" (see CoverRow).`},{key:`filters`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; tag?: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`tag`,value:{name:`string`,required:!1}}]}}],raw:`{ label: string; tag?: string }[]`,required:!1},description:"Tabs above the cards that narrow them to one kind of work. Each names a tag carried by the\nitems (`tags`); a tab with no tag shows every project. Leave out for no tabs."},{key:`more`,value:{name:`signature`,type:`object`,raw:`{ label: string; links: { label: string; href: string }[] }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!0}}]},required:!1}}]}},description:"Project cards in rows of four. `hiddenId` and `still` are for the Showcase when it lies over the page."},steps:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ title: string; intro?: string; items: (StepCard & { figure?: HairlineName })[] }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`intro`,value:{name:`string`,required:!1}},{key:`items`,value:{name:`Array`,elements:[{name:`unknown`}],raw:`(StepCard & { figure?: HairlineName })[]`,required:!0}}]}},description:`"How I work": cards that open dark as they scroll in, each with an isometric figure. Leave out to
hide the section (the landing page does, since Dec 3 2026; the cards live on in Storybook).`},logos:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{ title: string; logos: LogoEntry[] }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`logos`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  status: LogoStatus;
  /** How Justin is connected to it, per the master profile. */
  note: string;
  /** Keep in the library but leave out of the footer logo roll. */
  hideInRoll?: boolean;
  /** Optical size tweak in the roll (1 = default height). */
  scale?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'confirmed' | 'confirm'`,elements:[{name:`literal`,value:`'confirmed'`},{name:`literal`,value:`'confirm'`}],required:!0}},{key:`note`,value:{name:`string`,required:!0},description:`How Justin is connected to it, per the master profile.`},{key:`hideInRoll`,value:{name:`boolean`,required:!1},description:`Keep in the library but leave out of the footer logo roll.`},{key:`scale`,value:{name:`number`,required:!1},description:`Optical size tweak in the roll (1 = default height).`}]}}],raw:`LogoEntry[]`,required:!0}}]}},description:``},design:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  title: string;
  intro?: string;
  label?: string;
  statement?: string;
  items: (ServiceCard & { figure?: HairlineName })[];
  /** A picture for each card, in card order. Where one is given it takes the place of the card's \`figure\`. */
  art?: ComponentType<{ className?: string }>[];
  /** A heading for the dock of apps Justin works in, at the foot of the sheet. Leave out for no dock. */
  tools?: { title: string };
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`intro`,value:{name:`string`,required:!1}},{key:`label`,value:{name:`string`,required:!1}},{key:`statement`,value:{name:`string`,required:!1}},{key:`items`,value:{name:`Array`,elements:[{name:`unknown`}],raw:`(ServiceCard & { figure?: HairlineName })[]`,required:!0}},{key:`art`,value:{name:`Array`,elements:[{name:`ComponentType`,elements:[{name:`signature`,type:`object`,raw:`{ className?: string }`,signature:{properties:[{key:`className`,value:{name:`string`,required:!1}}]}}],raw:`ComponentType<{ className?: string }>`}],raw:`ComponentType<{ className?: string }>[]`,required:!1},description:"A picture for each card, in card order. Where one is given it takes the place of the card's `figure`."},{key:`tools`,value:{name:`signature`,type:`object`,raw:`{ title: string }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}}]},required:!1},description:`A heading for the dock of apps Justin works in, at the foot of the sheet. Leave out for no dock.`}]}},description:`"What I do": a dark sheet of cards two across, each with a heading, a sentence or two and a picture.`},why:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{ label: string; text: string; cards: WhyCard[] }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`text`,value:{name:`string`,required:!0}},{key:`cards`,value:{name:`Array`,elements:[{name:`intersection`,raw:`(
  | { kind: 'figure'; figure: string; label: string; icon?: Icon; drawn?: boolean }
  | { kind: 'statement'; text: string; icon?: Icon; drawn?: boolean }
) & {
  /** Where the card leads. With it the whole card is a link. */
  href?: string;
}`,elements:[{name:`unknown`},{name:`signature`,type:`object`,raw:`{
  /** Where the card leads. With it the whole card is a link. */
  href?: string;
}`,signature:{properties:[{key:`href`,value:{name:`string`,required:!1},description:`Where the card leads. With it the whole card is a link.`}]}}]}],raw:`WhyCard[]`,required:!0}}]}},description:``},quotes:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ title: string; quotes: Quote[]; placeholder?: boolean }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`quotes`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  quote: string;
  /** Who said it, and where they work. Shown only when given. */
  name?: string;
  role?: string;
  /** A logo from the site's registry, shown in place of the name. */
  logoId?: string;
}`,signature:{properties:[{key:`quote`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!1},description:`Who said it, and where they work. Shown only when given.`},{key:`role`,value:{name:`string`,required:!1}},{key:`logoId`,value:{name:`string`,required:!1},description:`A logo from the site's registry, shown in place of the name.`}]}}],raw:`Quote[]`,required:!0}},{key:`placeholder`,value:{name:`boolean`,required:!1}}]}},description:`Client quotes. Leave out to hide the section.`},faq:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ title: string; intro?: string; items: Faq[]; openOnArrival?: number }`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`intro`,value:{name:`string`,required:!1}},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ question: string; answer: string }`,signature:{properties:[{key:`question`,value:{name:`string`,required:!0}},{key:`answer`,value:{name:`string`,required:!0}}]}}],raw:`Faq[]`,required:!0}},{key:`openOnArrival`,value:{name:`number`,required:!1}}]}},description:``},booking:{required:!0,tsType:{name:`Omit`,elements:[{name:`signature`,type:`object`,raw:`{
  title: string;
  titleId?: string;
  text?: string;
  /** A Cal.com booking page, e.g. "girardjustin/30min". */
  calLink: string;
  /** Name for the embedded calendar, read by screen readers. */
  calTitle: string;
  /** A small figure of one's own above the email (an avatar, say), centred in a square box. Make it fill that box. */
  mark?: ReactNode;
  /** An address to write to, set large under the calendar (a \`mailto:\` link). */
  email?: string;
  /** Profiles elsewhere, as a row of large round buttons under the email. \`icon\` picks the mark; without one the label's first letter stands in. They open in a new tab. */
  socials?: { label: string; href: string; icon?: SocialName }[];
  className?: string;
}`,signature:{properties:[{key:`title`,value:{name:`string`,required:!0}},{key:`titleId`,value:{name:`string`,required:!1}},{key:`text`,value:{name:`string`,required:!1}},{key:`calLink`,value:{name:`string`,required:!0},description:`A Cal.com booking page, e.g. "girardjustin/30min".`},{key:`calTitle`,value:{name:`string`,required:!0},description:`Name for the embedded calendar, read by screen readers.`},{key:`mark`,value:{name:`ReactNode`,required:!1},description:`A small figure of one's own above the email (an avatar, say), centred in a square box. Make it fill that box.`},{key:`email`,value:{name:`string`,required:!1},description:"An address to write to, set large under the calendar (a `mailto:` link)."},{key:`socials`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string; icon?: SocialName }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}},{key:`icon`,value:{name:`union`,raw:`'linkedin' | 'instagram' | 'x' | 'github'`,elements:[{name:`literal`,value:`'linkedin'`},{name:`literal`,value:`'instagram'`},{name:`literal`,value:`'x'`},{name:`literal`,value:`'github'`}],required:!1}}]}}],raw:`{ label: string; href: string; icon?: SocialName }[]`,required:!1},description:"Profiles elsewhere, as a row of large round buttons under the email. `icon` picks the mark; without one the label's first letter stands in. They open in a new tab."},{key:`className`,value:{name:`string`,required:!1}}]}},{name:`union`,raw:`'titleId' | 'className'`,elements:[{name:`literal`,value:`'titleId'`},{name:`literal`,value:`'className'`}]}],raw:`Omit<BookingFooterProps, 'titleId' | 'className'>`},description:``},onSection:{required:!1,tsType:{name:`union`,raw:`((section: LandingSection | null) => void) | null`,elements:[{name:`unknown`},{name:`null`}]},description:"Called as the page scrolls, each time another section comes into view (`null`: the header, above\nthe first). For keeping an address in step with the page; see `LANDING_SECTIONS` for the names."},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),a(),v(),B(),N(),V=t(),r(),{expect:H,fn:U,waitFor:W,within:G}=__STORYBOOK_MODULE_TEST__,K=o.meta({title:`Landing Page/Page`,component:F,parameters:{layout:`fullscreen`},args:h}),q=K.story({play:async({canvas:e,canvasElement:t})=>{await H(e.getByRole(`heading`,{level:1,name:`Product Designer`})).toBeVisible();let n=t.querySelector(`[data-landing-nav]`);await H(getComputedStyle(n).position).toBe(`fixed`),await H(G(n).getByRole(`link`,{name:`Justin Girard`})).toHaveTextContent(/^GJ$/),await H(e.getAllByRole(`link`,{name:`Resume`})).toHaveLength(1);let r=G(e.getByRole(`list`,{name:`Selected work`})).getAllByRole(`link`);await H(r).toHaveLength(10),await H(r.map(e=>e.getAttribute(`href`))).not.toContain(`#/showcase/cheers-cash`),await H([...t.querySelectorAll(`[data-cover-badge]`)].map(e=>e.closest(`a`).getAttribute(`data-cover-id`))).toEqual([`roar`]),await H(e.queryByRole(`list`,{name:`Show projects`})).toBeNull(),await H(e.queryAllByRole(`link`,{name:/^See /})).toHaveLength(0),window.innerWidth>=1100&&(await W(()=>H(r[0].getBoundingClientRect().width).toBeGreaterThan(0)),await H(new Set(r.map(e=>Math.round(e.getBoundingClientRect().top))).size).toBe(3));let i=[...t.querySelectorAll(`section[aria-labelledby]`)].map(e=>e.getAttribute(`aria-labelledby`));await H(i).toEqual([`landing-title`,`about-work`,`about-why`,`about-design`,`about-tools`,`about-logos`,`about-faq`,`about-booking`]),await H(e.getAllByRole(`img`,{name:/TenFore Golf|EventPipe|Nimbus|Fusion Worldwide|Pawlicy Advisor|Barstool Sports|DraftKings|Netflix|Puma|Korn Ferry|WebMD|Scholastic/}).length).toBeGreaterThanOrEqual(12);let a=t.querySelector(`main`).textContent??``;await H(a).not.toMatch(/1,149|employee number|raised funding/),await H(e.queryByRole(`heading`,{name:`How I work`})).toBeNull(),await H(e.queryByRole(`heading`,{name:`What clients say`})).toBeNull(),await H(e.getByRole(`heading`,{level:3,name:`Feel the difference`})).toBeInTheDocument();let o=G(e.getByRole(`group`,{name:`Tools I use`}));await H(o.getByRole(`button`,{name:`Adobe Creative Cloud`})).toBeInTheDocument(),await H(o.getByRole(`button`,{name:`Slack`})).toBeInTheDocument(),await H(o.getByRole(`button`,{name:`Figma`})).toBeInTheDocument()}}),J=K.story({args:{onSection:U()},play:async({args:e,canvasElement:t})=>{for(let{slug:e}of A)e===`process`||e===`quotes`?await H(j(e,t)).toBeNull():await H(j(e,t)).not.toBeNull();await W(()=>H(j(`faq`,t).getBoundingClientRect().height).toBeGreaterThan(0)),await H(e.onSection).not.toHaveBeenCalled(),j(`faq`,t).scrollIntoView({block:`start`}),await W(()=>H(e.onSection).toHaveBeenLastCalledWith(`faq`),{timeout:4e3}),j(`work`,t).scrollIntoView({block:`start`}),await W(()=>H(e.onSection).toHaveBeenLastCalledWith(`work`),{timeout:4e3}),j(`tools`,t).scrollIntoView({block:`start`}),await W(()=>H(e.onSection).toHaveBeenLastCalledWith(`tools`),{timeout:4e3}),j(`what-i-do`,t).scrollIntoView({block:`start`}),await W(()=>H(e.onSection).toHaveBeenLastCalledWith(`what-i-do`),{timeout:4e3}),j(`work`,t).scrollIntoView({block:`start`}),await W(()=>H(e.onSection).toHaveBeenLastCalledWith(`work`),{timeout:4e3}),window.scrollTo(0,0),await W(()=>H(e.onSection).toHaveBeenLastCalledWith(null),{timeout:4e3})}}),Y=K.story({args:{work:{...h.work,filters:g}},play:async({canvas:e,userEvent:t})=>{let n=G(e.getByRole(`list`,{name:`Show projects`})),r=()=>G(e.getByRole(`list`,{name:`Selected work`})).getAllByRole(`link`);await H(n.getAllByRole(`button`).map(e=>e.textContent)).toEqual([`All projects`,`Websites`,`Applications`,`Branding`]),await H(n.getByRole(`button`,{name:`All projects`})).toHaveAttribute(`aria-pressed`,`true`),await H(r()).toHaveLength(10),await t.click(n.getByRole(`button`,{name:`Websites`})),await H(n.getByRole(`button`,{name:`Websites`})).toHaveAttribute(`aria-pressed`,`true`),await W(()=>H(r()).toHaveLength(5)),await H(r()[0]).toHaveAttribute(`href`,`#/showcase/nimbus-design-systems`),await t.click(n.getByRole(`button`,{name:`Applications`})),await W(()=>H(r()).toHaveLength(8)),await t.click(n.getByRole(`button`,{name:`Branding`})),await W(()=>H(r()).toHaveLength(4)),await H(new Set(r().map(e=>e.getAttribute(`href`)))).toEqual(new Set([`#/showcase/roar`,`#/showcase/meraki-spa`,`#/showcase/rollin-asia`,`#/showcase/fusion-worldwide`])),await t.click(n.getByRole(`button`,{name:`All projects`})),await W(()=>H(r()).toHaveLength(10))}}),X=K.story({args:{steps:m,quotes:_},play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`section[aria-labelledby]`)].map(e=>e.getAttribute(`aria-labelledby`));await H(t).toEqual([`landing-title`,`about-work`,`about-process`,`about-why`,`about-design`,`about-tools`,`about-logos`,`about-quotes`,`about-faq`,`about-booking`])}}),Z=K.story({decorators:[e=>(0,V.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border [transform:translateZ(0)]`,children:(0,V.jsx)(e,{})})]}),Q=[`Default`,`ReportsTheSectionInView`,`WorkTabsNarrowTheProjects`,`WithParkedSections`,`OnPhone`],q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Product Designer' })).toBeVisible();
    // The bar fixed to the top of the window: initials that open into the name, and the page's links, once.
    const bar = canvasElement.querySelector<HTMLElement>('[data-landing-nav]')!;
    await expect(getComputedStyle(bar).position).toBe('fixed');
    await expect(within(bar).getByRole('link', { name: 'Justin Girard' })).toHaveTextContent(/^GJ$/);
    await expect(canvas.getAllByRole('link', { name: 'Resume' })).toHaveLength(1);
    // Ten projects, four across (4, 4, 2): EventPipe joined and Cheers Cash came off on Dec 8 2026. No tabs above them for now (off since Dec 8 2026).
    const work = within(canvas.getByRole('list', { name: 'Selected work' })).getAllByRole('link');
    await expect(work).toHaveLength(10);
    await expect(work.map((card) => card.getAttribute('href'))).not.toContain('#/showcase/cheers-cash');
    // Only the personal project carries a tag: ROAR.
    await expect([...canvasElement.querySelectorAll('[data-cover-badge]')].map((tag) => tag.closest('a')!.getAttribute('data-cover-id'))).toEqual(['roar']);
    await expect(canvas.queryByRole('list', { name: 'Show projects' })).toBeNull();
    // The "What I do" cards carry no links since Dec 13 2026 (Justin: "remove the links from these cards").
    await expect(canvas.queryAllByRole('link', { name: /^See / })).toHaveLength(0);
    if (window.innerWidth >= 1100) {
      await waitFor(() => expect(work[0].getBoundingClientRect().width).toBeGreaterThan(0));
      await expect(new Set(work.map((card) => Math.round(card.getBoundingClientRect().top))).size).toBe(3);
    }
    // Sections in order: the work straight under the hero, then light and dark alternating (Dec 14 2026).
    const ids = [...canvasElement.querySelectorAll('section[aria-labelledby]')].map((section) => section.getAttribute('aria-labelledby'));
    await expect(ids).toEqual([
      'landing-title',
      'about-work',
      'about-why',
      'about-design',
      'about-tools',
      'about-logos',
      'about-faq',
      'about-booking',
    ]);
    await expect(canvas.getAllByRole('img', { name: /TenFore Golf|EventPipe|Nimbus|Fusion Worldwide|Pawlicy Advisor|Barstool Sports|DraftKings|Netflix|Puma|Korn Ferry|WebMD|Scholastic/ }).length).toBeGreaterThanOrEqual(12);
    // No numbers in the page copy ("over a decade in design and technology" since Dec 4 2026).
    const text = canvasElement.querySelector('main')!.textContent ?? '';
    await expect(text).not.toMatch(/1,149|employee number|raised funding/);
    // "How I work" and the client quotes are off the page for now.
    await expect(canvas.queryByRole('heading', { name: 'How I work' })).toBeNull();
    await expect(canvas.queryByRole('heading', { name: 'What clients say' })).toBeNull();
    await expect(canvas.getByRole('heading', { level: 3, name: 'Feel the difference' })).toBeInTheDocument();
    // At the foot of "What I do": the dock of the tools he works in, each named for a pointer or a screen reader.
    const tools = within(canvas.getByRole('group', { name: 'Tools I use' }));
    await expect(tools.getByRole('button', { name: 'Adobe Creative Cloud' })).toBeInTheDocument();
    await expect(tools.getByRole('button', { name: 'Slack' })).toBeInTheDocument();
    await expect(tools.getByRole('button', { name: 'Figma' })).toBeInTheDocument();
  },
})`,...q.input.parameters?.docs?.source},description:{story:`The whole page.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { onSection: fn() },
  play: async ({ args, canvasElement }) => {
    // Every section named is on the page, except the two the page leaves out for now.
    for (const { slug } of LANDING_SECTIONS) {
      if (slug === 'process' || slug === 'quotes') await expect(landingSectionElement(slug, canvasElement)).toBeNull();
      else await expect(landingSectionElement(slug, canvasElement)).not.toBeNull();
    }
    await waitFor(() => expect(landingSectionElement('faq', canvasElement)!.getBoundingClientRect().height).toBeGreaterThan(0));
    await expect(args.onSection).not.toHaveBeenCalled();
    landingSectionElement('faq', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('faq'), { timeout: 4000 });
    landingSectionElement('work', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('work'), { timeout: 4000 });
    // The dock of tools has an address of its own, inside "What I do".
    landingSectionElement('tools', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('tools'), { timeout: 4000 });
    landingSectionElement('what-i-do', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('what-i-do'), { timeout: 4000 });
    // The work comes first, straight after the header (since Dec 14 2026).
    landingSectionElement('work', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('work'), { timeout: 4000 });
    window.scrollTo(0, 0);
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith(null), { timeout: 4000 });
  },
})`,...J.input.parameters?.docs?.source},description:{story:"Each section has a name for an address (work, process, clients, what-i-do, why, quotes, faq,\ncontact). As the page scrolls, `onSection` reports the section in view, and `null` back in the\nheader: the prototype puts that in the address bar (`#/faq`), and scrolls to a section it is given.",...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { work: { ...LANDING.work, filters: WORK_TABS } },
  play: async ({ canvas, userEvent }) => {
    const tabs = within(canvas.getByRole('list', { name: 'Show projects' }));
    const cards = () => within(canvas.getByRole('list', { name: 'Selected work' })).getAllByRole('link');
    await expect(tabs.getAllByRole('button').map((tab) => tab.textContent)).toEqual(['All projects', 'Websites', 'Applications', 'Branding']);
    await expect(tabs.getByRole('button', { name: 'All projects' })).toHaveAttribute('aria-pressed', 'true');
    await expect(cards()).toHaveLength(10);
    await userEvent.click(tabs.getByRole('button', { name: 'Websites' }));
    await expect(tabs.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(cards()).toHaveLength(5));
    await expect(cards()[0]).toHaveAttribute('href', '#/showcase/nimbus-design-systems');
    await userEvent.click(tabs.getByRole('button', { name: 'Applications' }));
    await waitFor(() => expect(cards()).toHaveLength(8));
    await userEvent.click(tabs.getByRole('button', { name: 'Branding' }));
    await waitFor(() => expect(cards()).toHaveLength(4));
    // Branding since Dec 8 2026: ROAR, Meraki, Rollin' Asia and Fusion Worldwide (not TowerIQ or Cheers Cash).
    await expect(new Set(cards().map((card) => card.getAttribute('href')))).toEqual(
      new Set(['#/showcase/roar', '#/showcase/meraki-spa', '#/showcase/rollin-asia', '#/showcase/fusion-worldwide']),
    );
    await userEvent.click(tabs.getByRole('button', { name: 'All projects' }));
    await waitFor(() => expect(cards()).toHaveLength(10));
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`Tabs above the project cards narrow them to one kind of work (websites, applications, branding);
"All projects" brings them all back. The kinds come from what each project covered. (Hidden from
Dec 3 2026, back on the page Dec 7 with the four new projects, off again since Dec 8: shown here only.)`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { steps: LANDING_STEPS, quotes: LANDING_QUOTES },
  play: async ({ canvasElement }) => {
    const ids = [...canvasElement.querySelectorAll('section[aria-labelledby]')].map((section) => section.getAttribute('aria-labelledby'));
    await expect(ids).toEqual(['landing-title', 'about-work', 'about-process', 'about-why', 'about-design', 'about-tools', 'about-logos', 'about-quotes', 'about-faq', 'about-booking']);
  },
})`,...X.input.parameters?.docs?.source},description:{story:`The two parked sections put back: "How I work" after the work, the client quotes after the logos.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      // The transform keeps the page's fixed bar inside this frame (it then scrolls away with the page, here only).
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border [transform:translateZ(0)]">
        <Story />
      </div>
    ),
  ],
})`,...Z.input.parameters?.docs?.source},description:{story:`Phone width (390px).`,...Z.input.parameters?.docs?.description}}}})))()}$();export{q as Default,Z as OnPhone,J as ReportsTheSectionInView,X as WithParkedSections,Y as WorkTabsNarrowTheProjects,Q as __namedExportsOrder};