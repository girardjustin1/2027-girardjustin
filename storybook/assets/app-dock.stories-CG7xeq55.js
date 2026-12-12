import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{n as o,t as s}from"./app-dock-B7xnRwDq.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),o(),c=t(),r(),{expect:l,waitFor:u}=__STORYBOOK_MODULE_TEST__,d=a.meta({title:`Shared Parts/App Dock`,component:s,parameters:{layout:`fullscreen`},args:{theme:`dark`,position:`bottom`,baseItemSize:56,magnification:84,running:!0,linkOut:!1},argTypes:{theme:{control:`inline-radio`,options:[`dark`,`light`]},position:{control:`inline-radio`,options:[`bottom`,`top`,`left`,`right`]},baseItemSize:{control:{type:`range`,min:32,max:96,step:2}},magnification:{control:{type:`range`,min:32,max:140,step:2}}},decorators:[(e,{args:t})=>(0,c.jsx)(`div`,{className:t.theme===`light`?`h-[420px] w-full bg-[radial-gradient(120%_120%_at_20%_0%,#e0ecff_0%,#f6e7ff_45%,#ffffff_100%)]`:`h-[420px] w-full bg-[radial-gradient(120%_120%_at_20%_0%,#1d3b8a_0%,#3a1550_45%,#0b0b12_100%)]`,children:(0,c.jsx)(e,{})})]}),f=d.story(),p=d.story({args:{theme:`light`}}),m=d.story({args:{badges:{slack:3,linear:12,granola:1}}}),h=d.story({args:{position:`left`}}),g=d.story({args:{scrollWave:!0,baseItemSize:56,magnification:130,distance:220,running:!1},decorators:[e=>(0,c.jsxs)(`div`,{className:`dark bg-background`,children:[(0,c.jsx)(`div`,{className:`h-[110vh]`}),(0,c.jsx)(`div`,{className:`relative mx-auto h-[240px] max-w-[900px]`,children:(0,c.jsx)(e,{})}),(0,c.jsx)(`div`,{className:`h-[110vh]`})]})],play:async({canvasElement:e})=>{let t=e.querySelector(`[role="toolbar"]`),n=()=>[...t.querySelectorAll(`[aria-label]`)];await u(()=>l(n().length).toBeGreaterThan(5));let r=n()[0].getBoundingClientRect().width;window.scrollTo(0,window.scrollY+t.getBoundingClientRect().top-window.innerHeight*.55),await u(()=>l(t.querySelectorAll(`[data-swell]`)).toHaveLength(1)),await u(()=>l(Math.max(...n().map(e=>e.getBoundingClientRect().width))).toBeGreaterThan(r*1.5),{timeout:3e3}),await new Promise(e=>setTimeout(e,1500)),await l(t.querySelectorAll(`[data-swell]`)).toHaveLength(1),window.scrollTo(0,document.documentElement.scrollHeight),await u(()=>l(t.querySelectorAll(`[data-swell]`)).toHaveLength(0),{timeout:3e3}),await u(()=>l(Math.max(...n().map(e=>e.getBoundingClientRect().width))).toBeLessThan(r*1.05),{timeout:4e3})}}),_=d.story({args:g.input.args,decorators:g.input.decorators,play:async({canvasElement:e})=>{let t=e.querySelector(`[role="toolbar"]`),n=()=>[...t.querySelectorAll(`[aria-label]`)];await u(()=>l(n().length).toBeGreaterThan(5));let r=n().map(e=>e.getAttribute(`aria-label`));window.scrollTo(0,window.scrollY+t.getBoundingClientRect().top-window.innerHeight*.3);let i=[],a=performance.now();for(;performance.now()-a<3600;){let e=t.querySelector(`[data-swell]`)?.getAttribute(`aria-label`)??null;e&&i[i.length-1]!==e&&i.push(e),await new Promise(e=>setTimeout(e,40))}await l(i[0]).toBe(r[0]),await l(i.length).toBeGreaterThanOrEqual(5),await l(i).toEqual(r.slice(0,i.length)),await l(i.length).toBeLessThanOrEqual(10)}}),v=d.story({args:{autoHide:!0},parameters:{docs:{description:{story:`Hidden until the pointer nears the bottom edge, like macOS.`}}}}),y=350,b=Math.round(y*.8/11.1),x=d.story({args:{baseItemSize:b,magnification:Math.round(b*2.5),distance:b*3.2,running:!1,labelSize:13},decorators:[e=>(0,c.jsx)(`div`,{className:`dark mx-auto w-[390px] bg-[#0d0d0f] px-5 pt-10 pb-6`,children:(0,c.jsx)(`div`,{className:`relative mx-auto`,style:{width:y,height:Math.round(b*2.5)+56},children:(0,c.jsx)(e,{})})})],play:async({canvasElement:e})=>{let t=e.querySelector(`[role="toolbar"]`),n=[...t.querySelectorAll(`button`)];await l(n.length).toBeGreaterThan(5);let r=n[2].getBoundingClientRect(),i=()=>t.dispatchEvent(new PointerEvent(`pointermove`,{clientX:r.left+r.width/2,clientY:r.top+r.height/2,bubbles:!0}));i(),await new Promise(e=>setTimeout(e,100)),i(),await u(()=>l(n[2].getBoundingClientRect().width).toBeGreaterThan(50)),await u(()=>l(n[1].getBoundingClientRect().width).toBeGreaterThan(b*1.3)),await l(n[6].getBoundingClientRect().width).toBeLessThan(b*1.1);let a=e=>e.querySelector(`span[aria-hidden="true"]`);n[2].dispatchEvent(new PointerEvent(`pointerdown`,{pointerType:`touch`,bubbles:!0})),await u(()=>l(getComputedStyle(a(n[2])).opacity).toBe(`1`)),await l(a(n[2]).textContent).toBe(n[2].getAttribute(`aria-label`)),await l(a(n[2]).getBoundingClientRect().bottom).toBeLessThanOrEqual(n[2].getBoundingClientRect().top+1),document.body.dispatchEvent(new PointerEvent(`pointerdown`,{pointerType:`touch`,bubbles:!0})),await u(()=>l(getComputedStyle(a(n[2])).opacity).toBe(`0`))}}),S=[`Dark`,`Light`,`WithBadges`,`LeftSide`,`FollowsTheScroll`,`NamesStayUpWhenScrolledFast`,`AutoHide`,`OnAPhone`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story()`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({ args: { theme: 'light' } })`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { badges: { slack: 3, linear: 12, granola: 1 } },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({ args: { position: 'left' } })`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { scrollWave: true, baseItemSize: 56, magnification: 130, distance: 220, running: false },
  decorators: [
    (Story) => (
      <div className="dark bg-background">
        <div className="h-[110vh]" />
        <div className="relative mx-auto h-[240px] max-w-[900px]">
          <Story />
        </div>
        <div className="h-[110vh]" />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const dock = canvasElement.querySelector<HTMLElement>('[role="toolbar"]')!;
    const icons = () => [...dock.querySelectorAll<HTMLElement>('[aria-label]')];
    await waitFor(() => expect(icons().length).toBeGreaterThan(5));
    const rest = icons()[0].getBoundingClientRect().width;
    // Scrolled so that the dock is on its way up the window: one icon is marked and swollen.
    window.scrollTo(0, window.scrollY + dock.getBoundingClientRect().top - window.innerHeight * 0.55);
    await waitFor(() => expect(dock.querySelectorAll('[data-swell]')).toHaveLength(1));
    await waitFor(() => expect(Math.max(...icons().map((icon) => icon.getBoundingClientRect().width))).toBeGreaterThan(rest * 1.5), { timeout: 3000 });
    // The scrolling over, the dock still in view: the icon stays swollen, its name up.
    await new Promise((done) => setTimeout(done, 1500));
    await expect(dock.querySelectorAll('[data-swell]')).toHaveLength(1);
    // Scrolled out of the window, it settles: nothing marked, every icon back to its size.
    window.scrollTo(0, document.documentElement.scrollHeight);
    await waitFor(() => expect(dock.querySelectorAll('[data-swell]')).toHaveLength(0), { timeout: 3000 });
    await waitFor(() => expect(Math.max(...icons().map((icon) => icon.getBoundingClientRect().width))).toBeLessThan(rest * 1.05), { timeout: 4000 });
  },
})`,...g.input.parameters?.docs?.source},description:{story:`With \`scrollWave\`, a swell runs along the dock as the page scrolls it up the window, each icon
showing its name as it peaks. When the scrolling stops with the dock in view, the icon it has
reached stays swollen with its name up; the dock settles once it has left the window.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: FollowsTheScroll.input.args,
  decorators: FollowsTheScroll.input.decorators,
  play: async ({ canvasElement }) => {
    const dock = canvasElement.querySelector<HTMLElement>('[role="toolbar"]')!;
    const icons = () => [...dock.querySelectorAll<HTMLElement>('[aria-label]')];
    await waitFor(() => expect(icons().length).toBeGreaterThan(5));
    const names = icons().map((icon) => icon.getAttribute('aria-label'));
    // One jump, from the dock below the window to the dock most of the way up it.
    window.scrollTo(0, window.scrollY + dock.getBoundingClientRect().top - window.innerHeight * 0.3);
    const seen: (string | null)[] = [];
    const began = performance.now();
    while (performance.now() - began < 3600) {
      const marked = dock.querySelector('[data-swell]')?.getAttribute('aria-label') ?? null;
      if (marked && seen[seen.length - 1] !== marked) seen.push(marked);
      await new Promise((done) => setTimeout(done, 40));
    }
    // It began at the first icon and went through them in order, one at a time.
    await expect(seen[0]).toBe(names[0]);
    await expect(seen.length).toBeGreaterThanOrEqual(5);
    await expect(seen).toEqual(names.slice(0, seen.length));
    // Two and a half a second at most: in 3.6 seconds it cannot have named more than ten.
    await expect(seen.length).toBeLessThanOrEqual(10);
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Scrolled past in one go, the swell does not jump to where the scroll has got to: it follows at a
few icons a second from the end it came in by, so each name stays up long enough to read.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { autoHide: true },
  parameters: {
    docs: { description: { story: 'Hidden until the pointer nears the bottom edge, like macOS.' } },
  },
})`,...v.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { baseItemSize: PHONE_BASE, magnification: Math.round(PHONE_BASE * 2.5), distance: PHONE_BASE * 3.2, running: false, labelSize: 13 },
  decorators: [
    (Story) => (
      <div className="dark mx-auto w-[390px] bg-[#0d0d0f] px-5 pt-10 pb-6">
        <div className="relative mx-auto" style={{ width: PHONE_BOX, height: Math.round(PHONE_BASE * 2.5) + 56 }}>
          <Story />
        </div>
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('[role="toolbar"]')!;
    const icons = [...root.querySelectorAll<HTMLElement>('button')];
    await expect(icons.length).toBeGreaterThan(5);
    // A finger on the third icon: the first move wakes the dock, the next one swells it.
    const at = icons[2].getBoundingClientRect();
    const touch = () => root.dispatchEvent(new PointerEvent('pointermove', { clientX: at.left + at.width / 2, clientY: at.top + at.height / 2, bubbles: true }));
    touch();
    await new Promise((done) => setTimeout(done, 100));
    touch();
    // The tapped icon grows well past its neighbours, and they grow past the rest.
    await waitFor(() => expect(icons[2].getBoundingClientRect().width).toBeGreaterThan(PHONE_BASE * 2));
    await waitFor(() => expect(icons[1].getBoundingClientRect().width).toBeGreaterThan(PHONE_BASE * 1.3));
    await expect(icons[6].getBoundingClientRect().width).toBeLessThan(PHONE_BASE * 1.1);
    // A finger on the icon shows its name above it; a touch anywhere else puts it away.
    const name = (icon: HTMLElement) => icon.querySelector<HTMLElement>('span[aria-hidden="true"]')!;
    icons[2].dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }));
    await waitFor(() => expect(getComputedStyle(name(icons[2])).opacity).toBe('1'));
    await expect(name(icons[2]).textContent).toBe(icons[2].getAttribute('aria-label'));
    await expect(name(icons[2]).getBoundingClientRect().bottom).toBeLessThanOrEqual(icons[2].getBoundingClientRect().top + 1);
    document.body.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }));
    await waitFor(() => expect(getComputedStyle(name(icons[2])).opacity).toBe('0'));
  },
})`,...x.input.parameters?.docs?.source}}}})))()}C();export{v as AutoHide,f as Dark,g as FollowsTheScroll,h as LeftSide,p as Light,_ as NamesStayUpWhenScrolledFast,x as OnAPhone,m as WithBadges,S as __namedExportsOrder};