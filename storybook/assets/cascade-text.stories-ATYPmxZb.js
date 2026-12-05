import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,t as s}from"./cascade-text-M3bgHCwb.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=t(),r(),{expect:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d=a.meta({title:`Landing Page/Cascade Text`,component:s,parameters:{layout:`centered`},args:{text:`Show the work early, while it is still cheap to change, and decide together what comes next.`},decorators:[e=>(0,c.jsx)(`p`,{className:`m-0 max-w-[36ch] bg-background p-10 font-sans text-[clamp(20px,2vw,28px)] leading-snug text-foreground`,children:(0,c.jsx)(e,{})})]}),f=d.story({play:async({canvasElement:e,args:t})=>{let n=e.querySelector(`[data-cascade]`);await l(n.textContent).toBe(t.text);let r=[...n.querySelectorAll(`:scope > span`)];await l(r).toHaveLength(t.text.split(` `).length),await u(()=>l(n).toHaveAttribute(`data-in`),{timeout:3e3});let i=r.map(e=>parseFloat(getComputedStyle(e).transitionDelay));await l(i.every((e,t)=>t===0||e>i[t-1])).toBe(!0),await u(()=>l(getComputedStyle(r[r.length-1]).opacity).toBe(`1`),{timeout:5e3})}}),p=d.story({args:{delay:400,step:26},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-cascade] > span`);await l(parseFloat(getComputedStyle(t).transitionDelay)).toBeCloseTo(.4,2)}}),m=[`Default`,`Delayed`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement, args }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-cascade]')!;
    await expect(box.textContent).toBe(args.text);
    const words = [...box.querySelectorAll<HTMLElement>(':scope > span')];
    await expect(words).toHaveLength(args.text.split(' ').length);
    await waitFor(() => expect(box).toHaveAttribute('data-in'), { timeout: 3000 });
    // Each word starts a step after the one before it.
    const delays = words.map((word) => parseFloat(getComputedStyle(word).transitionDelay));
    await expect(delays.every((delay, i) => i === 0 || delay > delays[i - 1])).toBe(true);
    await waitFor(() => expect(getComputedStyle(words[words.length - 1]).opacity).toBe('1'), { timeout: 5000 });
  },
})`,...f.input.parameters?.docs?.source},description:{story:`In view: every word comes up, one after another, and the sentence reads as one.`,...f.input.parameters?.docs?.description}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { delay: 400, step: 26 },
  play: async ({ canvasElement }) => {
    const first = canvasElement.querySelector<HTMLElement>('[data-cascade] > span')!;
    await expect(parseFloat(getComputedStyle(first).transitionDelay)).toBeCloseTo(0.4, 2);
  },
})`,...p.input.parameters?.docs?.source},description:{story:"With `delay` the first word waits: a second text can follow a first (a line after its name).",...p.input.parameters?.docs?.description}}}})))()}h();export{f as Default,p as Delayed,m as __namedExportsOrder};