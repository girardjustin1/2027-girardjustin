import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{n as o,t as s}from"./pill-button-BoEkr7be.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),c=t(),r(),{expect:l,fn:u,waitFor:d}=__STORYBOOK_MODULE_TEST__,f=a.meta({title:`Landing Page/Pill Button`,component:s,args:{children:`See the work`,href:`#/work`},decorators:[e=>(0,c.jsx)(`div`,{className:`bg-background p-12 font-sans text-foreground`,children:(0,c.jsx)(e,{})})]}),p=f.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`See the work`});await l(t).toHaveAttribute(`href`,`#/work`),await l(t).toHaveAttribute(`data-cursor`,`dot`),await l(getComputedStyle(t).overflow).toBe(`hidden`);let[,n]=t.querySelectorAll(`:scope > span[aria-hidden]`);await l(n.getBoundingClientRect().top).toBeGreaterThanOrEqual(t.getBoundingClientRect().bottom-1),await l(t.querySelectorAll(`span[aria-hidden="true"]`)).toHaveLength(3)}}),m=f.story({args:{variant:`fill`},play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`See the work`});await l(getComputedStyle(t).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`)}}),h=f.story({args:{href:void 0,children:`Expand all`,onClick:u()},play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`button`,{name:`Expand all`});await n.click(r),await l(e.onClick).toHaveBeenCalledTimes(1),await l(r).toHaveAttribute(`type`,`button`)}}),g=f.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`See the work`}),n=t.getBoundingClientRect();t.dispatchEvent(new PointerEvent(`pointermove`,{bubbles:!0,pointerType:`mouse`,clientX:n.right-4,clientY:n.bottom-4})),await d(()=>l(t.style.translate).toMatch(/^[\d.]+px [\d.]+px$/));let[r,i]=t.style.translate.split(` `).map(parseFloat);await l(r).toBeGreaterThan(5),await l(i).toBeGreaterThan(2),t.dispatchEvent(new PointerEvent(`pointerout`,{bubbles:!0,pointerType:`mouse`})),await d(()=>l(t.style.translate).toBe(``))}}),_=f.story({decorators:[e=>(0,c.jsx)(`div`,{className:`dark -m-12 bg-background p-12 text-foreground`,children:(0,c.jsx)(e,{})})]}),v=[`Outline`,`Fill`,`AsAButton`,`LeansTowardThePointer`,`OnDark`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'See the work' });
    await expect(link).toHaveAttribute('href', '#/work');
    // The cursor follower stays a dot over it.
    await expect(link).toHaveAttribute('data-cursor', 'dot');
    // The fill waits under the pill's foot, out of sight (the pill cuts off what is outside it).
    await expect(getComputedStyle(link).overflow).toBe('hidden');
    const [, fill] = link.querySelectorAll<HTMLElement>(':scope > span[aria-hidden]');
    await expect(fill.getBoundingClientRect().top).toBeGreaterThanOrEqual(link.getBoundingClientRect().bottom - 1);
    // The second copy of the words is for the eye only.
    await expect(link.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(3);
  },
})`,...p.input.parameters?.docs?.source},description:{story:`Clear with a ring; it fills on hover. A link when it has somewhere to go.`,...p.input.parameters?.docs?.description}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { variant: 'fill' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'See the work' });
    await expect(getComputedStyle(link).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  },
})`,...m.input.parameters?.docs?.source},description:{story:`Solid; it empties on hover.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { href: undefined, children: 'Expand all', onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Expand all' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(button).toHaveAttribute('type', 'button');
  },
})`,...h.input.parameters?.docs?.source},description:{story:"Without `href` it is a button. Keyboard focus shows the same change as the pointer.",...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'See the work' });
    const box = link.getBoundingClientRect();
    link.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: box.right - 4, clientY: box.bottom - 4 }));
    await waitFor(() => expect(link.style.translate).toMatch(/^[\\d.]+px [\\d.]+px$/));
    const [x, y] = link.style.translate.split(' ').map(parseFloat);
    await expect(x).toBeGreaterThan(5);
    await expect(y).toBeGreaterThan(2);
    link.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
    await waitFor(() => expect(link.style.translate).toBe(''));
  },
})`,...g.input.parameters?.docs?.source},description:{story:`It leans toward a pointer that is on it, and straightens when the pointer leaves.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="dark -m-12 bg-background p-12 text-foreground">
        <Story />
      </div>
    ),
  ],
})`,..._.input.parameters?.docs?.source},description:{story:`On a dark ground it takes the colours around it.`,..._.input.parameters?.docs?.description}}}})))()}y();export{h as AsAButton,m as Fill,g as LeansTowardThePointer,_ as OnDark,p as Outline,v as __namedExportsOrder};