import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,o as s}from"./landing-B2Gr9tBk.js";import{n as c,t as l}from"./landing-nav-BchsFff0.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),i(),s(),c(),u=t(),r(),{expect:d,fn:f,userEvent:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`Landing Page/Nav`,component:l,parameters:{layout:`fullscreen`},args:{...o.nav,onLink:f()},decorators:[e=>(0,u.jsxs)(`div`,{className:`bg-background font-sans text-foreground`,children:[(0,u.jsx)(e,{}),(0,u.jsx)(`div`,{className:`h-[70svh]`}),(0,u.jsx)(`div`,{"data-dark":``,className:`dark h-[90svh] bg-background`}),(0,u.jsx)(`div`,{className:`h-[160svh]`})]})]}),g=e=>e.querySelector(`[data-landing-nav]`),_=h.story({play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`link`,{name:`Justin Girard`});await d(n).toHaveTextContent(/^GJ$/),await d(n).toHaveAttribute(`href`,`#/`);for(let t of[`Work`,`About`,`Resume`])await d(e.getByRole(`link`,{name:t})).toBeVisible();await d(getComputedStyle(g(t)).position).toBe(`fixed`)}}),v=h.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Justin Girard`});await p.hover(t),await m(()=>d(t).toHaveTextContent(/^Girardjustin$/),{timeout:2e3,interval:30}),await m(()=>d(t).toHaveTextContent(/^Justin Girard$/),{timeout:4e3})}}),y=h.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Justin Girard`});await p.hover(t),await m(()=>d(t).toHaveTextContent(/^Justin Girard$/),{timeout:4e3}),await p.unhover(t),await m(()=>d(t).toHaveTextContent(/^GJ$/),{timeout:3e3})}}),b=h.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Justin Girard`});t.focus(),await m(()=>d(t).toHaveTextContent(/^Justin Girard$/),{timeout:4e3}),t.blur(),await m(()=>d(t).toHaveTextContent(/^GJ$/),{timeout:3e3})}}),x=h.story({play:async({canvasElement:e})=>{let t=g(e);await d(t).not.toHaveAttribute(`data-scrolled`);let n=e.querySelector(`[data-dark]`);window.scrollTo(0,n.offsetTop+40),await m(()=>d(t).toHaveAttribute(`data-tone`,`dark`),{timeout:3e3}),await d(t).toHaveAttribute(`data-scrolled`),await d(Math.round(t.getBoundingClientRect().top)).toBe(0),await m(()=>{let e=getComputedStyle(t).color,n=Number(e.match(/[\d.]+/)[0]);d(n).toBeGreaterThan(e.startsWith(`rgb`)?200:.8)},{timeout:2e3}),window.scrollTo(0,n.offsetTop+n.offsetHeight+40),await m(()=>d(t).toHaveAttribute(`data-tone`,`light`),{timeout:3e3}),window.scrollTo(0,0),await m(()=>d(t).not.toHaveAttribute(`data-scrolled`),{timeout:3e3})}}),S=h.story({play:async({canvas:e,args:t})=>{let n=e.getByRole(`link`,{name:`Work`});n.addEventListener(`click`,e=>e.preventDefault(),{once:!0}),await p.click(n),await d(t.onLink).toHaveBeenCalledTimes(1)}}),C=h.story({args:{hidden:!0},play:async({canvasElement:e})=>{let t=g(e);await d(t).toHaveAttribute(`inert`),await m(()=>d(getComputedStyle(t).opacity).toBe(`0`))}}),w=h.story({args:{fixed:!1},play:async({canvasElement:e})=>{await d(getComputedStyle(g(e)).position).toBe(`relative`)}}),T=h.story({args:{brand:{short:`GJ`,full:`Justin Girard`}},play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Justin Girard`});await p.hover(t),await m(()=>d(t).toHaveTextContent(/^Justin Girard$/),{timeout:3e3})}}),E=h.story({decorators:[e=>(0,u.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full border-x border-border [transform:translateZ(0)]`,children:(0,u.jsx)(e,{})})],play:async({canvas:e,canvasElement:t})=>{let n=g(t);await d(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);let r=e.getByRole(`link`,{name:`Justin Girard`}).getBoundingClientRect(),i=e.getByRole(`link`,{name:`Work`}).getBoundingClientRect();await d(r.right).toBeLessThan(i.left)}}),D=[`Default`,`BrandOpensThroughTheHandle`,`BrandFoldsBack`,`BrandOpensOnFocus`,`StaysWhileThePageScrolls`,`ReportsClicks`,`Hidden`,`InTheFlow`,`WithoutTheHandle`,`OnPhone`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await expect(brand).toHaveTextContent(/^GJ$/);
    await expect(brand).toHaveAttribute('href', '#/');
    for (const name of ['Work', 'About', 'Resume']) await expect(canvas.getByRole('link', { name })).toBeVisible();
    await expect(getComputedStyle(bar(canvasElement)).position).toBe('fixed');
  },
})`,..._.input.parameters?.docs?.source},description:{story:`At rest: the initials and the page's links. The brand's name for a screen reader is the full name.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^Girardjustin$/), { timeout: 2000, interval: 30 });
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 4000 });
  },
})`,...v.input.parameters?.docs?.source},description:{story:`Under the pointer the initials open into the handle, which stays a moment, then is deciphered into the name.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 4000 });
    await userEvent.unhover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^GJ$/), { timeout: 3000 });
  },
})`,...y.input.parameters?.docs?.source},description:{story:`When the pointer leaves, the name folds back into the initials.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    brand.focus();
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 4000 });
    brand.blur();
    await waitFor(() => expect(brand).toHaveTextContent(/^GJ$/), { timeout: 3000 });
  },
})`,...b.input.parameters?.docs?.source},description:{story:`The keyboard opens it as the pointer does.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const header = bar(canvasElement);
    // At the top of the page: no background.
    await expect(header).not.toHaveAttribute('data-scrolled');
    const dark = canvasElement.querySelector<HTMLElement>('[data-dark]')!;
    window.scrollTo(0, dark.offsetTop + 40);
    await waitFor(() => expect(header).toHaveAttribute('data-tone', 'dark'), { timeout: 3000 });
    await expect(header).toHaveAttribute('data-scrolled');
    await expect(Math.round(header.getBoundingClientRect().top)).toBe(0);
    // Its letters are light on the dark glass, once the colour has turned (lightness first in oklab, or 0 to 255 in rgb).
    await waitFor(
      () => {
        const colour = getComputedStyle(header).color;
        const first = Number(colour.match(/[\\d.]+/)![0]);
        expect(first).toBeGreaterThan(colour.startsWith('rgb') ? 200 : 0.8);
      },
      { timeout: 2000 },
    );
    window.scrollTo(0, dark.offsetTop + dark.offsetHeight + 40);
    await waitFor(() => expect(header).toHaveAttribute('data-tone', 'light'), { timeout: 3000 });
    window.scrollTo(0, 0);
    await waitFor(() => expect(header).not.toHaveAttribute('data-scrolled'), { timeout: 3000 });
  },
})`,...x.input.parameters?.docs?.source},description:{story:`The page scrolls; the bar stays where it is and frosts over. Over a dark stretch it turns dark, and light again after it.`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, args }) => {
    const work = canvas.getByRole('link', { name: 'Work' });
    work.addEventListener('click', (event) => event.preventDefault(), { once: true });
    await userEvent.click(work);
    await expect(args.onLink).toHaveBeenCalledTimes(1);
  },
})`,...S.input.parameters?.docs?.source},description:{story:`A click on the brand or a link is reported first (the app uses it when the address is already there).`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { hidden: true },
  play: async ({ canvasElement }) => {
    const header = bar(canvasElement);
    await expect(header).toHaveAttribute('inert');
    await waitFor(() => expect(getComputedStyle(header).opacity).toBe('0'));
  },
})`,...C.input.parameters?.docs?.source},description:{story:`While something lies over the page (a case study), the bar is out of sight and out of reach.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { fixed: false },
  play: async ({ canvasElement }) => {
    await expect(getComputedStyle(bar(canvasElement)).position).toBe('relative');
  },
})`,...w.input.parameters?.docs?.source},description:{story:`In the flow of the page instead of fixed to the window.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { brand: { short: 'GJ', full: 'Justin Girard' } },
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 3000 });
  },
})`,...T.input.parameters?.docs?.source},description:{story:`Initials straight into the name, with no word between.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      // The frame is given a transform so the bar is fixed to it and not to the whole window.
      <div className="mx-auto w-[390px] max-w-full border-x border-border [transform:translateZ(0)]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const header = bar(canvasElement);
    await expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth);
    const brand = canvas.getByRole('link', { name: 'Justin Girard' }).getBoundingClientRect();
    const work = canvas.getByRole('link', { name: 'Work' }).getBoundingClientRect();
    await expect(brand.right).toBeLessThan(work.left);
  },
})`,...E.input.parameters?.docs?.source},description:{story:`Phone width (390px): initials and the three links fit on one line. There is no hover on touch, so the initials stay.`,...E.input.parameters?.docs?.description}}}})))()}O();export{y as BrandFoldsBack,b as BrandOpensOnFocus,v as BrandOpensThroughTheHandle,_ as Default,C as Hidden,w as InTheFlow,E as OnPhone,S as ReportsClicks,x as StaysWhileThePageScrolls,T as WithoutTheHandle,D as __namedExportsOrder};