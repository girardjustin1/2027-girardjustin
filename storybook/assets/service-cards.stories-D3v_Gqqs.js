import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,t as s}from"./hairline-figure-B0y57UWy.js";import{n as c,o as l}from"./landing-B2Gr9tBk.js";import{i as u,n as d,r as f,t as p}from"./service-cards-kDoklbM0.js";var m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),o(),l(),u(),d(),m=t(),r(),{expect:h,waitFor:g,within:_}=__STORYBOOK_MODULE_TEST__,v=a.meta({title:`Landing Page/What I Do`,component:p,parameters:{layout:`fullscreen`},args:{title:c.design.title,intro:c.design.intro,label:c.design.label,statement:c.design.statement,items:c.design.items,renderArt:e=>{let t=c.design.items[e].figure;return t?(0,m.jsx)(s,{figure:t,accent:!0,tone:`bright`,className:`h-full w-auto max-w-full`}):null}},decorators:[e=>(0,m.jsx)(`div`,{className:`bg-background py-10 font-sans text-foreground`,children:(0,m.jsx)(e,{})})]}),y=v.story({play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`heading`,{level:2,name:`What I do`});await h(n).toBeVisible();let r=e.getByText(/^I work with founders and product teams as a design partner/),i=e.getByText(`End-to-end product designer`),a=t.querySelector(`[data-pluck-line]`),o=t.querySelector(`[data-cascade]`);await h(o.textContent).toMatch(/^I'd rather start from a goal than a list of screens\./);let s=[n,r,i,a,o].map(e=>e.getBoundingClientRect().top);await h([...s].sort((e,t)=>e-t)).toEqual(s),await h(a.getBoundingClientRect().height).toBeGreaterThan(150);let c=_(e.getByRole(`list`)).getAllByRole(`listitem`);await h(c).toHaveLength(6),await h(c.map(e=>_(e).getByRole(`heading`,{level:3}).textContent)).toEqual([`Strategy and product`,`Design systems`,`Prototypes and apps`,`Web and mobile`,`Design operations`,`SEO and research`]),await g(()=>h(c[0].getBoundingClientRect().width).toBeGreaterThan(0));let l=e=>c[e].getBoundingClientRect();await h(l(1).left).toBeGreaterThan(l(0).right-1),await h(l(1).top).toBeGreaterThan(l(0).top+20),await h(l(2).top).toBeGreaterThan(l(0).bottom-1),await h(Math.abs(l(2).left-l(0).left)).toBeLessThan(1);for(let e of c)await h(_(e).getByRole(`link`)).toHaveAttribute(`href`,h.stringMatching(/^#\/(showcase|work)\//)),await h(e.querySelector(`svg`)).not.toBeNull();let u=t.querySelector(`section`);await h(u).toHaveClass(`dark`)}}),b=v.story({decorators:[e=>(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`div`,{className:`h-[120vh]`}),(0,m.jsx)(e,{}),(0,m.jsx)(`div`,{className:`h-[60vh]`})]})],play:async({canvas:e})=>{let t=_(e.getByRole(`list`)).getAllByRole(`listitem`);await g(()=>h(t[0].getBoundingClientRect().width).toBeGreaterThan(0)),await h(t[0]).not.toHaveAttribute(`data-in`),await document.fonts.ready,await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));let n=t[0].offsetHeight,r=t[0].querySelector(`[data-art]`),i=()=>[...r.querySelectorAll(`[data-draw="trace"]`)],a=()=>{let e=i();return{hidden:e.filter(e=>e.style.visibility===`hidden`).length,part:e.filter(e=>e.style.visibility!==`hidden`&&e.style.strokeDasharray===`1`).length,done:e.filter(e=>e.style.strokeDasharray===``).length,all:e.length}};await g(()=>h(i().length).toBeGreaterThan(5)),await h(a().hidden).toBe(a().all),window.scrollTo(0,window.scrollY+r.getBoundingClientRect().top-window.innerHeight*.7),await g(()=>h(t[0]).toHaveAttribute(`data-in`)),await g(()=>{let e=a();h(e.part+e.done).toBeGreaterThan(0),h(e.done).toBeLessThan(e.all)}),window.scrollTo(0,window.scrollY+r.getBoundingClientRect().top-window.innerHeight*.3),await g(()=>h(a().done).toBe(a().all)),await g(()=>h(Number(getComputedStyle(t[0]).opacity)).toBeGreaterThan(.99),{timeout:3e3}),await h(t[0].offsetHeight).toBe(n),t[0].dispatchEvent(new PointerEvent(`pointerover`,{bubbles:!0,pointerType:`mouse`})),await h(a().done).toBe(a().all),window.scrollTo(0,0),await g(()=>h(a().hidden).toBe(a().all))}}),x=v.story({render:()=>(0,m.jsx)(`div`,{className:`dark flex justify-center bg-background p-16 text-foreground`,children:(0,m.jsx)(f,{className:`h-[360px]`})}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-pluck-line]`),n=t.querySelector(`path`);await g(()=>h(n.getAttribute(`d`)).toMatch(/^M0\.00 0\.0L0\.00 /));let r=()=>Math.max(...[...n.getAttribute(`d`).matchAll(/[ML](-?[\d.]+) /g)].map(e=>Math.abs(Number(e[1])))),i=t.getBoundingClientRect(),a=e=>t.dispatchEvent(new PointerEvent(`pointermove`,{bubbles:!0,pointerType:`mouse`,clientX:i.left+i.width/2+e,clientY:i.top+i.height*.5}));await h(r()).toBe(0),a(-10),a(14),await g(()=>h(r()).toBeCloseTo(14,0));let o=new Set,s=new MutationObserver(()=>o.add(n.getAttribute(`d`)));s.observe(n,{attributes:!0,attributeFilter:[`d`]}),a(60),await g(()=>h(o.size).toBeGreaterThanOrEqual(3),{timeout:3e3}),await h(r()).toBeLessThanOrEqual(26.5),await g(()=>h(r()).toBe(0),{timeout:5e3}),s.disconnect();let c=[...o].map(e=>Math.max(...[...e.matchAll(/[ML](-?[\d.]+) /g)].map(e=>Math.abs(Number(e[1])))));await h(c.at(-2)).toBeLessThan(2)}}),S=v.story({play:async({canvasElement:e})=>{let t=e.querySelector(`[data-pluck-line]`),n=e.querySelector(`[data-cascade]`),r=[...n.querySelectorAll(`:scope > span`)];await h(n.textContent).toBe(c.design.statement),await h(r.length).toBe(c.design.statement.split(/\s+/).length),t.scrollIntoView({block:`center`}),await g(()=>h(t).toHaveAttribute(`data-in`),{timeout:3e3}),await g(()=>h(getComputedStyle(t.querySelector(`svg`)).clipPath).toMatch(/^inset\(0px -200px( 0px)?\)?/),{timeout:4e3}),n.scrollIntoView({block:`center`}),await g(()=>h(n).toHaveAttribute(`data-in`),{timeout:3e3});let i=r.map(e=>parseFloat(getComputedStyle(e).transitionDelay));await h(i.every((e,t)=>t===0||e>i[t-1])).toBe(!0),await g(()=>h(getComputedStyle(r[r.length-1]).opacity).toBe(`1`),{timeout:6e3})}}),C=v.story({args:{intro:void 0,label:void 0,statement:void 0,renderArt:void 0},play:async({canvas:e})=>{let t=_(e.getByRole(`list`)).getAllByRole(`listitem`);await h(t[0].querySelector(`svg`)).toBeNull(),await g(()=>h(t[0].getBoundingClientRect().height).toBeGreaterThan(300)),await h(e.queryByText(`End-to-end product designer`)).toBeNull()}}),w=v.story({args:{children:(0,m.jsx)(`p`,{className:`mt-16 text-center text-foreground/60`,children:`Closing block`})},play:async({canvas:e})=>{let t=_(e.getByRole(`list`)).getAllByRole(`listitem`);await g(()=>h(t[5].getBoundingClientRect().width).toBeGreaterThan(0)),await h(e.getByText(`Closing block`).getBoundingClientRect().top).toBeGreaterThan(t[5].getBoundingClientRect().bottom-1)}}),T=v.story({decorators:[e=>(0,m.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border`,children:(0,m.jsx)(e,{})})],play:async({canvas:e})=>{let t=_(e.getByRole(`list`)).getAllByRole(`listitem`);await g(()=>h(t[0].getBoundingClientRect().width).toBeGreaterThan(0)),await h(t[1].getBoundingClientRect().top).toBeGreaterThan(t[0].getBoundingClientRect().bottom-1)}}),E=[`Default`,`CardsFadeUp`,`TheLineRings`,`LineDrawsAndStatementCascades`,`BareHeadNoPictures`,`WithAClosingBlock`,`OnPhone`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 2, name: 'What I do' });
    await expect(title).toBeVisible();
    // Under the title, in this order: the sentence, the pill, the line, the statement.
    const intro = canvas.getByText(/^I work with founders and product teams as a design partner/);
    const pill = canvas.getByText('End-to-end product designer');
    const line = canvasElement.querySelector<HTMLElement>('[data-pluck-line]')!;
    // The statement's words are separate elements (they fade in one by one); together they read as written.
    const statement = canvasElement.querySelector<HTMLElement>('[data-cascade]')!;
    await expect(statement.textContent).toMatch(/^I'd rather start from a goal than a list of screens\\./);
    const tops = [title, intro, pill, line, statement].map((el) => el.getBoundingClientRect().top);
    await expect([...tops].sort((a, b) => a - b)).toEqual(tops);
    await expect(line.getBoundingClientRect().height).toBeGreaterThan(150);
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards).toHaveLength(6);
    await expect(cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).toEqual([
      'Strategy and product',
      'Design systems',
      'Prototypes and apps',
      'Web and mobile',
      'Design operations',
      'SEO and research',
    ]);
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const box = (i: number) => cards[i].getBoundingClientRect();
    // Two across: the second card is beside the first and hangs lower; the third starts the next row.
    await expect(box(1).left).toBeGreaterThan(box(0).right - 1);
    await expect(box(1).top).toBeGreaterThan(box(0).top + 20);
    await expect(box(2).top).toBeGreaterThan(box(0).bottom - 1);
    await expect(Math.abs(box(2).left - box(0).left)).toBeLessThan(1);
    // Every card has a link to a case study and a picture.
    for (const card of cards) {
      await expect(within(card).getByRole('link')).toHaveAttribute('href', expect.stringMatching(/^#\\/(showcase|work)\\//));
      await expect(card.querySelector('svg')).not.toBeNull();
    }
    // The sheet is dark on the light page.
    const sheet = canvasElement.querySelector('section')!;
    await expect(sheet).toHaveClass('dark');
  },
})`,...y.input.parameters?.docs?.source},description:{story:`The head (title, sentence, pill, line, statement), then six cards, two across, the right-hand ones hanging lower.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div>
        <div className="h-[120vh]" />
        <Story />
        <div className="h-[60vh]" />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(cards[0]).not.toHaveAttribute('data-in');
    // Measured once the page's own typeface is in (the text sets differently in the stand-in face).
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const height = cards[0].offsetHeight;
    const art = cards[0].querySelector<HTMLElement>('[data-art]')!;
    const lines = () => [...art.querySelectorAll<SVGGeometryElement>('[data-draw="trace"]')];
    /** How many of the picture's lines are not begun, part drawn, and done. */
    const drawn = () => {
      const all = lines();
      return {
        hidden: all.filter((line) => line.style.visibility === 'hidden').length,
        part: all.filter((line) => line.style.visibility !== 'hidden' && line.style.strokeDasharray === '1').length,
        done: all.filter((line) => line.style.strokeDasharray === '').length,
        all: all.length,
      };
    };
    // Below the window: nothing of the picture is drawn.
    await waitFor(() => expect(lines().length).toBeGreaterThan(5));
    await expect(drawn().hidden).toBe(drawn().all);
    // On its way up the window: the card has arrived, and the picture is under way but not finished.
    window.scrollTo(0, window.scrollY + art.getBoundingClientRect().top - window.innerHeight * 0.7);
    await waitFor(() => expect(cards[0]).toHaveAttribute('data-in'));
    await waitFor(() => {
      const now = drawn();
      expect(now.part + now.done).toBeGreaterThan(0);
      expect(now.done).toBeLessThan(now.all);
    });
    // Well up the window: every line is drawn, and the picture is left as it was given.
    window.scrollTo(0, window.scrollY + art.getBoundingClientRect().top - window.innerHeight * 0.3);
    await waitFor(() => expect(drawn().done).toBe(drawn().all));
    await waitFor(() => expect(Number(getComputedStyle(cards[0]).opacity)).toBeGreaterThan(0.99), { timeout: 3000 });
    // Its size in the layout has not changed: nothing below it moved.
    await expect(cards[0].offsetHeight).toBe(height);
    // A pointer coming onto the card changes nothing.
    cards[0].dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
    await expect(drawn().done).toBe(drawn().all);
    // Scrolled back up: the picture is taken apart again.
    window.scrollTo(0, 0);
    await waitFor(() => expect(drawn().hidden).toBe(drawn().all));
  },
})`,...b.input.parameters?.docs?.source},description:{story:`A card fades up once when it comes into view and takes up the same room before and after. Its
picture is drawn by the scroll: nothing of it shows below the window, it is part drawn on the way
up, whole near the top, and taken apart again when the page scrolls back.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <div className="dark flex justify-center bg-background p-16 text-foreground">
      <PluckLine className="h-[360px]" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const line = canvasElement.querySelector<HTMLElement>('[data-pluck-line]')!;
    const path = line.querySelector('path')!;
    await waitFor(() => expect(path.getAttribute('d')).toMatch(/^M0\\.00 0\\.0L0\\.00 /));
    /** How far the line stands off the middle at its widest (px). */
    const bend = () => Math.max(...[...path.getAttribute('d')!.matchAll(/[ML](-?[\\d.]+) /g)].map((m) => Math.abs(Number(m[1]))));
    const box = line.getBoundingClientRect();
    const move = (dx: number) =>
      line.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: box.left + box.width / 2 + dx, clientY: box.top + box.height * 0.5 }));
    // Straight at rest.
    await expect(bend()).toBe(0);
    // Caught: it follows the pointer.
    move(-10);
    move(14);
    await waitFor(() => expect(bend()).toBeCloseTo(14, 0));
    // Pulled past its reach, it slips free from as far as it would go and keeps moving on its own:
    // every shape it draws is noted. (How many there are depends on how fast the browser is drawing,
    // so the test does not look for one moment of the swing.)
    const shapes = new Set<string>();
    const watch = new MutationObserver(() => shapes.add(path.getAttribute('d')!));
    watch.observe(path, { attributes: true, attributeFilter: ['d'] });
    move(60);
    await waitFor(() => expect(shapes.size).toBeGreaterThanOrEqual(3), { timeout: 3000 });
    await expect(bend()).toBeLessThanOrEqual(26.5);
    // And it comes to rest, straight.
    await waitFor(() => expect(bend()).toBe(0), { timeout: 5000 });
    watch.disconnect();
    // On the way it swung smaller and smaller: the last shapes before rest are nearly straight.
    const sizes = [...shapes].map((d) => Math.max(...[...d.matchAll(/[ML](-?[\\d.]+) /g)].map((m) => Math.abs(Number(m[1])))));
    await expect(sizes.at(-2)!).toBeLessThan(2);
  },
})`,...x.input.parameters?.docs?.source},description:{story:`The line is a string. A pointer over it catches it and pulls it sideways; pulled past its reach
it slips free and rings, the swing dying away until it is straight again.`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const line = canvasElement.querySelector<HTMLElement>('[data-pluck-line]')!;
    const statement = canvasElement.querySelector<HTMLElement>('[data-cascade]')!;
    const words = [...statement.querySelectorAll<HTMLElement>(':scope > span')];
    // Every word of the statement is there, in order, as real text.
    await expect(statement.textContent).toBe(LANDING.design.statement);
    await expect(words.length).toBe(LANDING.design.statement!.split(/\\s+/).length);
    line.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(line).toHaveAttribute('data-in'), { timeout: 3000 });
    // Drawn in: the whole height of the line is uncovered.
    await waitFor(() => expect(getComputedStyle(line.querySelector('svg')!).clipPath).toMatch(/^inset\\(0px -200px( 0px)?\\)?/), { timeout: 4000 });
    statement.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(statement).toHaveAttribute('data-in'), { timeout: 3000 });
    // The words come one after the other: each starts later than the one before, and the last arrives.
    const delays = words.map((word) => parseFloat(getComputedStyle(word).transitionDelay));
    await expect(delays.every((delay, i) => i === 0 || delay > delays[i - 1])).toBe(true);
    await waitFor(() => expect(getComputedStyle(words[words.length - 1]).opacity).toBe('1'), { timeout: 6000 });
  },
})`,...S.input.parameters?.docs?.source},description:{story:`The line draws itself in from the top when it comes into view, and the statement under it fades
in word by word. Both happen once.`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { intro: undefined, label: undefined, statement: undefined, renderArt: undefined },
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards[0].querySelector('svg')).toBeNull();
    await waitFor(() => expect(cards[0].getBoundingClientRect().height).toBeGreaterThan(300));
    await expect(canvas.queryByText('End-to-end product designer')).toBeNull();
  },
})`,...C.input.parameters?.docs?.source},description:{story:`Without the sentence, pill and statement, and without pictures: the line stays, and the room for pictures is kept.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { children: <p className="mt-16 text-center text-foreground/60">Closing block</p> },
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await waitFor(() => expect(cards[5].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(canvas.getByText('Closing block').getBoundingClientRect().top).toBeGreaterThan(cards[5].getBoundingClientRect().bottom - 1);
  },
})`,...w.input.parameters?.docs?.source},description:{story:`Whatever is given as children closes the sheet, under the cards (the landing page puts the tools dock there).`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(cards[1].getBoundingClientRect().top).toBeGreaterThan(cards[0].getBoundingClientRect().bottom - 1);
  },
})`,...T.input.parameters?.docs?.source},description:{story:`Phone width (390px): one card across, in order (the cards follow the section's own width).`,...T.input.parameters?.docs?.description}}}})))()}D();export{C as BareHeadNoPictures,b as CardsFadeUp,y as Default,S as LineDrawsAndStatementCascades,T as OnPhone,x as TheLineRings,w as WithAClosingBlock,E as __namedExportsOrder};