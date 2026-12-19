import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-0CB2prsV.js";import{n as o,s}from"./landing-CqJaJ7JA.js";import{n as c,t as l}from"./why-grid-BY3m--6h.js";var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),s(),c(),u=t(),r(),{expect:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=a.meta({title:`Landing Page/Why Grid`,component:l,parameters:{layout:`fullscreen`},args:o.why,decorators:[e=>(0,u.jsx)(`div`,{className:`bg-background font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),m=p.story({play:async({canvas:e,canvasElement:t})=>{await d(e.getByRole(`heading`,{name:`Why Justin`})).toBeInTheDocument(),await d(e.getAllByRole(`listitem`)).toHaveLength(5),await f(()=>d(t.querySelector(`section`)).toHaveAttribute(`data-in`)),await d(t.querySelector(`.tabular-nums`)).toBeNull(),await f(()=>d(e.getByText(`Over a decade in design and technology`)).toBeVisible(),{timeout:4e3}),await d(t.querySelector(`section p`)).toHaveTextContent(o.why.text),await f(()=>d(e.getByText(`Your project managers own scope, and I keep the quality inside it`)).toBeVisible(),{timeout:4e3})}}),h=p.story({decorators:[e=>(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`p`,{className:`m-0 flex h-[130svh] items-end justify-center pb-10 text-sm text-muted-foreground`,children:`Scroll down`}),(0,u.jsx)(e,{}),(0,u.jsx)(`div`,{className:`h-[40svh]`})]})],play:async({canvas:e,canvasElement:t})=>{let n=t.querySelector(`section`),r=e.getAllByRole(`listitem`).map(e=>e.firstElementChild),i=e=>Number(e.style.scale||1);await d(n).not.toHaveAttribute(`data-in`),await f(()=>d(i(r[0])).toBe(.5)),n.scrollIntoView({block:`center`}),await f(()=>d(n).toHaveAttribute(`data-in`)),await f(()=>d(e.getByText(`Over a decade in design and technology`)).toBeVisible(),{timeout:4e3}),window.scrollTo(0,document.documentElement.scrollHeight),await f(()=>d(r.every(e=>i(e)===1)).toBe(!0),{timeout:4e3}),window.scrollTo(0,0),await f(()=>d(i(r[0])).toBe(.5),{timeout:4e3})}}),g=p.story({decorators:[e=>(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`div`,{className:`h-[130vh]`}),(0,u.jsx)(e,{})]})],play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`[data-grow-cell] svg`)];await d(t).toHaveLength(5);let n=[...t[0].querySelectorAll(`rect, circle, line, path`)];await d(n.length).toBeGreaterThan(5);for(let e of n)await d(getComputedStyle(e).opacity).toBe(`0`),await d(getComputedStyle(e).strokeDashoffset).toBe(`1px`);e.querySelector(`section`).scrollIntoView({block:`start`}),await f(()=>d(e.querySelector(`section`)).toHaveAttribute(`data-in`)),await f(()=>d(parseFloat(getComputedStyle(n[0]).strokeDashoffset)).toBeLessThan(1),{timeout:4e3}),await f(()=>{for(let e of t)for(let t of e.querySelectorAll(`rect, circle, line, path`))d(getComputedStyle(t).opacity).toBe(`1`),d(parseFloat(getComputedStyle(t).strokeDashoffset)).toBe(0)},{timeout:8e3})}}),_=p.story({play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`[data-grow-cell] svg`)];await d(t).toHaveLength(5);for(let e of t){await d(e).toHaveAttribute(`data-loop`);let t=e.querySelectorAll(`animate, animateTransform`);await d(t.length).toBeGreaterThanOrEqual(2);for(let e of t)await d(e).toHaveAttribute(`repeatCount`,`indefinite`)}let n=t[0].querySelectorAll(`line`)[1],r=()=>{let e=n.getBoundingClientRect();return`${e.left.toFixed(2)} ${e.top.toFixed(2)} ${e.width.toFixed(2)} ${e.height.toFixed(2)}`},i=r();await new Promise(e=>setTimeout(e,700)),await d(r()).not.toBe(i)}}),v=p.story({play:async({canvas:e})=>{let t=e.getAllByRole(`link`);await d(t).toHaveLength(5);for(let e of t){await d(e).toHaveAttribute(`href`,`#/about`),await d(getComputedStyle(e).backgroundColor).toMatch(/rgba\(0, 0, 0, 0\)|transparent/),await d(parseFloat(getComputedStyle(e).borderTopWidth)).toBeGreaterThan(0);let t=e.querySelector(`[data-why-fill]`);await d(t.className).toContain(`group-hover/why:translate-y-0`),await d(t.className).toContain(`bg-foreground`),await d(e.className).toContain(`hover:text-background`),await d(t.getBoundingClientRect().top).toBeGreaterThanOrEqual(e.getBoundingClientRect().bottom-2)}await d(e.getByRole(`link`,{name:/Your project managers own scope/})).toBeInTheDocument()}}),y=p.story({args:{cards:o.why.cards.map(e=>({...e,href:void 0}))},play:async({canvas:e})=>{await d(e.queryAllByRole(`link`)).toHaveLength(0),await d(e.getAllByRole(`listitem`)).toHaveLength(5)}}),b=p.story({globals:{theme:`dark`}}),x=[`Default`,`ArrivesOnScroll`,`IconsDrawIn`,`IconsKeepMoving`,`OutlinedDarkOnHoverAndLinked`,`CardsThatLeadNowhere`,`Dark`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { name: 'Why Justin' })).toBeInTheDocument();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5);
    await waitFor(() => expect(canvasElement.querySelector('section')).toHaveAttribute('data-in'));
    // No figure card: the first card says "over a decade" in words (Justin, Dec 5 2026). The paragraph keeps its words and spaces.
    await expect(canvasElement.querySelector('.tabular-nums')).toBeNull();
    await waitFor(() => expect(canvas.getByText('Over a decade in design and technology')).toBeVisible(), { timeout: 4000 });
    await expect(canvasElement.querySelector('section p')).toHaveTextContent(LANDING.why.text);
    await waitFor(() => expect(canvas.getByText('Your project managers own scope, and I keep the quality inside it')).toBeVisible(), { timeout: 4000 });
  },
})`,...m.input.parameters?.docs?.source},description:{story:`Three cards, then two. On screen from the start, so it arrives at once. No numbers on the page.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <>
        <p className="m-0 flex h-[130svh] items-end justify-center pb-10 text-sm text-muted-foreground">Scroll down</p>
        <Story />
        <div className="h-[40svh]" />
      </>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const section = canvasElement.querySelector('section')!;
    const cards = canvas.getAllByRole('listitem').map((item) => item.firstElementChild as HTMLElement);
    const size = (card: HTMLElement) => Number(card.style.scale || 1);
    await expect(section).not.toHaveAttribute('data-in');
    await waitFor(() => expect(size(cards[0])).toBe(0.5));
    section.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(section).toHaveAttribute('data-in'));
    await waitFor(() => expect(canvas.getByText('Over a decade in design and technology')).toBeVisible(), { timeout: 4000 });
    // Well up the window, every card is full size and the grid has closed.
    window.scrollTo(0, document.documentElement.scrollHeight);
    await waitFor(() => expect(cards.every((card) => size(card) === 1)).toBe(true), { timeout: 4000 });
    // Scrolled back down the window, they shrink again.
    window.scrollTo(0, 0);
    await waitFor(() => expect(size(cards[0])).toBe(0.5), { timeout: 4000 });
  },
})`,...h.input.parameters?.docs?.source},description:{story:`Below the fold it waits: the cards are at half size. Scrolled into view, the rule draws and the
words rise in turn; the cards grow with the
scroll until they close into the grid, and shrink again when the page is scrolled back.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div>
        <div className="h-[130vh]" />
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const icons = [...canvasElement.querySelectorAll<SVGSVGElement>('[data-grow-cell] svg')];
    await expect(icons).toHaveLength(5);
    const lines = [...icons[0].querySelectorAll<SVGGeometryElement>('rect, circle, line, path')];
    await expect(lines.length).toBeGreaterThan(5);
    // Below the fold nothing of an icon shows yet.
    for (const line of lines) {
      await expect(getComputedStyle(line).opacity).toBe('0');
      await expect(getComputedStyle(line).strokeDashoffset).toBe('1px');
    }
    canvasElement.querySelector('section')!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(canvasElement.querySelector('section')).toHaveAttribute('data-in'));
    // The first line is traced before the last has begun.
    await waitFor(() => expect(parseFloat(getComputedStyle(lines[0]).strokeDashoffset)).toBeLessThan(1), { timeout: 4000 });
    // In the end every line of every icon is drawn in full.
    await waitFor(
      () => {
        for (const icon of icons)
          for (const line of icon.querySelectorAll('rect, circle, line, path')) {
            expect(getComputedStyle(line).opacity).toBe('1');
            expect(parseFloat(getComputedStyle(line).strokeDashoffset)).toBe(0);
          }
      },
      { timeout: 8000 },
    );
  },
})`,...g.input.parameters?.docs?.source},description:{story:`Each card's icon draws itself in when the section arrives: its lines are hidden, then traced one
after another. The icons were made for these five cards with Higgsfield.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const icons = [...canvasElement.querySelectorAll<SVGSVGElement>('[data-grow-cell] svg')];
    await expect(icons).toHaveLength(5);
    for (const icon of icons) {
      await expect(icon).toHaveAttribute('data-loop');
      const moves = icon.querySelectorAll('animate, animateTransform');
      await expect(moves.length).toBeGreaterThanOrEqual(2);
      for (const move of moves) await expect(move).toHaveAttribute('repeatCount', 'indefinite');
    }
    // The clock: its minute hand has turned after a moment.
    const hand = icons[0].querySelectorAll<SVGLineElement>('line')[1];
    // (Where it is on screen tells: a line that turns covers a different box from one moment to the next.)
    const where = () => {
      const box = hand.getBoundingClientRect();
      return \`\${box.left.toFixed(2)} \${box.top.toFixed(2)} \${box.width.toFixed(2)} \${box.height.toFixed(2)}\`;
    };
    const before = where();
    await new Promise((done) => setTimeout(done, 700));
    await expect(where()).not.toBe(before);
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Once drawn, part of each icon keeps moving, over and over: the clock's hands turn, the speech
bubbles bob in turn, the tiles light up one after another, the triangle's corners swell in turn,
the pointer presses and its spark turns.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('link');
    await expect(cards).toHaveLength(5);
    for (const card of cards) {
      await expect(card).toHaveAttribute('href', '#/about');
      await expect(getComputedStyle(card).backgroundColor).toMatch(/rgba\\(0, 0, 0, 0\\)|transparent/);
      await expect(parseFloat(getComputedStyle(card).borderTopWidth)).toBeGreaterThan(0);
      // Hover styles cannot be set off from a test, so this checks what the card is given to do under a pointer.
      const ground = card.querySelector<HTMLElement>('[data-why-fill]')!;
      await expect(ground.className).toContain('group-hover/why:translate-y-0');
      await expect(ground.className).toContain('bg-foreground');
      await expect(card.className).toContain('hover:text-background');
      // At rest the ground waits below the card, out of sight.
      await expect(ground.getBoundingClientRect().top).toBeGreaterThanOrEqual(card.getBoundingClientRect().bottom - 2);
    }
    // The card's name for a screen reader is what it says.
    await expect(canvas.getByRole('link', { name: /Your project managers own scope/ })).toBeInTheDocument();
  },
})`,...v.input.parameters?.docs?.source},description:{story:`The cards are outlined and have no ground of their own. Under the pointer (or the keyboard) a
dark ground rises from the card's foot to fill it and its words and icon turn light, as on the
page's buttons. Each card is a link to the About page.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { cards: LANDING.why.cards.map((card) => ({ ...card, href: undefined })) },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole('link')).toHaveLength(0);
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5);
  },
})`,...y.input.parameters?.docs?.source},description:{story:"Without `href` the cards are plain blocks, not links.",...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({ globals: { theme: 'dark' } })`,...b.input.parameters?.docs?.source},description:{story:`Dark theme.`,...b.input.parameters?.docs?.description}}}})))()}S();export{h as ArrivesOnScroll,y as CardsThatLeadNowhere,b as Dark,m as Default,g as IconsDrawIn,_ as IconsKeepMoving,v as OutlinedDarkOnHoverAndLinked,x as __namedExportsOrder};