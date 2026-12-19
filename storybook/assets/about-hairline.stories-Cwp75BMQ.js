import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-0CB2prsV.js";import{n as s,t as c}from"./rotate-ccw-CDRlDK_5.js";import{n as l,t as u}from"./button-D1r92670.js";import{a as d,i as f,o as p,r as m,s as h,t as g}from"./about-summary-XSF7QRF_.js";import{n as _,t as v}from"./hairline-figure-CqSeEsM-.js";import{n as y,t as b}from"./about-summary-By85Tk2Z.js";function x({children:e}){let[t,n]=(0,S.useState)(0);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(S.Fragment,{children:e},t),(0,C.jsxs)(u,{variant:`outline`,size:`sm`,className:`fixed right-4 bottom-4 z-50 bg-background shadow-sm`,onClick:()=>n(e=>e+1),children:[(0,C.jsx)(c,{"data-icon":`inline-start`}),`Replay load`]})]})}var S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),S=i(),s(),a(),l(),h(),y(),_(),C=t(),r(),{expect:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E=o.meta({title:`Showcase (new base)/Drafts/About Page (Hairline figures)`,component:b,parameters:{layout:`fullscreen`},args:p({hero:`paper`,design:`paper`,process:`hairline`})}),D=E.story({play:async({canvasElement:e})=>{await T(()=>w(e.querySelectorAll(`[data-hairline] svg`)).toHaveLength(5)),await w(e.querySelectorAll(`.line-art`)).toHaveLength(0)}}),O=E.story({args:p({hero:`hairline`,design:`hairline`,process:`hairline`}),play:async({canvasElement:e})=>{await T(()=>w(e.querySelectorAll(`[data-hairline] svg`)).toHaveLength(10))}}),k=E.story({args:{...p({hero:`paper`,design:`paper`,process:`hairline`}),processLayout:`scroll`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await T(()=>w(t.querySelectorAll(`[data-hairline] svg`)).toHaveLength(5)),await w(e.getByRole(`button`,{name:`Understand`})).toHaveAttribute(`aria-current`,`step`);let r=e.getByRole(`button`,{name:`Build the system`});await n.click(r),await T(()=>w(r).toHaveAttribute(`aria-current`,`step`),{timeout:5e3}),await w(e.getByRole(`button`,{name:`Understand`})).not.toHaveAttribute(`aria-current`)}}),A=E.story({args:p({hero:`hairline`,design:`hairline`,process:`hairline`}),decorators:[e=>(0,C.jsx)(x,{children:(0,C.jsx)(e,{})})],play:async({canvas:e,canvasElement:t,userEvent:n})=>{await T(()=>w(t.querySelectorAll(`[data-hairline] svg`)).toHaveLength(10));let r=t.querySelector(`[data-hairline] svg`);await n.click(e.getByRole(`button`,{name:`Replay load`})),await T(()=>w(t.querySelector(`[data-hairline] svg`)).not.toBe(r)),await w(t.querySelectorAll(`[data-hairline] svg`)).toHaveLength(10)}}),j=E.story({args:p({hero:`hairline-green`,design:`hairline-green`,process:`hairline-green`})}),M=E.story({args:p({hero:`hairline`,design:`hairline`,process:`hairline`}),globals:{theme:`dark`}}),N={"hero-kit-of-parts":{title:m.title,text:m.lead},...Object.fromEntries(m.design.items.map((e,t)=>[g[1+t],e])),...Object.fromEntries(m.process.steps.map((e,t)=>[g[5+t],e]))},P=E.story({parameters:{controls:{disable:!0}},render:()=>(0,C.jsx)(`div`,{className:`min-h-svh bg-background px-[clamp(20px,4vw,64px)] py-12 text-foreground`,children:(0,C.jsx)(`ul`,{className:`m-0 list-none p-0`,children:g.map(e=>{let t=d(`paper`,e);return(0,C.jsxs)(`li`,{className:`grid items-center gap-6 border-t border-border py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,13fr)]`,children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`h2`,{className:`font-heading text-2xl font-medium tracking-tight`,children:N[e].title}),(0,C.jsx)(`p`,{className:`mt-2 max-w-[38ch] text-sm leading-relaxed text-muted-foreground`,children:N[e].text})]}),(0,C.jsxs)(`ul`,{className:`m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4`,children:[f[e].map((e,t)=>(0,C.jsxs)(`li`,{children:[(0,C.jsx)(`div`,{className:`flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl bg-muted p-[3%]`,children:(0,C.jsx)(v,{figure:e,className:`h-full w-auto`})}),(0,C.jsxs)(`p`,{className:`mt-2 font-mono text-xs text-muted-foreground`,children:[`Hairline · `,e,t===0&&` (pick)`]})]},e)),(0,C.jsxs)(`li`,{className:`sm:col-start-4`,children:[(0,C.jsx)(`div`,{className:`aspect-[5/4] overflow-hidden rounded-2xl bg-muted`,children:t.kind===`image`&&(0,C.jsx)(`img`,{src:t.src,alt:``,className:`size-full object-cover`})}),(0,C.jsx)(`p`,{className:`mt-2 font-mono text-xs text-muted-foreground`,children:`Higgsfield · paper`})]})]})]},e)})})}),play:async({canvasElement:e})=>{let t=Object.values(f).flat().length;await T(()=>w(e.querySelectorAll(`[data-hairline] svg`)).toHaveLength(t))}}),F=[`ProcessSteps`,`EveryPicture`,`ProcessOnScroll`,`OnLoad`,`EveryPictureGreen`,`EveryPictureDark`,`OptionsBoard`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(5));
    await expect(canvasElement.querySelectorAll('.line-art')).toHaveLength(0);
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Option A. Paper stills for the hero and "What I design"; Hairline figures for the five process
steps. Move the pointer over a figure. Left alone, each one walks through its answer.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: aboutSummary({ hero: 'hairline', design: 'hairline', process: 'hairline' }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(10));
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Option B. Hairline figures for every picture on the page.`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ...aboutSummary({ hero: 'paper', design: 'paper', process: 'hairline' }), processLayout: 'scroll' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(5));
    await expect(canvas.getByRole('button', { name: 'Understand' })).toHaveAttribute('aria-current', 'step');
    const third = canvas.getByRole('button', { name: 'Build the system' });
    await userEvent.click(third);
    await waitFor(() => expect(third).toHaveAttribute('aria-current', 'step'), { timeout: 5000 });
    await expect(canvas.getByRole('button', { name: 'Understand' })).not.toHaveAttribute('aria-current');
  },
})`,...k.input.parameters?.docs?.source},description:{story:`"How I work" told by scrolling: the section pins, the figures stack on the left and the five step
headings light up one at a time (only the figure in front moves). Scroll down to it, or click a
heading. At phone width it is a plain list.`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: aboutSummary({ hero: 'hairline', design: 'hairline', process: 'hairline' }),
  decorators: [
    (Story) => (
      <ReplayOnLoad>
        <Story />
      </ReplayOnLoad>
    ),
  ],
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(10));
    const first = canvasElement.querySelector('[data-hairline] svg');
    await userEvent.click(canvas.getByRole('button', { name: 'Replay load' }));
    await waitFor(() => expect(canvasElement.querySelector('[data-hairline] svg')).not.toBe(first));
    await expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(10);
  },
})`,...A.input.parameters?.docs?.source},description:{story:`The first screen as a visitor gets it. Nothing draws in: the hero figure is on the page at rest
from the first frame, and about two seconds later it starts walking through its loop on its own.
The figures further down do the same once they scroll into view. "Replay load" mounts the page
again; under reduced motion the figures stay at rest.`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  args: aboutSummary({ hero: 'hairline-green', design: 'hairline-green', process: 'hairline-green' }),
})`,...j.input.parameters?.docs?.source},description:{story:`Option B with the lit strokes in the brand green.`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: aboutSummary({ hero: 'hairline', design: 'hairline', process: 'hairline' }),
  globals: { theme: 'dark' },
})`,...M.input.parameters?.docs?.source},description:{story:`Option B in the dark theme.`,...M.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="min-h-svh bg-background px-[clamp(20px,4vw,64px)] py-12 text-foreground">
      <ul className="m-0 list-none p-0">
        {ABOUT_ART_NAMES.map((name) => {
          const paper = aboutArt('paper', name);
          return (
            <li key={name} className="grid items-center gap-6 border-t border-border py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,13fr)]">
              <div>
                <h2 className="font-heading text-2xl font-medium tracking-tight">{COPY[name].title}</h2>
                <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-muted-foreground">{COPY[name].text}</p>
              </div>
              <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
                {HAIRLINE_OPTIONS[name].map((figure, i) => (
                  <li key={figure}>
                    <div className="flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl bg-muted p-[3%]">
                      <HairlineFigure figure={figure} className="h-full w-auto" />
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      Hairline · {figure}
                      {i === 0 && ' (pick)'}
                    </p>
                  </li>
                ))}
                <li className="sm:col-start-4">
                  <div className="aspect-[5/4] overflow-hidden rounded-2xl bg-muted">
                    {paper.kind === 'image' && <img src={paper.src} alt="" className="size-full object-cover" />}
                  </div>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">Higgsfield · paper</p>
                </li>
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const count = Object.values(HAIRLINE_OPTIONS).flat().length;
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(count));
  },
})`,...P.input.parameters?.docs?.source},description:{story:`Each line of copy beside the figures that could stand for it. The first figure in a row is the
pick; the last two columns are the same idea from the Higgsfield sets, for comparison.`,...P.input.parameters?.docs?.description}}}})))()}I();export{O as EveryPicture,M as EveryPictureDark,j as EveryPictureGreen,A as OnLoad,P as OptionsBoard,k as ProcessOnScroll,D as ProcessSteps,F as __namedExportsOrder};