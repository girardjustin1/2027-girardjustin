import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{a as o,c as s,i as c,l,n as u,o as d,s as f,t as p}from"./justin-resume-sheets-DsKPsjOg.js";import{a as m,n as h}from"./resume-sheets-DAB79aZx.js";import{n as g,t as _}from"./resume-preview-B7lmnLx_.js";var v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),i(),l(),g(),m(),v=t(),r(),{expect:y,waitFor:b,within:x}=__STORYBOOK_MODULE_TEST__,S=a.meta({title:`Shared Parts/Resume Preview`,component:_,parameters:{layout:`fullscreen`},args:{data:c,contacts:o,skillLines:f,titles:d,mark:(0,v.jsx)(h,{}),experienceNote:void 0,topSkills:s,download:{label:u.download,...p}},decorators:[e=>(0,v.jsx)(`div`,{className:`mx-auto w-[90vw] bg-background py-10`,children:(0,v.jsx)(e,{})})]}),C=async e=>(await b(()=>y(e.querySelectorAll(`.resume-page`).length).toBeGreaterThan(0),{timeout:5e3}),[...e.querySelectorAll(`.resume-page`)]),w=S.story({play:async({canvas:e,canvasElement:t})=>{let n=await C(t);await y(n).toHaveLength(2),await y(t.querySelector(`[data-resume-preview]`)).not.toHaveAttribute(`data-over`),await y(e.queryAllByRole(`button`)).toHaveLength(0),await y(e.queryByRole(`heading`,{level:2,name:`Resume`})).toBeNull();let r=e.getByRole(`link`,{name:`Download PDF`});await y(r).toHaveAttribute(`href`,y.stringContaining(`Justin-Girard-Resume.pdf`)),await y(r).toHaveAttribute(`download`,`Justin-Girard-Resume.pdf`);let i=t.querySelector(`[data-resume-preview]`).getBoundingClientRect();i.width>=1040&&(await b(()=>y(Math.abs(n[0].getBoundingClientRect().top-n[1].getBoundingClientRect().top)).toBeLessThan(1)),await y(Math.abs(n[1].getBoundingClientRect().right-i.right)).toBeLessThan(2),await y(Math.abs(n[0].getBoundingClientRect().left-i.left)).toBeLessThan(2))}}),T=S.story({decorators:[e=>(0,v.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full`,children:(0,v.jsx)(e,{})})],play:async({canvasElement:e})=>{let t=await C(e);await y(t).toHaveLength(2),await b(()=>y(t[1].getBoundingClientRect().top).toBeGreaterThan(t[0].getBoundingClientRect().bottom)),await y(t[0].getBoundingClientRect().width).toBeLessThan(400)}}),E=S.story({args:{stacked:!0,dock:!0},decorators:[e=>(0,v.jsx)(`div`,{className:`h-svh overflow-y-auto`,children:(0,v.jsx)(e,{})})],play:async({canvas:e,canvasElement:t})=>{let n=await C(t);await y(n).toHaveLength(2),await b(()=>y(n[1].getBoundingClientRect().top).toBeGreaterThan(n[0].getBoundingClientRect().bottom)),await y(n[0].getBoundingClientRect().width).toBeLessThanOrEqual(1021);let r=e.getByRole(`link`,{name:`Download PDF`});await y(r).toHaveAttribute(`download`,`Justin-Girard-Resume.pdf`);let i=t.querySelector(`[data-resume-dock]`);await y(i).toContainElement(r),await y(getComputedStyle(i).position).toBe(`sticky`);let a=t.querySelector(`.overflow-y-auto`).getBoundingClientRect();await b(()=>y(Math.abs(i.getBoundingClientRect().bottom-a.bottom)).toBeLessThan(2))}}),D=S.story({args:{title:u.title,text:u.text,highlight:u.highlight},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await C(t),await y(e.getByRole(`heading`,{level:2,name:`Resume`})).toBeVisible();let r=x(e.getByRole(`group`,{name:`Highlight`})),i=r.getAllByRole(`button`);await y(i.map(e=>e.textContent?.replace(/^Aa|\d+$/g,``))).toEqual([`Actions`,`Hard skills`,`Soft skills`,`Numbers`,`Results`]);for(let e of i)await y(e).toHaveAttribute(`aria-pressed`,`false`);await y(t.querySelectorAll(`mark`)).toHaveLength(0);let a=r.getByRole(`button`,{name:/Numbers/});await n.click(a),await y(a).toHaveAttribute(`aria-pressed`,`true`);let o=t.querySelectorAll(`mark[data-mark="metric"]`);await y(o.length).toBeGreaterThan(10),await y(a.querySelector(`[data-mark-count]`)).toHaveTextContent(String(o.length)),await n.click(a),await y(t.querySelectorAll(`mark`)).toHaveLength(0)}}),O=S.story({args:{maxPages:1},play:async({canvasElement:e})=>{await C(e),await b(()=>y(e.querySelector(`[data-resume-preview]`)).toHaveAttribute(`data-over`))}}),k=[`Default`,`OnPhone`,`Stacked`,`WithSwitches`,`TooLong`],w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const pages = await pagesIn(canvasElement);
    await expect(pages).toHaveLength(2);
    await expect(canvasElement.querySelector('[data-resume-preview]')).not.toHaveAttribute('data-over');
    await expect(canvas.queryAllByRole('button')).toHaveLength(0);
    await expect(canvas.queryByRole('heading', { level: 2, name: 'Resume' })).toBeNull();
    const link = canvas.getByRole('link', { name: 'Download PDF' });
    await expect(link).toHaveAttribute('href', expect.stringContaining('Justin-Girard-Resume.pdf'));
    await expect(link).toHaveAttribute('download', 'Justin-Girard-Resume.pdf');
    // Side by side where there is room, and together they fill the width.
    const room = canvasElement.querySelector<HTMLElement>('[data-resume-preview]')!.getBoundingClientRect();
    if (room.width >= 1040) {
      await waitFor(() => expect(Math.abs(pages[0].getBoundingClientRect().top - pages[1].getBoundingClientRect().top)).toBeLessThan(1));
      await expect(Math.abs(pages[1].getBoundingClientRect().right - room.right)).toBeLessThan(2);
      await expect(Math.abs(pages[0].getBoundingClientRect().left - room.left)).toBeLessThan(2);
    }
  },
})`,...w.input.parameters?.docs?.source},description:{story:`For a visitor: the two pages across the width, and the download link. No heading, no switches.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const pages = await pagesIn(canvasElement);
    await expect(pages).toHaveLength(2);
    await waitFor(() => expect(pages[1].getBoundingClientRect().top).toBeGreaterThan(pages[0].getBoundingClientRect().bottom));
    await expect(pages[0].getBoundingClientRect().width).toBeLessThan(400);
  },
})`,...T.input.parameters?.docs?.source},description:{story:`In a narrow place the pages stand one under the other, each the full width.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { stacked: true, dock: true },
  decorators: [
    (Story) => (
      <div className="h-svh overflow-y-auto">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const pages = await pagesIn(canvasElement);
    await expect(pages).toHaveLength(2);
    await waitFor(() => expect(pages[1].getBoundingClientRect().top).toBeGreaterThan(pages[0].getBoundingClientRect().bottom));
    await expect(pages[0].getBoundingClientRect().width).toBeLessThanOrEqual(816 * 1.25 + 1);
    // One link only, in the dock, pinned to the bottom of the scrolling frame.
    const link = canvas.getByRole('link', { name: 'Download PDF' });
    await expect(link).toHaveAttribute('download', 'Justin-Girard-Resume.pdf');
    const dock = canvasElement.querySelector<HTMLElement>('[data-resume-dock]')!;
    await expect(dock).toContainElement(link);
    await expect(getComputedStyle(dock).position).toBe('sticky');
    const frame = canvasElement.querySelector<HTMLElement>('.overflow-y-auto')!.getBoundingClientRect();
    await waitFor(() => expect(Math.abs(dock.getBoundingClientRect().bottom - frame.bottom)).toBeLessThan(2));
  },
})`,...E.input.parameters?.docs?.source},description:{story:`As the site's Resume overlay shows it (Justin, Dec 3 2026): one page under the other at any width,
no larger than 1.25 times life, and "Download PDF" as a large button pinned to the bottom of the
screen while the pages scroll under it. Scroll the frame to see it stay put.`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { title: JUSTIN_RESUME_PAGE.title, text: JUSTIN_RESUME_PAGE.text, highlight: JUSTIN_RESUME_PAGE.highlight },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await pagesIn(canvasElement);
    await expect(canvas.getByRole('heading', { level: 2, name: 'Resume' })).toBeVisible();
    const row = within(canvas.getByRole('group', { name: 'Highlight' }));
    const switches = row.getAllByRole('button');
    await expect(switches.map((button) => button.textContent?.replace(/^Aa|\\d+$/g, ''))).toEqual(['Actions', 'Hard skills', 'Soft skills', 'Numbers', 'Results']);
    for (const button of switches) await expect(button).toHaveAttribute('aria-pressed', 'false');
    await expect(canvasElement.querySelectorAll('mark')).toHaveLength(0);
    const numbers = row.getByRole('button', { name: /Numbers/ });
    await userEvent.click(numbers);
    await expect(numbers).toHaveAttribute('aria-pressed', 'true');
    const lit = canvasElement.querySelectorAll('mark[data-mark="metric"]');
    await expect(lit.length).toBeGreaterThan(10);
    await expect(numbers.querySelector('[data-mark-count]')).toHaveTextContent(String(lit.length));
    await userEvent.click(numbers);
    await expect(canvasElement.querySelectorAll('mark')).toHaveLength(0);
  },
})`,...D.input.parameters?.docs?.source},description:{story:`With a heading and the switches (as in Justin's tool): a switch lights up its kind on the pages
and says how many stretches of it there are; switching it off puts the pages back as they print.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { maxPages: 1 },
  play: async ({ canvasElement }) => {
    await pagesIn(canvasElement);
    await waitFor(() => expect(canvasElement.querySelector('[data-resume-preview]')).toHaveAttribute('data-over'));
  },
})`,...O.input.parameters?.docs?.source},description:{story:"A resume that takes more pages than it may is flagged (`data-over`), for whoever is tuning it.",...O.input.parameters?.docs?.description}}}})))()}A();export{w as Default,T as OnPhone,E as Stacked,O as TooLong,D as WithSwitches,k as __namedExportsOrder};