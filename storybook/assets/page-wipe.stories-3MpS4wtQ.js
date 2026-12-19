import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-0CB2prsV.js";import{s,t as c}from"./landing-CqJaJ7JA.js";import{r as l,t as u}from"./index.es-uguh2Vb3.js";import{i as d,n as f,t as p}from"./page-wipe-CTFVlZWv.js";function m(){let e=(0,h.useRef)(null),[t,n]=(0,h.useState)(`About`);return(0,g.jsxs)(`div`,{className:`min-h-svh bg-background p-10 font-sans text-foreground`,children:[(0,g.jsx)(`h1`,{className:`text-6xl font-semibold`,children:t}),(0,g.jsxs)(`button`,{type:`button`,className:`mt-6 rounded-full bg-foreground px-5 py-2 text-background`,onClick:()=>d(e.current,()=>n(e=>e===`About`?`Work`:`About`)),children:[`Go to `,t===`About`?`Work`:`About`]}),(0,g.jsx)(p,{ref:e,guide:(0,g.jsx)(u,{...c,color:`#ffffff`,brightness:1,state:`default`})})]})}var h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),h=i(),a(),l(),s(),f(),g=t(),r(),{expect:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y=o.meta({component:p,parameters:{layout:`fullscreen`}}),b=y.story({render:()=>(0,g.jsx)(m,{}),play:async({canvas:e,userEvent:t,canvasElement:n})=>{await t.click(e.getByRole(`button`,{name:`Go to Work`}));let r=n.querySelector(`[data-page-wipe]`);await v(()=>_(r.dataset.pageWipe).toBe(`covered`),{timeout:2e3}),await _(e.getByRole(`heading`,{level:1})).toHaveTextContent(`Work`);let i=n.querySelector(`[data-wipe-guide]`).getBoundingClientRect();await _(i.bottom).toBeGreaterThan(0),await _(i.top).toBeLessThan(window.innerHeight),await v(()=>_(getComputedStyle(r).display).toBe(`none`),{timeout:3e3})}}),x=[`AboutToWork`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => <Demo />,
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Go to Work' }));
    const panel = canvasElement.querySelector<HTMLElement>('[data-page-wipe]')!;
    // It covers the window before the page changes, so the change is never seen.
    await waitFor(() => expect(panel.dataset.pageWipe).toBe('covered'), { timeout: 2000 });
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Work');
    // The guide is in view, in the middle, while the page changes.
    const guide = canvasElement.querySelector<HTMLElement>('[data-wipe-guide]')!;
    const box = guide.getBoundingClientRect();
    await expect(box.bottom).toBeGreaterThan(0);
    await expect(box.top).toBeLessThan(window.innerHeight);
    // Then it leaves and hides again.
    await waitFor(() => expect(getComputedStyle(panel).display).toBe('none'), { timeout: 3000 });
  },
})`,...b.input.parameters?.docs?.source},description:{story:`Press the button: the dark panel rises with his avatar in white, the page changes under it, and the avatar leads the panel off the top.`,...b.input.parameters?.docs?.description}}}})))()}S();export{b as AboutToWork,x as __namedExportsOrder};