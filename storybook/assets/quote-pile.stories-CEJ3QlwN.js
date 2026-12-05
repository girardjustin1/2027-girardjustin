import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{o,r as s}from"./landing-B2Gr9tBk.js";import{n as c,t as l}from"./quote-pile-BGEdLo-f.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o(),c(),u=t(),r(),{expect:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=e=>{let t=new DOMMatrixReadOnly(getComputedStyle(e).transform);return Math.abs(Math.atan2(t.b,t.a))},m=a.meta({title:`Landing Page/Quote Pile`,component:l,parameters:{layout:`fullscreen`},args:s,decorators:[e=>(0,u.jsxs)(`div`,{className:`bg-background font-sans text-foreground`,children:[(0,u.jsx)(`p`,{className:`m-0 flex h-[110svh] items-end justify-center pb-10 text-sm text-muted-foreground`,children:`Scroll down`}),(0,u.jsx)(e,{}),(0,u.jsx)(`div`,{className:`h-[80svh]`})]})]}),h=m.story({play:async({canvas:e})=>{await d(e.getByText(`Placeholders: real client quotes to come`)).toBeInTheDocument();let t=e.getAllByRole(`listitem`);await d(t).toHaveLength(5),t[0].closest(`ul`).scrollIntoView({block:`end`}),window.scrollBy(0,-t[0].closest(`ul`).clientHeight+40),await f(()=>d(p(t[0])).toBeGreaterThan(.05))}}),g=m.story({play:async({canvas:e})=>{let t=e.getAllByRole(`listitem`);t[0].closest(`ul`).scrollIntoView({block:`start`}),await f(()=>d(p(t[0])).toBeLessThan(.001)),await d(t[2].getBoundingClientRect().top).toBe(t[0].getBoundingClientRect().top),await d(t[3].getBoundingClientRect().top).toBeGreaterThan(t[0].getBoundingClientRect().top)}}),_=[`Piled`,`Spread`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Placeholders: real client quotes to come')).toBeInTheDocument();
    const cards = canvas.getAllByRole('listitem');
    await expect(cards).toHaveLength(5);
    cards[0].closest('ul')!.scrollIntoView({ block: 'end' });
    window.scrollBy(0, -cards[0].closest('ul')!.clientHeight + 40);
    await waitFor(() => expect(turn(cards[0])).toBeGreaterThan(0.05));
  },
})`,...h.input.parameters?.docs?.source},description:{story:`Just entering the window, the cards are piled and tilted.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('listitem');
    cards[0].closest('ul')!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(turn(cards[0])).toBeLessThan(0.001));
    await expect(cards[2].getBoundingClientRect().top).toBe(cards[0].getBoundingClientRect().top);
    await expect(cards[3].getBoundingClientRect().top).toBeGreaterThan(cards[0].getBoundingClientRect().top);
  },
})`,...g.input.parameters?.docs?.source},description:{story:`Scrolled up the window, they have slid apart and straightened into rows of three.`,...g.input.parameters?.docs?.description}}}})))()}v();export{h as Piled,g as Spread,_ as __namedExportsOrder};