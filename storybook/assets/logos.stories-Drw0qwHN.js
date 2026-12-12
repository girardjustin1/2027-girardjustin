import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-BkyBu1WO.js";import{n as s,t as c}from"./dist-B1ljAZPu.js";import{n as l,r as u,t as d}from"./logos-BZDtK91Q.js";import{n as f,t as p}from"./logo-mark-4Z_-ESm9.js";function m(){let[e,t]=(0,_.useState)(()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);return(0,_.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=()=>t(e.matches);return e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function h({logos:e,delay:t,interval:n,paused:r,logoHeight:i}){let[a,o]=(0,_.useState)(0);(0,_.useEffect)(()=>{if(r||e.length<2)return;let i,a=setTimeout(()=>{o(t=>(t+1)%e.length),i=setInterval(()=>o(t=>(t+1)%e.length),n)},n+t);return()=>{clearTimeout(a),i&&clearInterval(i)}},[r,e.length,n,t]);let s=(a-1+e.length)%e.length;return(0,v.jsx)(`div`,{className:`relative w-full`,style:{height:i},children:e.map((t,n)=>{let r=n===a?`in`:n===s&&e.length>1?`out`:`next`;return(0,v.jsx)(`div`,{"aria-hidden":r!==`in`,className:c(`absolute inset-0 flex items-center justify-center transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`,r===`in`&&`translate-x-0 opacity-100 blur-0`,r===`out`&&`translate-x-[35%] opacity-0 blur-[6px]`,r===`next`&&`-translate-x-[35%] opacity-0 blur-[6px]`),children:(0,v.jsx)(p,{id:t.id,name:t.name,style:{height:i*(t.scale??1)}})},t.id)})})}function g({logos:e,slots:t=4,interval:n=2600,stagger:r=450,logoHeight:i=36,caption:a,glowColor:o=`#5eead4`,className:s}){let l=m(),[u,d]=(0,_.useState)(!1),f=Math.max(1,Math.min(t,e.length)),p=Array.from({length:f},(t,n)=>e.filter((e,t)=>t%f===n));return(0,v.jsxs)(`section`,{className:c(`relative flex flex-col items-center gap-10 pb-16`,s),onMouseEnter:()=>d(!0),onMouseLeave:()=>d(!1),children:[a&&(0,v.jsx)(`p`,{className:`text-center text-base text-current/60`,children:a}),(0,v.jsx)(`div`,{className:`grid w-full items-center gap-x-10 gap-y-8 text-current/45`,style:{gridTemplateColumns:`repeat(${f}, minmax(0, 1fr))`},children:p.map((e,t)=>(0,v.jsx)(h,{logos:e,delay:t*r,interval:n,paused:l||u,logoHeight:i},t))}),o&&(0,v.jsxs)(`div`,{"aria-hidden":!0,className:`pointer-events-none absolute inset-x-0 bottom-0 h-16`,children:[(0,v.jsx)(`div`,{className:`absolute inset-x-[10%] bottom-0 h-10 opacity-40 blur-2xl`,style:{background:`radial-gradient(50% 100% at 50% 100%, ${o}, transparent)`}}),(0,v.jsx)(`div`,{className:`absolute inset-x-0 bottom-0 h-px`,style:{background:`linear-gradient(90deg, transparent, ${o} 50%, transparent)`}})]})]})}var _,v;function y(){return(y=e((()=>{_=i(),s(),f(),v=t(),g.__docgenInfo={description:`Footer-style logo row: N slots that each roll through their own logos with a slide + fade + blur,
staggered so they never change together. Pauses on hover; static with reduced motion.`,methods:[],displayName:`LogoRoll`,props:{logos:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  id: string;
  name: string;
  status: LogoStatus;
  /** How Justin is connected to it, per the master profile. */
  note: string;
  /** Keep in the library but leave out of the footer logo roll. */
  hideInRoll?: boolean;
  /** Optical size tweak in the roll (1 = default height). */
  scale?: number;
}`,signature:{properties:[{key:`id`,value:{name:`string`,required:!0}},{key:`name`,value:{name:`string`,required:!0}},{key:`status`,value:{name:`union`,raw:`'confirmed' | 'confirm'`,elements:[{name:`literal`,value:`'confirmed'`},{name:`literal`,value:`'confirm'`}],required:!0}},{key:`note`,value:{name:`string`,required:!0},description:`How Justin is connected to it, per the master profile.`},{key:`hideInRoll`,value:{name:`boolean`,required:!1},description:`Keep in the library but leave out of the footer logo roll.`},{key:`scale`,value:{name:`number`,required:!1},description:`Optical size tweak in the roll (1 = default height).`}]}}],raw:`LogoEntry[]`},description:``},slots:{required:!1,tsType:{name:`number`},description:`Number of slots shown side by side; logos are dealt round-robin into them.`,defaultValue:{value:`4`,computed:!1}},interval:{required:!1,tsType:{name:`number`},description:`Time each logo stays before rolling to the next, in ms.`,defaultValue:{value:`2600`,computed:!1}},stagger:{required:!1,tsType:{name:`number`},description:`Delay between neighbouring slots rolling, in ms.`,defaultValue:{value:`450`,computed:!1}},logoHeight:{required:!1,tsType:{name:`number`},description:`Logo box height in px.`,defaultValue:{value:`36`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``},glowColor:{required:!1,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:`Glowing line under the logos. Set to null to hide.`,defaultValue:{value:`'#5eead4'`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}var b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),a(),u(),f(),y(),b=t(),r(),{expect:x}=__STORYBOOK_MODULE_TEST__,S=o.meta({title:`Shared Parts/Logo Roll`,component:g,parameters:{layout:`fullscreen`},args:{logos:l,slots:4,interval:2600,stagger:450,logoHeight:36,caption:`Companies and projects I have designed for:`,glowColor:`#5eead4`},argTypes:{slots:{control:{type:`range`,min:2,max:6,step:1}},interval:{control:{type:`range`,min:1200,max:6e3,step:100}},stagger:{control:{type:`range`,min:0,max:1500,step:50}},logoHeight:{control:{type:`range`,min:20,max:64,step:2}},glowColor:{control:`color`}}}),C=S.story({play:async({canvas:e,args:t})=>{await x(e.getByText(t.caption)).toBeVisible(),await x(e.getByRole(`img`,{name:t.logos[0].name})).toBeVisible()},decorators:[e=>(0,b.jsx)(`div`,{className:`relative overflow-hidden bg-black px-10 pt-24 text-white`,style:{backgroundImage:`radial-gradient(40% 60% at 0% 0%, rgba(30,58,138,0.45), transparent), radial-gradient(40% 60% at 100% 0%, rgba(30,58,138,0.35), transparent)`},children:(0,b.jsx)(`div`,{className:`mx-auto max-w-5xl`,children:(0,b.jsx)(e,{})})})]}),w=S.story({args:{glowColor:`#2563eb`},decorators:[e=>(0,b.jsx)(`div`,{className:`bg-background px-10 pt-20 text-foreground`,children:(0,b.jsx)(`div`,{className:`mx-auto max-w-5xl`,children:(0,b.jsx)(e,{})})})]}),T=S.story({args:{logos:d.filter(e=>!e.hideInRoll),slots:5},decorators:C.input.decorators}),E=S.story({render:()=>(0,b.jsx)(`div`,{className:`grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-3 lg:grid-cols-5`,children:d.map(e=>(0,b.jsxs)(`figure`,{className:`flex flex-col gap-4 bg-background p-6`,children:[(0,b.jsx)(p,{id:e.id,name:e.name,className:`h-10 text-foreground`}),(0,b.jsxs)(`figcaption`,{className:`flex flex-col gap-1`,children:[(0,b.jsx)(`span`,{className:`text-sm font-medium text-foreground`,children:e.name}),(0,b.jsx)(`span`,{className:e.status===`confirmed`?`font-mono text-[11px] text-emerald-600`:`font-mono text-[11px] text-amber-600`,children:e.status===`confirmed`?`Confirmed`:`Needs confirmation`}),(0,b.jsx)(`span`,{className:`font-mono text-[11px] text-muted-foreground`,children:e.note})]})]},e.id))})}),D=[`DarkFooter`,`Light`,`AllLogosIncludingUnconfirmed`,`LogoSheet`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, args }) => {
    await expect(canvas.getByText(args.caption!)).toBeVisible();
    // First logo of the first slot is showing; hidden logos are aria-hidden.
    await expect(canvas.getByRole('img', { name: args.logos[0].name })).toBeVisible();
  },
  decorators: [
    (Story) => (
      <div
        className="relative overflow-hidden bg-black px-10 pt-24 text-white"
        style={{
          backgroundImage:
            'radial-gradient(40% 60% at 0% 0%, rgba(30,58,138,0.45), transparent), radial-gradient(40% 60% at 100% 0%, rgba(30,58,138,0.35), transparent)',
        }}
      >
        <div className="mx-auto max-w-5xl">
          <Story />
        </div>
      </div>
    ),
  ],
})`,...C.input.parameters?.docs?.source},description:{story:`Dark footer like hiartem.com: corner glows, rolling logos, glowing line at the bottom.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { glowColor: '#2563eb' },
  decorators: [
    (Story) => (
      <div className="bg-background px-10 pt-20 text-foreground">
        <div className="mx-auto max-w-5xl">
          <Story />
        </div>
      </div>
    ),
  ],
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { logos: LOGOS.filter((l) => !l.hideInRoll), slots: 5 },
  decorators: DarkFooter.input.decorators,
})`,...T.input.parameters?.docs?.source},description:{story:`Every logo collected, including ones that still need Justin's OK.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-3 lg:grid-cols-5">
      {LOGOS.map((logo) => (
        <figure key={logo.id} className="flex flex-col gap-4 bg-background p-6">
          <LogoMark id={logo.id} name={logo.name} className="h-10 text-foreground" />
          <figcaption className="flex flex-col gap-1">
            <span className="text-sm font-medium text-foreground">{logo.name}</span>
            <span
              className={
                logo.status === 'confirmed'
                  ? 'font-mono text-[11px] text-emerald-600'
                  : 'font-mono text-[11px] text-amber-600'
              }
            >
              {logo.status === 'confirmed' ? 'Confirmed' : 'Needs confirmation'}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">{logo.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  ),
})`,...E.input.parameters?.docs?.source},description:{story:`Review sheet: every logo with its status and source note.`,...E.input.parameters?.docs?.description}}}})))()}O();export{T as AllLogosIncludingUnconfirmed,C as DarkFooter,w as Light,E as LogoSheet,D as __namedExportsOrder};