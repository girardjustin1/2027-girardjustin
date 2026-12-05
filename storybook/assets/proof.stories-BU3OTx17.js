import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,o as s}from"./landing-B2Gr9tBk.js";import{n as c,t as l}from"./logo-grid-3oPZXcsV.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),s(),c(),u=t(),r(),{expect:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=a.meta({title:`Landing Page/Logo Grid`,component:l,parameters:{layout:`fullscreen`},args:o.logos,decorators:[e=>(0,u.jsx)(`div`,{className:`bg-background font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),m=e=>{let t=getComputedStyle(e).scale;return t===`none`?1:parseFloat(t)},h=p.story({play:async({canvas:e,canvasElement:t})=>{let n=e.getAllByRole(`img`);await d(n).toHaveLength(12);let r=[...t.querySelectorAll(`ul > li`)];await f(()=>d(r[0].getBoundingClientRect().width).toBeGreaterThan(0));let i=e=>r[e].getBoundingClientRect().top;await d(i(1)).toBe(i(0)),await d(i(2)).toBeGreaterThan(i(0)),await d(i(4)).toBe(i(2)),await d(i(5)).toBeGreaterThan(i(2)),await d(i(6)).toBe(i(5)),await d(i(7)).toBeGreaterThan(i(5)),await d(i(11)).toBe(i(10));let a=e=>r[e].getBoundingClientRect().width;await d(a(1)).toBeGreaterThan(a(0)*1.2),await d(a(5)).toBeGreaterThan(a(6)*1.2);let o=r[0].firstElementChild;await d(parseFloat(getComputedStyle(o).borderTopWidth)).toBeGreaterThan(0),await d(parseFloat(getComputedStyle(o).borderTopLeftRadius)).toBeGreaterThan(12)}}),g=p.story({decorators:[e=>(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`div`,{className:`h-[140vh]`}),(0,u.jsx)(e,{}),(0,u.jsx)(`div`,{className:`h-[100vh]`})]})],play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`ul > li`)],n=e=>t[e].firstElementChild;await f(()=>d(t[0].getBoundingClientRect().width).toBeGreaterThan(0)),await f(()=>d(m(n(0))).toBeCloseTo(.5,2)),window.scrollTo(0,window.scrollY+t[0].getBoundingClientRect().top-window.innerHeight*.9),await f(()=>{d(m(n(0))).toBeGreaterThan(.55),d(m(n(0))).toBeLessThan(1),d(m(n(1))).toBeLessThan(m(n(0)))}),window.scrollTo(0,window.scrollY+t[0].getBoundingClientRect().top-40),await f(()=>d(m(n(0))+m(n(1))+m(n(4))).toBeCloseTo(3,2)),window.scrollTo(0,0),await f(()=>d(m(n(0))).toBeCloseTo(.5,2))}}),_=p.story({globals:{theme:`dark`}}),v=[`Default`,`GrowsIntoTheGrid`,`Dark`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const logos = canvas.getAllByRole('img');
    await expect(logos).toHaveLength(12);
    const places = [...canvasElement.querySelectorAll<HTMLElement>('ul > li')];
    await waitFor(() => expect(places[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const top = (i: number) => places[i].getBoundingClientRect().top;
    // Rows of two and three in turn: 2, 3, 2, 3, 2.
    await expect(top(1)).toBe(top(0));
    await expect(top(2)).toBeGreaterThan(top(0));
    await expect(top(4)).toBe(top(2));
    await expect(top(5)).toBeGreaterThan(top(2));
    await expect(top(6)).toBe(top(5));
    await expect(top(7)).toBeGreaterThan(top(5));
    await expect(top(11)).toBe(top(10));
    // The rows of two are split unevenly, one way then the other.
    const width = (i: number) => places[i].getBoundingClientRect().width;
    await expect(width(1)).toBeGreaterThan(width(0) * 1.2);
    await expect(width(5)).toBeGreaterThan(width(6) * 1.2);
    // Each logo sits in an outlined round card.
    const card = places[0].firstElementChild as HTMLElement;
    await expect(parseFloat(getComputedStyle(card).borderTopWidth)).toBeGreaterThan(0);
    await expect(parseFloat(getComputedStyle(card).borderTopLeftRadius)).toBeGreaterThan(12);
  },
})`,...h.input.parameters?.docs?.source},description:{story:`Justin's twelve: companies he worked for directly, Netflix and Puma, then Korn Ferry, WebMD and Scholastic.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div>
        <div className="h-[140vh]" />
        <Story />
        <div className="h-[100vh]" />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const places = [...canvasElement.querySelectorAll<HTMLElement>('ul > li')];
    const card = (i: number) => places[i].firstElementChild as HTMLElement;
    await waitFor(() => expect(places[0].getBoundingClientRect().width).toBeGreaterThan(0));
    // Far below the window: half size.
    await waitFor(() => expect(sizeOf(card(0))).toBeCloseTo(0.5, 2));
    // The first row is on its way up the window: growing, the right-hand card behind the left-hand one.
    window.scrollTo(0, window.scrollY + places[0].getBoundingClientRect().top - window.innerHeight * 0.9);
    await waitFor(() => {
      expect(sizeOf(card(0))).toBeGreaterThan(0.55);
      expect(sizeOf(card(0))).toBeLessThan(1);
      expect(sizeOf(card(1))).toBeLessThan(sizeOf(card(0)));
    });
    // Well up the window: every card of the first rows is full size, and the grid has closed.
    window.scrollTo(0, window.scrollY + places[0].getBoundingClientRect().top - 40);
    await waitFor(() => expect(sizeOf(card(0)) + sizeOf(card(1)) + sizeOf(card(4))).toBeCloseTo(3, 2));
    // And back down again: small once more.
    window.scrollTo(0, 0);
    await waitFor(() => expect(sizeOf(card(0))).toBeCloseTo(0.5, 2));
  },
})`,...g.input.parameters?.docs?.source},description:{story:`The cards come up from below at half size and grow as the page scrolls, until they close into the
grid; in a row, the card on the right is a little behind the one on the left. It runs both ways.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({ globals: { theme: 'dark' } })`,..._.input.parameters?.docs?.source},description:{story:`Dark theme.`,..._.input.parameters?.docs?.description}}}})))()}y();export{_ as Dark,h as Default,g as GrowsIntoTheGrid,v as __namedExportsOrder};