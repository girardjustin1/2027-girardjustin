import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{n as o,t as s}from"./offering-list-B295y-5j.js";import{a as c,s as l}from"./landing-chcliKqd.js";var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),l(),o(),u=t(),r(),{expect:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=e=>{let t=getComputedStyle(e).scale;return t===`none`?1:parseFloat(t)},m=a.meta({title:`Showcase (new base)/Drafts/Offering List`,component:s,parameters:{layout:`fullscreen`},args:c,decorators:[e=>(0,u.jsx)(`div`,{className:`bg-background px-[clamp(20px,5vw,80px)] py-[60svh] font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),h=m.story({play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Product design`});await d(t).toHaveAttribute(`aria-expanded`,`true`),await d(e.getAllByRole(`button`,{expanded:!1})).toHaveLength(9),await f(()=>d(p(t)).toBeGreaterThan(1.4)),await f(()=>d(p(e.getByRole(`button`,{name:`Branding`}))).toBeLessThan(1.01))}}),g=m.story({play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Mobile apps`}),n=t.getBoundingClientRect();window.scrollTo({top:window.scrollY+n.top+n.height/2-window.innerHeight/2}),await f(()=>d(t).toHaveAttribute(`aria-expanded`,`true`)),await f(()=>d(p(t)).toBeGreaterThan(1.3)),await f(()=>d(e.getByRole(`link`,{name:`See One Bite`})).toBeVisible()),await f(()=>d(p(e.getByRole(`button`,{name:`Product design`}))).toBeLessThan(1.01))}}),_=m.story({play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Branding`});await t.click(n),await f(()=>d(n).toHaveAttribute(`aria-expanded`,`true`),{timeout:4e3}),await f(()=>{let e=n.getBoundingClientRect();d(Math.abs((e.top+e.bottom)/2-window.innerHeight/2)).toBeLessThan(60)},{timeout:4e3}),await d(e.getByRole(`link`,{name:`See TowerIQ`})).toHaveAttribute(`href`,`#/showcase/toweriq`)}}),v=m.story({play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Full applications`}),n=t.getBoundingClientRect();window.scrollTo({top:window.scrollY+n.top+n.height/2-window.innerHeight/2}),await f(()=>d(t).toHaveAttribute(`aria-expanded`,`true`)),await f(()=>d(e.getByText(/Working apps I build myself with AI assistance/)).toBeVisible())}}),y=m.story({globals:{theme:`dark`}}),b=m.story({decorators:[e=>(0,u.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full border-x border-border`,children:(0,u.jsx)(e,{})})]}),x=[`Default`,`FollowsTheScroll`,`ClickAHeading`,`ItemWithoutALink`,`Dark`,`OnPhone`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const first = canvas.getByRole('button', { name: 'Product design' });
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getAllByRole('button', { expanded: false })).toHaveLength(9);
    // The size follows on the next frame and eases over 150ms, so both are waited for.
    await waitFor(() => expect(grown(first)).toBeGreaterThan(1.4));
    await waitFor(() => expect(grown(canvas.getByRole('button', { name: 'Branding' }))).toBeLessThan(1.01));
  },
})`,...h.input.parameters?.docs?.source},description:{story:`Before the list reaches the middle of the window, its first item is the one picked out and open.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const item = canvas.getByRole('button', { name: 'Mobile apps' });
    const box = item.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2 });
    await waitFor(() => expect(item).toHaveAttribute('aria-expanded', 'true'));
    await waitFor(() => expect(grown(item)).toBeGreaterThan(1.3));
    await waitFor(() => expect(canvas.getByRole('link', { name: 'See One Bite' })).toBeVisible());
    await waitFor(() => expect(grown(canvas.getByRole('button', { name: 'Product design' }))).toBeLessThan(1.01));
  },
})`,...g.input.parameters?.docs?.source},description:{story:`Scrolling walks down the list: the heading at the middle of the window is the large, open one.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const branding = canvas.getByRole('button', { name: 'Branding' });
    await userEvent.click(branding);
    await waitFor(() => expect(branding).toHaveAttribute('aria-expanded', 'true'), { timeout: 4000 });
    await waitFor(
      () => {
        const box = branding.getBoundingClientRect();
        expect(Math.abs((box.top + box.bottom) / 2 - window.innerHeight / 2)).toBeLessThan(60);
      },
      { timeout: 4000 },
    );
    await expect(canvas.getByRole('link', { name: 'See TowerIQ' })).toHaveAttribute('href', '#/showcase/toweriq');
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Clicking a heading brings it to the middle, which opens it and closes the one that was open.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const item = canvas.getByRole('button', { name: 'Full applications' });
    const box = item.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2 });
    await waitFor(() => expect(item).toHaveAttribute('aria-expanded', 'true'));
    await waitFor(() => expect(canvas.getByText(/Working apps I build myself with AI assistance/)).toBeVisible());
  },
})`,...v.input.parameters?.docs?.source},description:{story:`An item with no project to point at shows its sentence without a pill.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({ globals: { theme: 'dark' } })`,...y.input.parameters?.docs?.source},description:{story:`Dark theme.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
})`,...b.input.parameters?.docs?.source},description:{story:`Phone width (390px).`,...b.input.parameters?.docs?.description}}}})))()}S();export{_ as ClickAHeading,y as Dark,h as Default,g as FollowsTheScroll,v as ItemWithoutALink,b as OnPhone,x as __namedExportsOrder};