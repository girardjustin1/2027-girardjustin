import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,t as s}from"./showcase-UEwFce5R.js";import{i as c,t as l}from"./showcase-legacy-D78SjqY6.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),i(),c(),o(),u=t(),r(),{expect:d,fn:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`Showcase (new base)/Phone`,component:s,parameters:{layout:`fullscreen`},args:l}),g=e=>(0,u.jsx)(`div`,{className:`relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden border-x border-border`,children:(0,u.jsx)(e,{})}),_=h.story({args:{fill:`container`},decorators:[g]}),v=h.story({args:{fill:`container`,initial:{project:4,shot:0}},decorators:[g],play:async({canvas:e})=>{await d(e.getByRole(`button`,{name:`Close`})).toBeVisible()}}),y=h.story({args:{fill:`container`,initial:{resume:!0}},decorators:[g]}),b=h.story({args:{fill:`container`,location:{project:`tablelist`,shot:null,overlay:null},onLocationChange:f()},decorators:[g],play:async({canvas:e,args:t})=>{await p(()=>d(e.getByRole(`button`,{name:/^Tablelist, picture 1 of 12/})).toHaveAttribute(`aria-current`,`true`)),await d(t.onLocationChange).toHaveBeenLastCalledWith({project:`tablelist`,shot:1,overlay:null,details:!1},`replace`)}}),x=(e,t,n,r)=>{let i=new Touch({identifier:1,target:t,clientX:n,clientY:r}),a=e===`touchend`;t.dispatchEvent(new TouchEvent(e,{bubbles:!0,cancelable:!0,touches:a?[]:[i],targetTouches:a?[]:[i],changedTouches:[i]}))},S=async(e,t,n,r)=>{x(`touchstart`,e,t,r);for(let i=1;i<=10;i++)x(`touchmove`,e,t+(n-t)*i/10,r),await new Promise(e=>setTimeout(e,16));x(`touchend`,e,n,r)},C=h.story({args:{fill:`container`,location:{project:l.projects[0].id,shot:1,overlay:null},onLocationChange:f()},decorators:[g],play:async({canvas:e,args:t})=>{let n=l.projects[0].name,r=t=>e.getByRole(`button`,{name:RegExp(`^${n}, picture ${t} of `)});await p(()=>d(r(1)).toHaveAttribute(`aria-current`,`true`),{timeout:4e3});let i=e=>e.stopPropagation();document.documentElement.addEventListener(`touchmove`,i,!0);try{let e=r(1).getBoundingClientRect(),n=e.top+e.height/2;await S(r(1).querySelector(`img`),e.left+e.width*.7,e.left+e.width*.7-220,n),await p(()=>d(t.onLocationChange).toHaveBeenLastCalledWith(d.objectContaining({shot:2}),d.anything()),{timeout:4e3})}finally{document.documentElement.removeEventListener(`touchmove`,i,!0)}let a=r(2);await p(()=>d(a.querySelector(`[data-full-size] img`)).not.toBeNull(),{timeout:4e3});let o=a.querySelector(`[data-full-size]`);await p(()=>d(Math.abs(o.getBoundingClientRect().width-a.getBoundingClientRect().width)).toBeLessThan(2),{timeout:4e3}),await d(o.offsetWidth).toBeGreaterThan(a.offsetWidth*1.5)}}),w=h.story({args:{fill:`container`,location:{project:l.projects[0].id,shot:1,overlay:null},onLocationChange:f(),outside:{animateIn:!1,coverRect:()=>null,onClosed:f()}},decorators:[g],play:async({canvas:e,canvasElement:t,args:n,userEvent:r})=>{let i=l.projects[0],a=await e.findByRole(`region`,{name:`${i.name}: every picture`},{timeout:4e3});await p(()=>d(a).toHaveAttribute(`data-in`),{timeout:4e3}),await p(()=>d(getComputedStyle(a).opacity).toBe(`1`),{timeout:2e3}),await d(m(a).queryByRole(`heading`)).toBeNull();let o=[...a.querySelectorAll(`img, video`)];await d(o).toHaveLength(i.shots.length);for(let e of a.querySelectorAll(`img`))await d(e.alt.length).toBeGreaterThan(3);let s=e=>o[e].getBoundingClientRect();await d(s(1).top).toBeGreaterThanOrEqual(s(0).bottom),await d(Math.abs(s(0).left-s(1).left)).toBeLessThan(1),await d(s(0).width).toBeGreaterThan(a.getBoundingClientRect().width*.85);let c=t.querySelector(`button[aria-label^="${i.name}, picture 1 of "]`).getBoundingClientRect();await d(Math.abs(s(0).top-c.top)).toBeLessThan(1.5),await d(Math.abs(s(0).left-c.left)).toBeLessThan(1.5),await d(Math.abs(s(0).width-c.width)).toBeLessThan(1.5),await d(Math.abs(s(0).height-c.height)).toBeLessThan(1.5);let u=e=>t.querySelector(`button[aria-label^="${i.name}, picture ${e} of "]`).getBoundingClientRect();await p(()=>d(Math.abs(u(2).top-s(1).top)).toBeLessThan(1.5),{timeout:3e3}),await d(Math.abs(u(2).left-u(1).left)).toBeLessThan(1.5),await d(u(2).top).toBeGreaterThan(u(1).bottom),await d(Math.abs(u(3).top-s(2).top)).toBeLessThan(1.5),await d(a.scrollHeight).toBeGreaterThan(a.clientHeight),await d(getComputedStyle(a).overflowY).toBe(`auto`),a.scrollTo(0,400),await p(()=>d(a.scrollTop).toBeGreaterThan(300)),await p(()=>d(Math.abs(u(3).top-o[2].getBoundingClientRect().top)).toBeLessThan(1.5),{timeout:2e3}),await d(t.querySelector(`button[aria-label^="${i.name}, picture 1 of "]`).closest(`[inert]`)).not.toBeNull();let f=t.querySelector(`[data-list-fade]`);await d(getComputedStyle(f).backgroundImage).toContain(`linear-gradient`),await d(getComputedStyle(f).pointerEvents).toBe(`none`),await d(Math.abs(f.getBoundingClientRect().bottom-a.getBoundingClientRect().bottom)).toBeLessThan(1);let h=e.getByRole(`button`,{name:`Close ${i.name}`}),g=t.querySelector(`.relative.mx-auto`).getBoundingClientRect(),_=h.getBoundingClientRect();await d(g.right-_.right).toBeLessThan(40),await d(g.right-_.right).toBeGreaterThan(8),await d(g.bottom-_.bottom).toBeLessThan(60),await d(_.width).toBeGreaterThanOrEqual(48),await d(f.getBoundingClientRect().top).toBeLessThan(_.top),await r.click(h),await p(()=>d(n.onLocationChange).toHaveBeenLastCalledWith(d.objectContaining({project:null}),d.anything()),{timeout:4e3})}}),T=[`HomeOnPhone`,`ProjectOnPhone`,`ResumeOnPhone`,`DeepLinkOnPhone`,`DragOnPhone`,`ListAndCloseOverAPageOnPhone`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({ args: { fill: 'container' }, decorators: [phone] })`,..._.input.parameters?.docs?.source},description:{story:`Phone width (390px): covers become a two-column grid that scrolls.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { fill: 'container', initial: { project: 4, shot: 0 } },
  decorators: [phone],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible();
  },
})`,...v.input.parameters?.docs?.source},description:{story:`On a phone a cover opens straight into the filmstrip; swipe to move, "Close" to leave.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({ args: { fill: 'container', initial: { resume: true } }, decorators: [phone] })`,...y.input.parameters?.docs?.source},description:{story:`The resume at phone width.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { fill: 'container', location: { project: 'tablelist', shot: null, overlay: null }, onLocationChange: fn() },
  decorators: [phone],
  play: async ({ canvas, args }) => {
    await waitFor(() => expect(canvas.getByRole('button', { name: /^Tablelist, picture 1 of 12/ })).toHaveAttribute('aria-current', 'true'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'tablelist', shot: 1, overlay: null, details: false }, 'replace');
  },
})`,...b.input.parameters?.docs?.source},description:{story:`A link to a project, opened on a phone, lands on its first picture: there is no mosaic at this width.`,...b.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { fill: 'container', location: { project: LEGACY_SHOWCASE.projects[0].id, shot: 1, overlay: null }, onLocationChange: fn() },
  decorators: [phone],
  play: async ({ canvas, args }) => {
    const name = LEGACY_SHOWCASE.projects[0].name;
    const picture = (n: number) => canvas.getByRole('button', { name: new RegExp(\`^\${name}, picture \${n} of \`) });
    await waitFor(() => expect(picture(1)).toHaveAttribute('aria-current', 'true'), { timeout: 4000 });
    const swallow = (event: Event) => event.stopPropagation();
    document.documentElement.addEventListener('touchmove', swallow, true);
    try {
      const box = picture(1).getBoundingClientRect();
      const y = box.top + box.height / 2;
      await drag(picture(1).querySelector('img')!, box.left + box.width * 0.7, box.left + box.width * 0.7 - 220, y);
      await waitFor(() => expect(args.onLocationChange).toHaveBeenLastCalledWith(expect.objectContaining({ shot: 2 }), expect.anything()), { timeout: 4000 });
    } finally {
      document.documentElement.removeEventListener('touchmove', swallow, true);
    }
    const shown = picture(2);
    await waitFor(() => expect(shown.querySelector('[data-full-size] img')).not.toBeNull(), { timeout: 4000 });
    const full = shown.querySelector<HTMLElement>('[data-full-size]')!;
    await waitFor(() => expect(Math.abs(full.getBoundingClientRect().width - shown.getBoundingClientRect().width)).toBeLessThan(2), { timeout: 4000 });
    await expect(full.offsetWidth).toBeGreaterThan(shown.offsetWidth * 1.5);
  },
})`,...C.input.parameters?.docs?.source},description:{story:`On a phone the pictures of an open project can be dragged along with a finger, even when
something above the Showcase stops sideways touches before they reach it (a page that smooths its
scrolling with GSAP does, while the Showcase is up; here a listener on the document stands in for
it). And the picture in view is painted at the size it is seen at, not small and stretched, which
is what blurred it on iPhones.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    fill: 'container',
    location: { project: LEGACY_SHOWCASE.projects[0].id, shot: 1, overlay: null },
    onLocationChange: fn(),
    outside: { animateIn: false, coverRect: () => null, onClosed: fn() },
  },
  decorators: [phone],
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    const first = LEGACY_SHOWCASE.projects[0];
    const list = await canvas.findByRole('region', { name: \`\${first.name}: every picture\` }, { timeout: 4000 });
    await waitFor(() => expect(list).toHaveAttribute('data-in'), { timeout: 4000 });
    await waitFor(() => expect(getComputedStyle(list).opacity).toBe('1'), { timeout: 2000 });
    // No title over the pictures: the list is only named, for screen readers.
    await expect(within(list).queryByRole('heading')).toBeNull();
    // Every picture is there, each described, one under the other across the width.
    const pictures = [...list.querySelectorAll<HTMLElement>('img, video')];
    await expect(pictures).toHaveLength(first.shots.length);
    for (const picture of list.querySelectorAll('img')) await expect(picture.alt.length).toBeGreaterThan(3);
    const box = (i: number) => pictures[i].getBoundingClientRect();
    await expect(box(1).top).toBeGreaterThanOrEqual(box(0).bottom);
    await expect(Math.abs(box(0).left - box(1).left)).toBeLessThan(1);
    await expect(box(0).width).toBeGreaterThan(list.getBoundingClientRect().width * 0.85);
    // The first picture is laid exactly where it landed when it flew out of the card (in the middle of
    // the screen), so the list comes up without a jump.
    const flown = canvasElement.querySelector<HTMLElement>(\`button[aria-label^="\${first.name}, picture 1 of "]\`)!.getBoundingClientRect();
    await expect(Math.abs(box(0).top - flown.top)).toBeLessThan(1.5);
    await expect(Math.abs(box(0).left - flown.left)).toBeLessThan(1.5);
    await expect(Math.abs(box(0).width - flown.width)).toBeLessThan(1.5);
    await expect(Math.abs(box(0).height - flown.height)).toBeLessThan(1.5);
    // The pictures fly out of the card down the screen, not sideways: each stands under the list's
    // own picture, one below the other, so they open top down and fold back bottom up.
    const under = (n: number) => canvasElement.querySelector<HTMLElement>(\`button[aria-label^="\${first.name}, picture \${n} of "]\`)!.getBoundingClientRect();
    await waitFor(() => expect(Math.abs(under(2).top - box(1).top)).toBeLessThan(1.5), { timeout: 3000 });
    await expect(Math.abs(under(2).left - under(1).left)).toBeLessThan(1.5);
    await expect(under(2).top).toBeGreaterThan(under(1).bottom);
    await expect(Math.abs(under(3).top - box(2).top)).toBeLessThan(1.5);
    // It scrolls up and down, and nowhere else.
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
    await expect(getComputedStyle(list).overflowY).toBe('auto');
    list.scrollTo(0, 400);
    await waitFor(() => expect(list.scrollTop).toBeGreaterThan(300));
    // The pictures under the list keep step with its scroll, so they fold back from where it was left.
    await waitFor(() => expect(Math.abs(under(3).top - pictures[2].getBoundingClientRect().top)).toBeLessThan(1.5), { timeout: 2000 });
    // The pictures that flew out of the card lie under it, out of reach.
    await expect(canvasElement.querySelector(\`button[aria-label^="\${first.name}, picture 1 of "]\`)!.closest('[inert]')).not.toBeNull();
    // A white fade lies along the foot of the list, behind the X, and lets touches through.
    const fade = canvasElement.querySelector<HTMLElement>('[data-list-fade]')!;
    await expect(getComputedStyle(fade).backgroundImage).toContain('linear-gradient');
    await expect(getComputedStyle(fade).pointerEvents).toBe('none');
    await expect(Math.abs(fade.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom)).toBeLessThan(1);
    // The close button: a solid X in the bottom right corner.
    const close = canvas.getByRole('button', { name: \`Close \${first.name}\` });
    const frame = canvasElement.querySelector<HTMLElement>('.relative.mx-auto')!.getBoundingClientRect();
    const at = close.getBoundingClientRect();
    await expect(frame.right - at.right).toBeLessThan(40);
    await expect(frame.right - at.right).toBeGreaterThan(8);
    await expect(frame.bottom - at.bottom).toBeLessThan(60);
    await expect(at.width).toBeGreaterThanOrEqual(48);
    await expect(fade.getBoundingClientRect().top).toBeLessThan(at.top);
    await userEvent.click(close);
    await waitFor(() => expect(args.onLocationChange).toHaveBeenLastCalledWith(expect.objectContaining({ project: null }), expect.anything()), { timeout: 4000 });
  },
})`,...w.input.parameters?.docs?.source},description:{story:`Over a page, on a phone, an open project is a list: every picture, one under the other across
the width, scrolled up and down like any page, with no title over them. It comes up with the first
picture where it landed when it flew out of the card, so nothing jumps. The way out is a solid X in
the bottom right corner, by the thumb. (From Justin testing on his phone, Dec 3 2026.)`,...w.input.parameters?.docs?.description}}}})))()}E();export{b as DeepLinkOnPhone,C as DragOnPhone,_ as HomeOnPhone,w as ListAndCloseOverAPageOnPhone,v as ProjectOnPhone,y as ResumeOnPhone,T as __namedExportsOrder};