import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-DVOkPUwT.js";import{n as s,t as c}from"./dist-B1ljAZPu.js";import{r as l,t as u}from"./home-page-CtSi5wYO.js";import{i as d,n as f,r as p}from"./home-props-Bmob-h2b.js";import{C as m,c as h,s as g}from"./backgrounds-Z1dHt3Dw.js";function _({background:e,headline:t,live:n,onActivate:r}){let{Component:i}=e,a=(0,y.useRef)(void 0);return(0,y.useEffect)(()=>()=>window.clearTimeout(a.current),[]),(0,b.jsxs)(`article`,{"aria-label":e.name,className:`overflow-hidden rounded-lg border border-border bg-background`,onMouseEnter:()=>{n||(a.current=window.setTimeout(r,180))},onMouseLeave:()=>window.clearTimeout(a.current),children:[(0,b.jsxs)(`div`,{className:`relative h-[360px] overflow-hidden`,children:[n?(0,b.jsx)(`div`,{"aria-hidden":!0,className:`absolute inset-0`,children:(0,b.jsx)(i,{})}):(0,b.jsx)(`button`,{type:`button`,onClick:r,"aria-label":`Preview ${e.name}`,className:`group absolute inset-0 flex items-start justify-end bg-[radial-gradient(circle,var(--color-border)_1px,transparent_1px)] [background-size:16px_16px] p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand`,children:(0,b.jsx)(`span`,{className:`rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase group-hover:text-foreground`,children:`Hover or click to preview`})}),(0,b.jsx)(`div`,{className:`pointer-events-none relative flex h-full flex-col justify-end px-7 pb-8`,children:(0,b.jsx)(`p`,{className:`max-w-[16ch] font-heading text-3xl leading-[1.14] tracking-tight text-foreground/90`,children:t})}),n&&(0,b.jsxs)(`span`,{className:`pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase`,children:[(0,b.jsx)(`span`,{"aria-hidden":!0,className:`size-1.5 rounded-full bg-brand`}),`Live`]})]}),(0,b.jsxs)(`footer`,{className:`flex flex-col gap-1 border-t border-border px-4 py-3`,children:[(0,b.jsxs)(`div`,{className:`flex items-baseline justify-between gap-3`,children:[(0,b.jsx)(`h3`,{className:`text-sm font-medium text-foreground`,children:e.name}),(0,b.jsx)(`a`,{href:x(e.id),target:`_top`,className:`shrink-0 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline`,children:`See on the home page`})]}),(0,b.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:e.blurb}),(0,b.jsxs)(`p`,{className:`font-mono text-[11px] text-muted-foreground/80`,children:[e.kind,` · `,e.weight]})]})]})}function v({headline:e,maxLive:t=2,backgrounds:n=g,className:r}){let i=Math.max(1,Math.min(3,Math.round(t))),[a,o]=(0,y.useState)(()=>n.slice(0,i).map(e=>e.id)),s=a.slice(-i),l=e=>o(t=>t.slice(-i).includes(e)?t:[...t,e].slice(-i));return(0,b.jsxs)(`div`,{className:c(`mx-auto w-full max-w-[1400px] px-6 py-8`,r),children:[(0,b.jsxs)(`header`,{className:`mb-6 max-w-2xl`,children:[(0,b.jsx)(`p`,{className:`font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase`,children:`Lab · Home backgrounds`}),(0,b.jsxs)(`p`,{className:`mt-2 text-sm text-muted-foreground`,children:[`Ten React Bits backgrounds tuned for the white home page. `,i,` run at a time (browsers limit WebGL canvases): hover or click a panel to start it.`]})]}),(0,b.jsx)(`div`,{className:`grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3`,children:n.map(t=>(0,b.jsx)(_,{background:t,headline:e,live:s.includes(t.id),onActivate:()=>l(t.id)},t.id))})]})}var y,b,x;function S(){return(S=e((()=>{y=i(),s(),m(),b=t(),x=e=>`/?path=/story/scrolling-site-first-build-home-backgrounds--${e}`,v.__docgenInfo={description:"Grid of live background previews. Only `maxLive` panels hold a WebGL canvas at a time: hovering\nor clicking another panel mounts it and unmounts the one that has been live the longest.",methods:[],displayName:`BackgroundGallery`,props:{headline:{required:!0,tsType:{name:`string`},description:`Text set over every preview, to judge readability.`},maxLive:{required:!1,tsType:{name:`number`},description:`How many WebGL previews may run at once. Browsers cap WebGL contexts, so keep this at 2–3.`,defaultValue:{value:`2`,computed:!1}},backgrounds:{required:!1,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: LabBackgroundId;
  name: string;
  /** Renderer. All ten are WebGL: keep one per viewport. */
  kind: string;
  /**
   * Approximate added weight, gzipped, per React Bits: ~155 KB is three.js alone, ~200 KB adds
   * react-three-fiber. The libraries are shared, so the cost is paid once however many are used.
   */
  weight: string;
  /** Who handles prefers-reduced-motion. */
  reducedMotion: 'built in' | 'paused by the Lab';
  /** One line on what it looks like. */
  blurb: string;
  /** The tuned background, filling its container. */
  Component: ComponentType;
  /** Ready-made element, e.g. for \`<HomePage backdropSlot={...} />\`. */
  element: ReactNode;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`| 'contour-tide'
| 'dotted-waves'
| 'pixel-rain'
| 'rising-particles'
| 'thinking-dots'
| 'blinking-dots'
| 'circuit-flash'
| 'dappled-light'
| 'light-droplets'
| 'aurora-beam'`,elements:[{name:`literal`,value:`'contour-tide'`},{name:`literal`,value:`'dotted-waves'`},{name:`literal`,value:`'pixel-rain'`},{name:`literal`,value:`'rising-particles'`},{name:`literal`,value:`'thinking-dots'`},{name:`literal`,value:`'blinking-dots'`},{name:`literal`,value:`'circuit-flash'`},{name:`literal`,value:`'dappled-light'`},{name:`literal`,value:`'light-droplets'`},{name:`literal`,value:`'aurora-beam'`}],required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`kind`,value:{name:`string`,required:!0},description:`Renderer. All ten are WebGL: keep one per viewport.`},{key:`weight`,value:{name:`string`,required:!0},description:`Approximate added weight, gzipped, per React Bits: ~155 KB is three.js alone, ~200 KB adds
react-three-fiber. The libraries are shared, so the cost is paid once however many are used.`},{key:`reducedMotion`,value:{name:`union`,raw:`'built in' | 'paused by the Lab'`,elements:[{name:`literal`,value:`'built in'`},{name:`literal`,value:`'paused by the Lab'`}],required:!0},description:`Who handles prefers-reduced-motion.`},{key:`blurb`,value:{name:`string`,required:!0},description:`One line on what it looks like.`},{key:`Component`,value:{name:`ComponentType`,required:!0},description:`The tuned background, filling its container.`},{key:`element`,value:{name:`ReactNode`,required:!0},description:"Ready-made element, e.g. for `<HomePage backdropSlot={...} />`."}]}}],raw:`LabBackground[]`},description:``,defaultValue:{value:`[
  {
    id: 'contour-tide',
    name: 'Contour Tide',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'built in',
    blurb: 'A particle ocean with a horizon. The current pick.',
    Component: LabContourTide,
    element: <LabContourTide />,
  },
  {
    id: 'dotted-waves',
    name: 'Dotted Waves',
    kind: 'WebGL',
    weight: THREE_ONLY,
    reducedMotion: 'built in',
    blurb: 'A tilted grid of dots rolling in slow swells.',
    Component: LabDottedWaves,
    element: <LabDottedWaves />,
  },
  {
    id: 'pixel-rain',
    name: 'Pixel Rain',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'built in',
    blurb: 'Thin pixel streaks falling in columns, with a green tip.',
    Component: LabPixelRain,
    element: <LabPixelRain />,
  },
  {
    id: 'rising-particles',
    name: 'Rising Particles',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'paused by the Lab',
    blurb: 'Soft grey motes drifting upward.',
    Component: LabRisingParticles,
    element: <LabRisingParticles />,
  },
  {
    id: 'thinking-dots',
    name: 'Thinking Dots',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'paused by the Lab',
    blurb: 'A dot grid that swells under a drifting cloud, green at its centre.',
    Component: LabThinkingDots,
    element: <LabThinkingDots />,
  },
  {
    id: 'blinking-dots',
    name: 'Blinking Dots',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'built in',
    blurb: 'Scattered dots that twinkle and drift.',
    Component: LabBlinkingDots,
    element: <LabBlinkingDots />,
  },
  {
    id: 'circuit-flash',
    name: 'Circuit Flash',
    kind: 'WebGL + 2D canvas overlay',
    weight: THREE_ONLY,
    reducedMotion: 'built in',
    blurb: 'A dot-matrix field with tracking boxes and signals.',
    Component: LabCircuitFlash,
    element: <LabCircuitFlash />,
  },
  {
    id: 'dappled-light',
    name: 'Dappled Light',
    kind: 'WebGL',
    weight: THREE_ONLY,
    reducedMotion: 'built in',
    blurb: 'Leaf shadows swaying on a sunlit wall.',
    Component: LabDappledLight,
    element: <LabDappledLight />,
  },
  {
    id: 'light-droplets',
    name: 'Light Droplets',
    kind: 'WebGL',
    weight: THREE_ONLY,
    reducedMotion: 'paused by the Lab',
    blurb: 'Falling streaks in columns (inverted to ink on white).',
    Component: LabLightDroplets,
    element: <LabLightDroplets />,
  },
  {
    id: 'aurora-beam',
    name: 'Aurora Beam',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'paused by the Lab',
    blurb: 'A pale band of aurora light across the hero.',
    Component: LabAuroraBeam,
    element: <LabAuroraBeam />,
  },
]`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{n(),a(),l(),d(),S(),m(),C=t(),r(),{expect:w}=__STORYBOOK_MODULE_TEST__,T=o.meta({title:`Scrolling Site (first build)/Home/Backgrounds`,component:u,parameters:{layout:`fullscreen`},args:{...f}}),E=e=>({render:t=>(0,C.jsx)(u,{...t,backdropSlot:h[e].element}),play:async({canvas:e})=>{await w(e.getByRole(`heading`,{level:1})).toBeVisible()}}),D=T.story({parameters:{controls:{disable:!0}},render:()=>(0,C.jsx)(v,{headline:p,maxLive:2}),play:async({canvas:e})=>{await w(e.getAllByText(`Live`)).toHaveLength(2),await w(e.getAllByRole(`button`,{name:/^Preview /})).toHaveLength(8)}}),O=T.story({tags:[`!dev`,`!autodocs`],parameters:{controls:{disable:!0}},render:()=>(0,C.jsx)(v,{headline:p,maxLive:2}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Preview Dappled Light`})),await w(e.getAllByText(`Live`)).toHaveLength(2),await w(e.queryByRole(`button`,{name:`Preview Dappled Light`})).not.toBeInTheDocument(),await w(e.getByRole(`button`,{name:`Preview Contour Tide`})).toBeVisible()}}),k=T.story(E(`contour-tide`)),A=T.story(E(`dotted-waves`)),j=T.story(E(`pixel-rain`)),M=T.story(E(`rising-particles`)),N=T.story(E(`thinking-dots`)),P=T.story(E(`blinking-dots`)),F=T.story(E(`circuit-flash`)),I=T.story(E(`dappled-light`)),L=T.story(E(`light-droplets`)),R=T.story(E(`aurora-beam`)),z=T.story({}),B=[`Gallery`,`GallerySwapsPreviews`,`ContourTide`,`DottedWaves`,`PixelRain`,`RisingParticles`,`ThinkingDots`,`BlinkingDots`,`CircuitFlash`,`DappledLight`,`LightDroplets`,`AuroraBeam`,`NoBackground`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => <BackgroundGallery headline={HOME_STATEMENT} maxLive={2} />,
  play: async ({ canvas }) => {
    // Only two WebGL previews are mounted; the other eight wait behind a button.
    await expect(canvas.getAllByText('Live')).toHaveLength(2);
    await expect(canvas.getAllByRole('button', { name: /^Preview / })).toHaveLength(8);
  },
})`,...D.input.parameters?.docs?.source},description:{story:`All ten backgrounds as live previews. Hover or click a panel to start it; two run at once.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => <BackgroundGallery headline={HOME_STATEMENT} maxLive={2} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Preview Dappled Light' }));
    await expect(canvas.getAllByText('Live')).toHaveLength(2);
    await expect(canvas.queryByRole('button', { name: 'Preview Dappled Light' })).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Preview Contour Tide' })).toBeVisible();
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Test only (hidden from the sidebar): starting a third preview swaps out the oldest one.`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story(composed('contour-tide'))`,...k.input.parameters?.docs?.source},description:{story:`The current pick, for comparison (fixed waves; Home / Layouts → With Contour Tide randomises them).`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story(composed('dotted-waves'))`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story(composed('pixel-rain'))`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story(composed('rising-particles'))`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story(composed('thinking-dots'))`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story(composed('blinking-dots'))`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story(composed('circuit-flash'))`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story(composed('dappled-light'))`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story(composed('light-droplets'))`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story(composed('aurora-beam'))`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({})`,...z.input.parameters?.docs?.source},description:{story:`No background, as the baseline.`,...z.input.parameters?.docs?.description}}}})))()}V();export{R as AuroraBeam,P as BlinkingDots,F as CircuitFlash,k as ContourTide,I as DappledLight,A as DottedWaves,D as Gallery,O as GallerySwapsPreviews,L as LightDroplets,z as NoBackground,j as PixelRain,M as RisingParticles,N as ThinkingDots,B as __namedExportsOrder};