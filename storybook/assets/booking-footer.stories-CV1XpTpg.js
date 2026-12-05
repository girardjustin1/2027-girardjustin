import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,o as s}from"./landing-B2Gr9tBk.js";import{n as c,t as l}from"./booking-footer-BNn9eIqm.js";var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),s(),c(),u=t(),r(),{expect:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m=a.meta({title:`Landing Page/Booking Footer`,component:l,parameters:{layout:`fullscreen`},args:o.booking,decorators:[e=>(0,u.jsx)(`div`,{className:`dark min-h-svh bg-background font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),h=m.story({play:async({canvas:e,canvasElement:t})=>{await d(e.getByRole(`heading`,{name:`Have a role in mind?`})).toBeVisible(),await f(()=>d(e.getByTitle(`Booking calendar for a call with Justin Girard`)).toHaveAttribute(`src`,d.stringContaining(`cal.com/girardjustin/30min`)));let n=t.querySelector(`[data-footer-mark]`);await f(()=>d(n.querySelector(`canvas`)).not.toBeNull()),await d(getComputedStyle(n.firstElementChild).filter).toBe(`invert(1)`);let r=n.getBoundingClientRect().left+n.getBoundingClientRect().width/2,i=t.getBoundingClientRect();await d(Math.abs(r-(i.left+i.width/2))).toBeLessThan(2);let a=e.getByRole(`link`,{name:`hello@girardjustin.com`});await d(a).toHaveAttribute(`href`,`mailto:hello@girardjustin.com`),await d(parseFloat(getComputedStyle(a).fontSize)).toBeGreaterThan(56),await d(a.getBoundingClientRect().width).toBeLessThanOrEqual(t.getBoundingClientRect().width),await d(n.getBoundingClientRect().bottom).toBeLessThanOrEqual(a.getBoundingClientRect().top+1);let o=p(e.getByRole(`list`,{name:`Elsewhere`})).getAllByRole(`link`);await d(o.map(e=>e.getAttribute(`aria-label`))).toEqual([`LinkedIn`,`Instagram`,`X`,`GitHub`]),await d(o.map(e=>e.getAttribute(`href`))).toEqual([`https://www.linkedin.com/in/girardjustin/`,`https://www.instagram.com/girardjustin`,`https://x.com/girardjustin`,`https://github.com/girardjustin1`]);for(let e of o){let t=e.getBoundingClientRect();await d(e).toHaveAttribute(`target`,`_blank`),await d(e.querySelector(`svg path`)).not.toBeNull(),await d(t.width).toBeGreaterThanOrEqual(64),await d(Math.abs(t.width-t.height)).toBeLessThan(1),await d(parseFloat(getComputedStyle(e).borderTopLeftRadius)).toBeGreaterThanOrEqual(t.width/2)}await d(e.queryByRole(`link`,{name:`Open the calendar`})).toBeNull(),await d(e.queryByRole(`link`,{name:`Work`})).toBeNull(),await d(e.queryByRole(`link`,{name:`Resume`})).toBeNull(),await d(e.queryByText(/product designer in the Boston area/)).toBeNull()}}),g=m.story({play:async({canvas:e})=>{let t=await e.findByTitle(`Booking calendar for a call with Justin Girard`),n=t.parentElement,r=n.getBoundingClientRect(),i=e=>n.dispatchEvent(new PointerEvent(`pointermove`,{bubbles:!0,pointerType:`mouse`,clientX:r.left+200+e,clientY:r.top+200}));await d(getComputedStyle(t).pointerEvents).toBe(`none`),i(0),i(0),await d(getComputedStyle(t).pointerEvents).toBe(`none`),i(12),await f(()=>d(getComputedStyle(t).pointerEvents).toBe(`auto`)),t.dispatchEvent(new PointerEvent(`pointerout`,{bubbles:!0,pointerType:`mouse`})),await f(()=>d(getComputedStyle(t).pointerEvents).toBe(`none`))}}),_=m.story({args:{mark:void 0,email:void 0,socials:void 0},play:async({canvas:e})=>{await d(e.queryByRole(`link`,{name:/@/})).toBeNull(),await d(e.queryByRole(`list`,{name:`Elsewhere`})).toBeNull()}}),v=m.story({args:{socials:[{label:`Dribbble`,href:`https://dribbble.com/`}]},play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Dribbble`});await d(t).toHaveTextContent(`D`),await d(t.querySelector(`svg`)).toBeNull()}}),y=m.story({decorators:[e=>(0,u.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border`,children:(0,u.jsx)(e,{})})],play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`hello@girardjustin.com`});await f(()=>d(t.getBoundingClientRect().width).toBeGreaterThan(0)),await d(t.getBoundingClientRect().width).toBeLessThanOrEqual(390)}}),b=[`Default`,`CalendarLetsThePageScroll`,`CalendarOnly`,`ProfileWithoutAMark`,`OnPhone`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { name: 'Have a role in mind?' })).toBeVisible();
    await waitFor(() => expect(canvas.getByTitle('Booking calendar for a call with Justin Girard')).toHaveAttribute('src', expect.stringContaining('cal.com/girardjustin/30min')));
    // His avatar stands above the email, turned white for the dark ground, in the middle of the page.
    const mark = canvasElement.querySelector<HTMLElement>('[data-footer-mark]')!;
    await waitFor(() => expect(mark.querySelector('canvas')).not.toBeNull());
    await expect(getComputedStyle(mark.firstElementChild!).filter).toBe('invert(1)');
    const middle = mark.getBoundingClientRect().left + mark.getBoundingClientRect().width / 2;
    const page = canvasElement.getBoundingClientRect();
    await expect(Math.abs(middle - (page.left + page.width / 2))).toBeLessThan(2);
    // The email is written out, large, on one line, and opens a new message.
    const email = canvas.getByRole('link', { name: 'hello@girardjustin.com' });
    await expect(email).toHaveAttribute('href', 'mailto:hello@girardjustin.com');
    await expect(parseFloat(getComputedStyle(email).fontSize)).toBeGreaterThan(56);
    await expect(email.getBoundingClientRect().width).toBeLessThanOrEqual(canvasElement.getBoundingClientRect().width);
    await expect(mark.getBoundingClientRect().bottom).toBeLessThanOrEqual(email.getBoundingClientRect().top + 1);
    // Four profiles, each a round button named for its service, with the service's mark inside.
    const profiles = within(canvas.getByRole('list', { name: 'Elsewhere' })).getAllByRole('link');
    await expect(profiles.map((link) => link.getAttribute('aria-label'))).toEqual(['LinkedIn', 'Instagram', 'X', 'GitHub']);
    await expect(profiles.map((link) => link.getAttribute('href'))).toEqual([
      'https://www.linkedin.com/in/girardjustin/',
      'https://www.instagram.com/girardjustin',
      'https://x.com/girardjustin',
      'https://github.com/girardjustin1',
    ]);
    for (const link of profiles) {
      const box = link.getBoundingClientRect();
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link.querySelector('svg path')).not.toBeNull();
      await expect(box.width).toBeGreaterThanOrEqual(64);
      await expect(Math.abs(box.width - box.height)).toBeLessThan(1);
      await expect(parseFloat(getComputedStyle(link).borderTopLeftRadius)).toBeGreaterThanOrEqual(box.width / 2);
    }
    // Nothing follows: no footer line, no other links.
    await expect(canvas.queryByRole('link', { name: 'Open the calendar' })).toBeNull();
    await expect(canvas.queryByRole('link', { name: 'Work' })).toBeNull();
    await expect(canvas.queryByRole('link', { name: 'Resume' })).toBeNull();
    await expect(canvas.queryByText(/product designer in the Boston area/)).toBeNull();
  },
})`,...h.input.parameters?.docs?.source},description:{story:`The calendar frame points at his booking page; under it, his email in very large type and four round buttons.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const frame = await canvas.findByTitle('Booking calendar for a call with Justin Girard');
    const box = frame.parentElement!;
    const at = box.getBoundingClientRect();
    const move = (dx: number) => box.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: at.left + 200 + dx, clientY: at.top + 200 }));
    // Untouched, the pointer passes through it to the page.
    await expect(getComputedStyle(frame).pointerEvents).toBe('none');
    // A pointer that turns up over it without moving (the page scrolled under it) changes nothing.
    move(0);
    move(0);
    await expect(getComputedStyle(frame).pointerEvents).toBe('none');
    // Moved over it: the calendar can be used.
    move(12);
    await waitFor(() => expect(getComputedStyle(frame).pointerEvents).toBe('auto'));
    // And it lets go when the pointer leaves it.
    frame.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
    await waitFor(() => expect(getComputedStyle(frame).pointerEvents).toBe('none'));
  },
})`,...g.input.parameters?.docs?.source},description:{story:`The calendar's frame would swallow the wheel and stop a page that is scrolling past, so it takes
the pointer only once the pointer has really moved over it, and gives it back when the pointer leaves.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { mark: undefined, email: undefined, socials: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link', { name: /@/ })).toBeNull();
    await expect(canvas.queryByRole('list', { name: 'Elsewhere' })).toBeNull();
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Without an email or profiles, the calendar ends the page.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { socials: [{ label: 'Dribbble', href: 'https://dribbble.com/' }] },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Dribbble' });
    await expect(link).toHaveTextContent('D');
    await expect(link.querySelector('svg')).toBeNull();
  },
})`,...v.input.parameters?.docs?.source},description:{story:`A profile without a mark shows the first letter of its name instead.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const email = canvas.getByRole('link', { name: 'hello@girardjustin.com' });
    await waitFor(() => expect(email.getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(email.getBoundingClientRect().width).toBeLessThanOrEqual(390);
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Phone width (390px): the address still sits on one line, sized to the width.`,...y.input.parameters?.docs?.description}}}})))()}x();export{g as CalendarLetsThePageScroll,_ as CalendarOnly,h as Default,y as OnPhone,v as ProfileWithoutAMark,b as __namedExportsOrder};