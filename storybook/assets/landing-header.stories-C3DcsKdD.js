import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{o,r as s}from"./justin-about-FqD6hx1x.js";import{n as c,o as l}from"./landing-B2Gr9tBk.js";import{n as u,t as d}from"./landing-header-Dcnp65GX.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),i(),o(),l(),u(),f=t(),r(),{expect:p,waitFor:m}=__STORYBOOK_MODULE_TEST__,h=(0,f.jsx)(`div`,{className:`size-full rounded-full bg-[var(--color-brand)]`}),g=async e=>{let t=e.querySelector(`[data-cursor-home]`),n=t.parentElement;await m(()=>p(parseFloat(getComputedStyle(n).fontSize)).toBeGreaterThan(120),{timeout:5e3}),await m(()=>{p(getComputedStyle(n).transform).toBe(`none`),p(t).not.toHaveAttribute(`data-cursor-wait`)},{timeout:8e3});let r=document.createElement(`span`);r.style.cssText=`display: inline-block; width: 0; height: 0; vertical-align: baseline;`,n.append(r);let i=r.getBoundingClientRect().bottom;r.remove();let a=t.getBoundingClientRect();return{below:a.bottom-i,height:a.height}},_=a.meta({title:`Landing Page/Header`,component:d,parameters:{layout:`fullscreen`},args:c.header,decorators:[e=>(0,f.jsx)(`div`,{className:`bg-background font-sans text-foreground`,children:(0,f.jsx)(e,{})})]}),v=_.story({play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`heading`,{level:1,name:`Product Designer`});await m(()=>p(parseFloat(getComputedStyle(n).fontSize)).toBeGreaterThan(120));let r=[...n.querySelectorAll(`:scope > span:not(.invisible) > span`)];await m(()=>{let e=Math.max(...r.map(e=>e.getBoundingClientRect().width));p(Math.abs(e-n.clientWidth)).toBeLessThan(8)},{timeout:8e3}),await p(e.getByRole(`img`,{name:c.header.photo.alt})).toBeVisible(),await p(t.querySelectorAll(`header nav a`)).toHaveLength(3);let i=t.querySelector(`[data-cursor-home]`);await p(i.querySelector(`canvas`)).toHaveAttribute(`aria-label`,`Circle bot, working`),await p(i).toHaveAttribute(`data-cursor-home`,`avatar`),await p(i.getBoundingClientRect().right).toBeLessThanOrEqual(n.getBoundingClientRect().right+1);let a=t.querySelector(`[data-header-line]`);await p(a).toHaveTextContent(`Design systems, built as working code.`),await p(a.getBoundingClientRect().top).toBeGreaterThanOrEqual(n.getBoundingClientRect().bottom-1)}}),y=_.story({args:{reveal:`cipher`},play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`heading`,{level:1,name:`Product Designer`}),r=t.querySelector(`[data-cursor-home]`);await p(r).toHaveAttribute(`data-cursor-wait`),await p(getComputedStyle(r).opacity).toBe(`0`),await m(()=>p(r).not.toHaveAttribute(`data-cursor-wait`),{timeout:8e3});let i=[...n.querySelectorAll(`[data-cipher] [data-face]`)];await p(i.map(e=>e.textContent).join(``)).toBe(`PRODUCTDESIGNER`);let a=[...n.querySelectorAll(`[data-cipher] [data-face]`)];await p(a.map(e=>e.textContent).join(``)).toBe(`PRODUCTDESIGNER`),await m(()=>p(a.every(e=>getComputedStyle(e).opacity===`1`)).toBe(!0),{timeout:5e3}),await m(()=>p(Number(getComputedStyle(r).opacity)).toBeGreaterThan(.99))}}),b=_.story({args:{reveal:`rise`},play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`heading`,{level:1,name:`Product Designer`}),r=t.querySelector(`[data-cursor-home]`);await p(n.querySelector(`[data-cipher]`)).toBeNull(),await m(()=>{p(getComputedStyle(r.parentElement).transform).toBe(`none`),p(r).not.toHaveAttribute(`data-cursor-wait`)},{timeout:8e3})}}),x=_.story({args:{stop:void 0,stopSize:void 0},play:async({canvasElement:e})=>{let t=e.querySelector(`[data-cursor-home]`);await p(t.querySelector(`canvas`)).toBeNull(),await p(getComputedStyle(t).borderRadius).not.toBe(`0px`)}}),S=_.story({args:{stop:h,stopDrop:0},argTypes:{stop:{control:!1}},play:async({canvasElement:e})=>{let{below:t,height:n}=await g(e);await p(n).toBeGreaterThan(20),await p(Math.abs(t)).toBeLessThanOrEqual(1)}}),C=_.story({args:{stop:h,stopDrop:.05},argTypes:{stop:{control:!1}},play:async({canvasElement:e})=>{let{below:t,height:n}=await g(e);await p(n).toBeGreaterThan(20),await p(Math.abs(t-.05*n)).toBeLessThanOrEqual(1)}}),w=_.story({args:{headline:`Design Technologist`}}),T=_.story({args:{headline:`Designer Who Builds`}}),E=_.story({decorators:[e=>(0,f.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border`,children:(0,f.jsx)(e,{})})]}),D=_.story({args:{bar:!1},play:async({canvas:e})=>{await p(e.queryByRole(`navigation`)).toBeNull();let t=e.getAllByRole(`list`)[0];await p(t.getBoundingClientRect().top).toBeGreaterThan(60),await p(e.getByRole(`heading`,{level:1,name:`Product Designer`})).toBeInTheDocument()}}),O=_.story({play:async({canvas:e,canvasElement:t,args:n})=>{await p(t.querySelector(`[data-photo-fan]`)).toBeNull(),await p(e.getByRole(`img`,{name:n.photo.alt})).toBeVisible(),await p(e.getByText(n.caption)).toBeVisible(),await p(e.getByText(n.statement.text)).toBeVisible();let r=e.getByText(`Hey, I'm Justin`).querySelector(`[data-waving-hand]`);await p(r).toHaveAttribute(`aria-hidden`,`true`),await p(getComputedStyle(r).animationName).toBe(`wave`),await p(e.getByRole(`link`,{name:`View Work`})).toHaveAttribute(`href`,`#/work`),await p(e.getByRole(`link`,{name:`About Me`})).toHaveAttribute(`href`,`#/about`),await p(e.queryByRole(`link`,{name:`More about me`})).toBeNull()}}),k=_.story({args:{more:{label:`More about me`,href:`#/about`}},play:async({canvas:e,args:t})=>{let n=e.getByRole(`link`,{name:`More about me`});await p(n).toHaveAttribute(`href`,`#/about`),await p(n.closest(`p`)).toHaveTextContent(t.statement.text)}}),A=_.story({args:{photos:s,caption:`Girard Family 2026`},play:async({canvas:e,canvasElement:t})=>{await p(t.querySelectorAll(`[data-photo-fan] img`)).toHaveLength(s.length),await p(e.getByText(`Girard Family 2026`)).toBeVisible()}}),j=[`Default`,`Deciphers`,`Rises`,`PlainDot`,`StopOnTheBaseline`,`StopDropped`,`DesignTechnologist`,`ThreeWords`,`OnPhone`,`RoomForTheBar`,`PhotoStatementAndButtons`,`WithALinkAfterTheStatement`,`PhotosAsAFan`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 1, name: 'Product Designer' });
    await waitFor(() => expect(parseFloat(getComputedStyle(title).fontSize)).toBeGreaterThan(120));
    // The widest word reaches (almost exactly) from margin to margin, once the headline's font has
    // arrived and the headline has been fitted to it.
    const words = [...title.querySelectorAll<HTMLElement>(':scope > span:not(.invisible) > span')];
    await waitFor(
      () => {
        const widest = Math.max(...words.map((word) => word.getBoundingClientRect().width));
        expect(Math.abs(widest - title.clientWidth)).toBeLessThan(8);
      },
      { timeout: 8000 },
    );
    await expect(canvas.getByRole('img', { name: LANDING.header.photo!.alt })).toBeVisible();
    await expect(canvasElement.querySelectorAll('header nav a')).toHaveLength(3);
    // The avatar stands as the full stop, inside the margin. It is marked as the cursor dot's home, so
    // where the cursor follower is mounted (the prototype) the follower plays the avatar's part.
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    await expect(stop.querySelector('canvas')).toHaveAttribute('aria-label', 'Circle bot, working');
    await expect(stop).toHaveAttribute('data-cursor-home', 'avatar');
    await expect(stop.getBoundingClientRect().right).toBeLessThanOrEqual(title.getBoundingClientRect().right + 1);
    // Right under the headline, what he does in a phrase (Justin's yes, Dec 4 2026).
    const line = canvasElement.querySelector<HTMLElement>('[data-header-line]')!;
    await expect(line).toHaveTextContent('Design systems, built as working code.');
    await expect(line.getBoundingClientRect().top).toBeGreaterThanOrEqual(title.getBoundingClientRect().bottom - 1);
  },
})`,...v.input.parameters?.docs?.source},description:{story:`The headline fills the width whatever the window's size, one word per line, and deciphers itself
on load (the landing page's setting). Its full stop is the avatar Justin made with bot-avatars: a
black circle with a face, at work.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { reveal: 'cipher' },
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 1, name: 'Product Designer' });
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    // Before the last word begins the full stop waits, unseen.
    await expect(stop).toHaveAttribute('data-cursor-wait');
    await expect(getComputedStyle(stop).opacity).toBe('0');
    await waitFor(() => expect(stop).not.toHaveAttribute('data-cursor-wait'), { timeout: 8000 });
    // It is let go as soon as the last word is under way: by then both words are on the page.
    const early = [...title.querySelectorAll<HTMLElement>('[data-cipher] [data-face]')];
    await expect(early.map((face) => face.textContent).join('')).toBe('PRODUCTDESIGNER');
    // Every letter has settled into the word it belongs to, and none is still hidden.
    const faces = [...title.querySelectorAll<HTMLElement>('[data-cipher] [data-face]')];
    await expect(faces.map((face) => face.textContent).join('')).toBe('PRODUCTDESIGNER');
    await waitFor(() => expect(faces.every((face) => getComputedStyle(face).opacity === '1')).toBe(true), { timeout: 5000 });
    await waitFor(() => expect(Number(getComputedStyle(stop).opacity)).toBeGreaterThan(0.99));
  },
})`,...y.input.parameters?.docs?.source},description:{story:"Deciphering (`reveal: 'cipher'`): the words come in one after the other as a flicker of letters\nthat settles, and the full stop holds back (`data-cursor-wait`) only until the last word has begun:\nit comes out beside that word while its letters are still settling, so it is not long in coming.",...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { reveal: 'rise' },
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 1, name: 'Product Designer' });
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    // No letter is set up for deciphering.
    await expect(title.querySelector('[data-cipher]')).toBeNull();
    await waitFor(
      () => {
        expect(getComputedStyle(stop.parentElement!).transform).toBe('none');
        expect(stop).not.toHaveAttribute('data-cursor-wait');
      },
      { timeout: 8000 },
    );
  },
})`,...b.input.parameters?.docs?.source},description:{story:"Rising (`reveal: 'rise'`, the default): each word rises out of a mask, one after the other.",...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { stop: undefined, stopSize: undefined },
  play: async ({ canvasElement }) => {
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    await expect(stop.querySelector('canvas')).toBeNull();
    await expect(getComputedStyle(stop).borderRadius).not.toBe('0px');
  },
})`,...x.input.parameters?.docs?.source},description:{story:`Without something of its own, the full stop is a plain round black dot.`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { stop: ROUND_STOP, stopDrop: 0 },
  argTypes: { stop: { control: false } },
  play: async ({ canvasElement }) => {
    const { below, height } = await stopOnItsLine(canvasElement);
    await expect(height).toBeGreaterThan(20);
    await expect(Math.abs(below)).toBeLessThanOrEqual(1);
  },
})`,...S.input.parameters?.docs?.source},description:{story:`A full stop of one's own (here a round stand-in) is drawn in a box that stands on the baseline.`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { stop: ROUND_STOP, stopDrop: 0.05 },
  argTypes: { stop: { control: false } },
  play: async ({ canvasElement }) => {
    const { below, height } = await stopOnItsLine(canvasElement);
    await expect(height).toBeGreaterThan(20);
    await expect(Math.abs(below - 0.05 * height)).toBeLessThanOrEqual(1);
  },
})`,...C.input.parameters?.docs?.source},description:{story:"`stopDrop` hangs the box below the baseline by that share of its size, for a drawing that leaves\nroom under its figure (the avatar has 0.05, so its landed body stands on the line).",...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({ args: { headline: 'Design Technologist' } })`,...w.input.parameters?.docs?.source},description:{story:`Alternates the Copywriter Agent offered for the headline. Longer words set smaller, so each still fits.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({ args: { headline: 'Designer Who Builds' } })`,...T.input.parameters?.docs?.source},description:{story:`Three words make three lines.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
})`,...E.input.parameters?.docs?.source},description:{story:`Phone width (390px).`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { bar: false },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('navigation')).toBeNull();
    const facts = canvas.getAllByRole('list')[0];
    await expect(facts.getBoundingClientRect().top).toBeGreaterThan(60);
    await expect(canvas.getByRole('heading', { level: 1, name: 'Product Designer' })).toBeInTheDocument();
  },
})`,...D.input.parameters?.docs?.source},description:{story:"With a bar of its own standing over the page (`LandingNav`), the header leaves out its row of\nname and links and keeps the row's room, so the facts and the headline stay where they were.",...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement, args }) => {
    await expect(canvasElement.querySelector('[data-photo-fan]')).toBeNull();
    await expect(canvas.getByRole('img', { name: args.photo!.alt })).toBeVisible();
    await expect(canvas.getByText(args.caption!)).toBeVisible();
    await expect(canvas.getByText(args.statement!.text)).toBeVisible();
    // A greeting above the statement, with a hand that waves (an animation; the words carry the meaning).
    const greeting = canvas.getByText("Hey, I'm Justin");
    const hand = greeting.querySelector<SVGElement>('[data-waving-hand]')!;
    await expect(hand).toHaveAttribute('aria-hidden', 'true');
    await expect(getComputedStyle(hand).animationName).toBe('wave');
    await expect(canvas.getByRole('link', { name: 'View Work' })).toHaveAttribute('href', '#/work');
    await expect(canvas.getByRole('link', { name: 'About Me' })).toHaveAttribute('href', '#/about');
    await expect(canvas.queryByRole('link', { name: 'More about me' })).toBeNull();
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Under the headline: one photo with its caption, a greeting with a waving hand, a short statement, and two buttons: to the work and to About.`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { more: { label: 'More about me', href: '#/about' } },
  play: async ({ canvas, args }) => {
    const more = canvas.getByRole('link', { name: 'More about me' });
    await expect(more).toHaveAttribute('href', '#/about');
    await expect(more.closest('p')).toHaveTextContent(args.statement!.text);
  },
})`,...k.input.parameters?.docs?.source},description:{story:"A link can follow the statement, as part of its paragraph (`more`; not on the page now).",...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { photos: JUSTIN_FAMILY_PHOTOS, caption: 'Girard Family 2026' },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-photo-fan] img')).toHaveLength(JUSTIN_FAMILY_PHOTOS.length);
    await expect(canvas.getByText('Girard Family 2026')).toBeVisible();
  },
})`,...A.input.parameters?.docs?.source},description:{story:`Several photos: they are laid out as a fan of prints with one caption (not on the page now).`,...A.input.parameters?.docs?.description}}}})))()}M();export{y as Deciphers,v as Default,w as DesignTechnologist,E as OnPhone,O as PhotoStatementAndButtons,A as PhotosAsAFan,x as PlainDot,b as Rises,D as RoomForTheBar,C as StopDropped,S as StopOnTheBaseline,T as ThreeWords,k as WithALinkAfterTheStatement,j as __namedExportsOrder};