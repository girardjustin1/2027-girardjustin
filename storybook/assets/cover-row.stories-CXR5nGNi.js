import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-0CB2prsV.js";import{n as o,t as s}from"./cover-row-CpmRjyko.js";import{r as c,t as l}from"./home-draft-B5645wE2.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),c(),o(),u=t(),r(),{expect:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=l.work.items,m=a.meta({title:`Shared Parts/Cover Row`,component:s,parameters:{layout:`fullscreen`},args:{label:`Selected work`,items:p,perRow:4},decorators:[e=>(0,u.jsx)(`div`,{className:`bg-background px-[clamp(20px,5vw,80px)] py-16 text-foreground`,children:(0,u.jsx)(e,{})})]}),h=m.story({play:async({canvas:e})=>{let t=e.getAllByRole(`link`);await d(t).toHaveLength(7),await f(()=>d(t[0].getBoundingClientRect().width).toBeGreaterThan(0));let n=e=>t[e].getBoundingClientRect();await d(n(3).top).toBe(n(0).top),await d(n(4).top).toBeGreaterThan(n(0).bottom),await d(Math.abs((n(4).left+n(6).right)/2-(n(0).left+n(3).right)/2)).toBeLessThan(1),await d(n(4).left).toBeGreaterThan(n(0).left+20)}}),g=m.story({play:async({canvas:e,userEvent:t})=>{let n=e.getAllByRole(`link`);await f(()=>d(n[5].getBoundingClientRect().width).toBeGreaterThan(0));let r=n.map(e=>e.getBoundingClientRect().width),i=n[5].getBoundingClientRect();await t.pointer({target:n[5],coords:{clientX:i.left+i.width/2,clientY:i.top+i.height/2}}),await f(()=>d(n[5].getBoundingClientRect().width).toBeGreaterThan(r[5]*1.4),{timeout:3e3}),await d(n[4].getBoundingClientRect().width).toBeLessThan(r[4]*.9),await d(Math.abs(n[0].getBoundingClientRect().width-r[0])).toBeLessThan(1)}}),_=m.story({play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`list`,{name:`Selected work`}),r=e.getAllByRole(`link`);await f(()=>d(r[1].getBoundingClientRect().width).toBeGreaterThan(0)),await d(n).toHaveAttribute(`data-cursor`,`arrow`);let i=r[1].getBoundingClientRect().width,a=()=>{let e=r[1].getBoundingClientRect(),t=r[2].getBoundingClientRect();return{clientX:e.right+(t.left-e.right)*.25,clientY:e.top+e.height/2}};await d(document.elementFromPoint(a().clientX,a().clientY)).toBe(n),await t.pointer({target:n,coords:a()}),await f(()=>d(r[1].getBoundingClientRect().width).toBeGreaterThan(i*1.4),{timeout:3e3});let o=null,s=e=>{o=e.currentTarget.getAttribute(`href`),e.preventDefault()};r.forEach(e=>e.addEventListener(`click`,s)),await t.pointer({keys:`[MouseLeft]`,target:n,coords:a()}),r.forEach(e=>e.removeEventListener(`click`,s)),await d(o).toBe(r[1].getAttribute(`href`))}}),v=m.story({args:{grownOnArrival:0},decorators:[e=>(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`div`,{className:`h-[120vh]`}),(0,u.jsx)(e,{}),(0,u.jsx)(`div`,{className:`h-[40vh]`})]})],play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`list`,{name:`Selected work`}),r=e.getAllByRole(`link`);await f(()=>d(r[0].getBoundingClientRect().width).toBeGreaterThan(0));let i=r.map(e=>e.getBoundingClientRect().width);n.scrollIntoView({block:`center`}),await f(()=>d(r[0].getBoundingClientRect().width).toBeGreaterThan(i[0]*2),{timeout:4e3}),await d(r[1].getBoundingClientRect().width).toBeLessThan(i[1]*.9);let a=r[2].getBoundingClientRect();await t.pointer({target:r[2],coords:{clientX:a.left+a.width/2,clientY:a.top+a.height/2}}),await f(()=>d(r[2].getBoundingClientRect().width).toBeGreaterThan(i[2]*1.4),{timeout:4e3})}}),y=m.story({args:{items:p.slice(0,4)},play:async({canvas:e})=>{await d(e.getAllByRole(`link`)).toHaveLength(4)}}),b=m.story({play:async({canvas:e,userEvent:t})=>{let n=e.getAllByRole(`link`)[0];await f(()=>d(n.getBoundingClientRect().width).toBeGreaterThan(0));let r=n.getBoundingClientRect().width;await t.tab(),await d(n).toHaveFocus(),await f(()=>d(n.getBoundingClientRect().width).toBeGreaterThan(r*2),{timeout:3e3}),await f(()=>d(e.getByText(p[0].name).parentElement).toHaveStyle({opacity:`1`}))}}),x=m.story({args:{action:`View Project`},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=e.getAllByRole(`link`);await f(()=>d(r[1].getBoundingClientRect().width).toBeGreaterThan(0)),await d(t.querySelector(`[data-cover-action]`)).toBeNull();let i=r[1].getBoundingClientRect();await n.pointer({target:r[1],coords:{clientX:i.left+i.width/2,clientY:i.top+i.height/2}}),await f(()=>d(t.querySelectorAll(`[data-cover-action]`)).toHaveLength(1),{timeout:3e3});let a=t.querySelector(`[data-cover-action]`);await d(a).toHaveTextContent(`View Project`),await d(r[1]).toContainElement(a),await f(()=>d(r[1].getBoundingClientRect().width).toBeGreaterThan(i.width*1.4),{timeout:3e3});let o=a.parentElement.getBoundingClientRect();await d(a.getBoundingClientRect().right).toBeLessThanOrEqual(o.right),await d(a.getBoundingClientRect().left).toBeGreaterThan(o.left+40)}}),S=m.story({args:{growFrom:1e5},play:async({canvas:e,canvasElement:t,userEvent:n})=>{let r=t.querySelector(`ul`);await d(r).toHaveAttribute(`data-layout`,`grid`);let i=e.getAllByRole(`link`);await f(()=>d(i[0].getBoundingClientRect().width).toBeGreaterThan(0));for(let e of i){let t=e.querySelector(`span`);await f(()=>d(getComputedStyle(t).opacity).toBe(`1`)),await d(t.textContent.length).toBeGreaterThan(2)}let a=i.map(e=>Math.round(e.getBoundingClientRect().width));await n.hover(i[1]),await new Promise(e=>setTimeout(e,900)),await d(i.map(e=>Math.round(e.getBoundingClientRect().width))).toEqual(a),await d(new Set(a).size).toBe(1)}}),C=m.story({args:{perRow:3}}),w=m.story({decorators:[e=>(0,u.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border`,children:(0,u.jsx)(e,{})})]}),T=m.story({args:{items:p.map((e,t)=>t===1?{...e,badge:`Personal project`}:e)},play:async({canvas:e,canvasElement:t})=>{let n=e.getAllByRole(`link`),r=t.querySelectorAll(`[data-cover-badge]`);await d(r).toHaveLength(1),await d(r[0]).toHaveTextContent(`Personal project`),await d(n[1]).toContainElement(r[0]),await d(getComputedStyle(r[0]).opacity).toBe(`1`)}}),E=[`Default`,`ShortRowGrows`,`GapsBelongToTheNearestCard`,`GrownOnArrival`,`FourProjects`,`KeyboardFocus`,`WithViewProject`,`FixedGridWithNames`,`ThreePerRow`,`OnPhone`,`WithABadge`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('link');
    await expect(cards).toHaveLength(7);
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const box = (i: number) => cards[i].getBoundingClientRect();
    await expect(box(3).top).toBe(box(0).top);
    await expect(box(4).top).toBeGreaterThan(box(0).bottom);
    // The short row is centred under the full one.
    await expect(Math.abs((box(4).left + box(6).right) / 2 - (box(0).left + box(3).right) / 2)).toBeLessThan(1);
    await expect(box(4).left).toBeGreaterThan(box(0).left + 20);
  },
})`,...h.input.parameters?.docs?.source},description:{story:`Seven cards sit as four and three; the short row is centred under the full one.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[5].getBoundingClientRect().width).toBeGreaterThan(0));
    const before = cards.map((card) => card.getBoundingClientRect().width);
    // The row reads where the pointer is, so the pointer goes to the middle of the card.
    const box = cards[5].getBoundingClientRect();
    await userEvent.pointer({ target: cards[5], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(cards[5].getBoundingClientRect().width).toBeGreaterThan(before[5] * 1.4), { timeout: 3000 });
    await expect(cards[4].getBoundingClientRect().width).toBeLessThan(before[4] * 0.9);
    await expect(Math.abs(cards[0].getBoundingClientRect().width - before[0])).toBeLessThan(1);
  },
})`,...g.input.parameters?.docs?.source},description:{story:`A card in the short row grows too, and only its own row makes room.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole('list', { name: 'Selected work' });
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(list).toHaveAttribute('data-cursor', 'arrow');
    const before = cards[1].getBoundingClientRect().width;
    // A point in the gap between the second and third cards, nearer the second.
    const gapAt = () => {
      const second = cards[1].getBoundingClientRect();
      const third = cards[2].getBoundingClientRect();
      return { clientX: second.right + (third.left - second.right) * 0.25, clientY: second.top + second.height / 2 };
    };
    await expect(document.elementFromPoint(gapAt().clientX, gapAt().clientY)).toBe(list);
    await userEvent.pointer({ target: list, coords: gapAt() });
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(before * 1.4), { timeout: 3000 });
    // A click in the gap goes to the nearest card's link. The story only notes it, and stays put.
    let opened: string | null = null;
    const note = (event: MouseEvent) => {
      opened = (event.currentTarget as HTMLAnchorElement).getAttribute('href');
      event.preventDefault();
    };
    cards.forEach((card) => card.addEventListener('click', note));
    await userEvent.pointer({ keys: '[MouseLeft]', target: list, coords: gapAt() });
    cards.forEach((card) => card.removeEventListener('click', note));
    await expect(opened).toBe(cards[1].getAttribute('href'));
  },
})`,..._.input.parameters?.docs?.source},description:{story:`The gaps between the cards belong to the nearest card: the list itself asks the cursor follower
for its arrow (so the arrow keeps one size across the row), the pointer resting in a gap holds
that card wide, and a click there opens it.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { grownOnArrival: 0 },
  decorators: [
    (Story) => (
      <div>
        <div className="h-[120vh]" />
        <Story />
        <div className="h-[40vh]" />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole('list', { name: 'Selected work' });
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const before = cards.map((card) => card.getBoundingClientRect().width);
    list.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(before[0] * 2), { timeout: 4000 });
    await expect(cards[1].getBoundingClientRect().width).toBeLessThan(before[1] * 0.9);
    // A pointer on another card takes over.
    const box = cards[2].getBoundingClientRect();
    await userEvent.pointer({ target: cards[2], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(cards[2].getBoundingClientRect().width).toBeGreaterThan(before[2] * 1.4), { timeout: 4000 });
  },
})`,...v.input.parameters?.docs?.source},description:{story:"With `grownOnArrival`, that card is shown grown the first time the row comes into view, to show\nthat the cards answer the pointer; a pointer on the row then takes over.",...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { items: ITEMS.slice(0, 4) },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(4);
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Four projects fill one row exactly.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getAllByRole('link')[0];
    await waitFor(() => expect(first.getBoundingClientRect().width).toBeGreaterThan(0));
    const before = first.getBoundingClientRect().width;
    await userEvent.tab();
    await expect(first).toHaveFocus();
    await waitFor(() => expect(first.getBoundingClientRect().width).toBeGreaterThan(before * 2), { timeout: 3000 });
    await waitFor(() => expect(canvas.getByText(ITEMS[0].name).parentElement).toHaveStyle({ opacity: '1' }));
  },
})`,...b.input.parameters?.docs?.source},description:{story:`Reached with the keyboard, a card grows the same way and shows its pill.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { action: 'View Project' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(canvasElement.querySelector('[data-cover-action]')).toBeNull();
    const box = cards[1].getBoundingClientRect();
    await userEvent.pointer({ target: cards[1], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-cover-action]')).toHaveLength(1), { timeout: 3000 });
    const button = canvasElement.querySelector<HTMLElement>('[data-cover-action]')!;
    await expect(button).toHaveTextContent('View Project');
    await expect(cards[1]).toContainElement(button);
    // It sits inside the pill, to the right of the name, once the card has grown.
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(box.width * 1.4), { timeout: 3000 });
    const pill = button.parentElement!.getBoundingClientRect();
    await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(pill.right);
    await expect(button.getBoundingClientRect().left).toBeGreaterThan(pill.left + 40);
  },
})`,...x.input.parameters?.docs?.source},description:{story:"With `action`, the grown card's pill carries a small dark button beside the name; the other cards do not.",...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { growFrom: 100000 },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector<HTMLElement>('ul')!;
    await expect(list).toHaveAttribute('data-layout', 'grid');
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    // Every card shows its name.
    for (const card of cards) {
      const pill = card.querySelector<HTMLElement>('span')!;
      await waitFor(() => expect(getComputedStyle(pill).opacity).toBe('1'));
      await expect(pill.textContent!.length).toBeGreaterThan(2);
    }
    // A pointer on a card changes no widths.
    const before = cards.map((card) => Math.round(card.getBoundingClientRect().width));
    await userEvent.hover(cards[1]);
    await new Promise((done) => setTimeout(done, 900));
    await expect(cards.map((card) => Math.round(card.getBoundingClientRect().width))).toEqual(before);
    await expect(new Set(before).size).toBe(1);
  },
})`,...S.input.parameters?.docs?.source},description:{story:"In a window narrower than `growFrom` (993px on the site) the cards are a fixed grid: nothing grows\nunder the pointer, and every card shows its name. (Here `growFrom` is set high, to show it at any width.)",...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({ args: { perRow: 3 } })`,...C.input.parameters?.docs?.source},description:{story:`Three per row, for a narrower column.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
})`,...w.input.parameters?.docs?.source},description:{story:`Phone width (390px): two per row; no growing, the pill shows on touch.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { items: ITEMS.map((item, i) => (i === 1 ? { ...item, badge: 'Personal project' } : item)) },
  play: async ({ canvas, canvasElement }) => {
    const cards = canvas.getAllByRole('link');
    const tags = canvasElement.querySelectorAll<HTMLElement>('[data-cover-badge]');
    await expect(tags).toHaveLength(1);
    await expect(tags[0]).toHaveTextContent('Personal project');
    await expect(cards[1]).toContainElement(tags[0]);
    // At rest, not only on hover.
    await expect(getComputedStyle(tags[0]).opacity).toBe('1');
  },
})`,...T.input.parameters?.docs?.source},description:{story:`A card can carry a small tag in its top corner that always shows, e.g. "Personal project" (the landing page tags ROAR).`,...T.input.parameters?.docs?.description}}}})))()}D();export{h as Default,S as FixedGridWithNames,y as FourProjects,_ as GapsBelongToTheNearestCard,v as GrownOnArrival,b as KeyboardFocus,w as OnPhone,g as ShortRowGrows,C as ThreePerRow,T as WithABadge,x as WithViewProject,E as __namedExportsOrder};