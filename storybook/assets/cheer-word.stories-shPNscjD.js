import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,t as s}from"./cheer-word-CZsEa4Hj.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o(),c=t(),r(),{expect:l,fn:u,waitFor:d}=__STORYBOOK_MODULE_TEST__,f=a.meta({title:`Landing Page/Cheer Word`,component:s,parameters:{layout:`centered`},args:{children:`team`,colors:[`#21bd78`,`#ffc83d`,`#8b7bff`,`#ff6b4a`],onCheer:u()},decorators:[e=>(0,c.jsxs)(`p`,{className:`m-0 bg-background p-16 font-heading text-[clamp(44px,8.4vw,136px)] leading-[0.96] font-medium tracking-[-0.04em] text-foreground`,children:[`better on a `,(0,c.jsx)(e,{})]})]}),p=f.story({play:async({canvas:e})=>{let t=e.getByText(`team`);await l(t).not.toHaveAttribute(`data-shimmering`),await l(getComputedStyle(t).color).toBe(getComputedStyle(t.parentElement).color)}}),m=f.story({play:async({canvas:e,args:t,userEvent:n})=>{let r=e.getByText(`team`);await n.hover(r),await l(r).toHaveAttribute(`data-shimmering`),await l(t.onCheer).toHaveBeenCalledTimes(1),await l(t.onCheer).toHaveBeenCalledWith(r),await l(getComputedStyle(r).backgroundImage).toContain(`linear-gradient`),await l(getComputedStyle(r).color).toBe(`rgba(0, 0, 0, 0)`),await d(()=>l(r).not.toHaveAttribute(`data-shimmering`),{timeout:4e3}),await l(getComputedStyle(r).color).toBe(getComputedStyle(r.parentElement).color),await n.unhover(r),await n.hover(r),await l(r).toHaveAttribute(`data-shimmering`),await l(t.onCheer).toHaveBeenCalledTimes(2)}}),h=f.story({args:{colors:[]},play:async({canvas:e,args:t,userEvent:n})=>{let r=e.getByText(`team`);await n.hover(r),await l(r).not.toHaveAttribute(`data-shimmering`),await l(t.onCheer).toHaveBeenCalledTimes(1)}}),g=[`Default`,`Shimmers`,`WithoutColours`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const word = canvas.getByText('team');
    await expect(word).not.toHaveAttribute('data-shimmering');
    await expect(getComputedStyle(word).color).toBe(getComputedStyle(word.parentElement!).color);
  },
})`,...p.input.parameters?.docs?.source},description:{story:`At rest it is a word like the others.`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, args, userEvent }) => {
    const word = canvas.getByText('team');
    await userEvent.hover(word);
    await expect(word).toHaveAttribute('data-shimmering');
    await expect(args.onCheer).toHaveBeenCalledTimes(1);
    await expect(args.onCheer).toHaveBeenCalledWith(word);
    // The letters are cut out of the band of colours while it passes.
    await expect(getComputedStyle(word).backgroundImage).toContain('linear-gradient');
    await expect(getComputedStyle(word).color).toBe('rgba(0, 0, 0, 0)');
    // It passes, even with the pointer still there, and the word is ink again.
    await waitFor(() => expect(word).not.toHaveAttribute('data-shimmering'), { timeout: 4000 });
    await expect(getComputedStyle(word).color).toBe(getComputedStyle(word.parentElement!).color);
    // Again on the next visit of the pointer.
    await userEvent.unhover(word);
    await userEvent.hover(word);
    await expect(word).toHaveAttribute('data-shimmering');
    await expect(args.onCheer).toHaveBeenCalledTimes(2);
  },
})`,...m.input.parameters?.docs?.source},description:{story:`The pointer comes onto it: the colours run through the letters once, and it says so each time.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { colors: [] },
  play: async ({ canvas, args, userEvent }) => {
    const word = canvas.getByText('team');
    await userEvent.hover(word);
    await expect(word).not.toHaveAttribute('data-shimmering');
    await expect(args.onCheer).toHaveBeenCalledTimes(1);
  },
})`,...h.input.parameters?.docs?.source},description:{story:`With no colours to show there is no shimmer; it still says the pointer came.`,...h.input.parameters?.docs?.description}}}})))()}_();export{p as Default,m as Shimmers,h as WithoutColours,g as __namedExportsOrder};