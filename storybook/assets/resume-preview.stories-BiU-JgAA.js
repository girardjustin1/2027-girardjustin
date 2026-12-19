import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-0CB2prsV.js";import{a as o,n as s}from"./resume-sheets-BsL0D2WC.js";import{n as c,t as l}from"./resume-preview-CIirGOdw.js";import{a as u,c as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./justin-resume-sheets-DkBYyr6K.js";var y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),i(),v(),c(),o(),y=t(),r(),{expect:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C=a.meta({title:`Shared Parts/Resume Preview`,component:l,parameters:{layout:`fullscreen`},args:{data:u,contacts:m,skillLines:d,titles:g,mark:(0,y.jsx)(s,{}),experienceNote:void 0,moreRoles:_,topSkills:f,download:{label:h.download,...p}},decorators:[e=>(0,y.jsx)(`div`,{className:`mx-auto w-[90vw] bg-background py-10`,children:(0,y.jsx)(e,{})})]}),w=async e=>(await x(()=>b(e.querySelectorAll(`.resume-page`).length).toBeGreaterThan(0),{timeout:5e3}),[...e.querySelectorAll(`.resume-page`)]),T=C.story({play:async({canvas:e,canvasElement:t})=>{let n=await w(t);await b(n).toHaveLength(2),await b(t.querySelector(`[data-resume-preview]`)).not.toHaveAttribute(`data-over`),await b(e.queryAllByRole(`button`)).toHaveLength(0),await b(e.queryByRole(`heading`,{level:2,name:`Resume`})).toBeNull();let r=e.getByRole(`link`,{name:`Download PDF`});await b(r).toHaveAttribute(`href`,b.stringContaining(`Justin-Girard-Resume.pdf`)),await b(r).toHaveAttribute(`download`,`Justin-Girard-Resume.pdf`);let i=t.querySelector(`[data-resume-preview]`).getBoundingClientRect();i.width>=1040&&(await x(()=>b(Math.abs(n[0].getBoundingClientRect().top-n[1].getBoundingClientRect().top)).toBeLessThan(1)),await b(Math.abs(n[1].getBoundingClientRect().right-i.right)).toBeLessThan(2),await b(Math.abs(n[0].getBoundingClientRect().left-i.left)).toBeLessThan(2))}}),E=C.story({decorators:[e=>(0,y.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full`,children:(0,y.jsx)(e,{})})],play:async({canvasElement:e})=>{let t=await w(e);await b(t).toHaveLength(2),await x(()=>b(t[1].getBoundingClientRect().top).toBeGreaterThan(t[0].getBoundingClientRect().bottom)),await b(t[0].getBoundingClientRect().width).toBeLessThan(400)}}),D=C.story({args:{stacked:!0,dock:!0},decorators:[e=>(0,y.jsx)(`div`,{className:`h-svh overflow-y-auto`,children:(0,y.jsx)(e,{})})],play:async({canvas:e,canvasElement:t})=>{let n=await w(t);await b(n).toHaveLength(2),await x(()=>b(n[1].getBoundingClientRect().top).toBeGreaterThan(n[0].getBoundingClientRect().bottom)),await b(n[0].getBoundingClientRect().width).toBeLessThanOrEqual(1021);let r=e.getByRole(`link`,{name:`Download PDF`});await b(r).toHaveAttribute(`download`,`Justin-Girard-Resume.pdf`);let i=t.querySelector(`[data-resume-dock]`);await b(i).toContainElement(r),await b(getComputedStyle(i).position).toBe(`sticky`);let a=t.querySelector(`.overflow-y-auto`).getBoundingClientRect();await x(()=>b(Math.abs(i.getBoundingClientRect().bottom-a.bottom)).toBeLessThan(2))}}),O=C.story({args:{title:h.title,text:h.text,highlight:h.highlight},play:async({canvas:e,canvasElement:t,userEvent:n})=>{await w(t),await b(e.getByRole(`heading`,{level:2,name:`Resume`})).toBeVisible();let r=S(e.getByRole(`group`,{name:`Highlight`})),i=r.getAllByRole(`button`);await b(i.map(e=>e.textContent?.replace(/^Aa|\d+$/g,``))).toEqual([`Actions`,`Hard skills`,`Soft skills`,`Numbers`,`Results`]);for(let e of i)await b(e).toHaveAttribute(`aria-pressed`,`false`);await b(t.querySelectorAll(`mark`)).toHaveLength(0);let a=r.getByRole(`button`,{name:/Numbers/});await n.click(a),await b(a).toHaveAttribute(`aria-pressed`,`true`);let o=t.querySelectorAll(`mark[data-mark="metric"]`);await b(o.length).toBeGreaterThan(10),await b(a.querySelector(`[data-mark-count]`)).toHaveTextContent(String(o.length)),await n.click(a),await b(t.querySelectorAll(`mark`)).toHaveLength(0)}}),k=C.story({args:{maxPages:1},play:async({canvasElement:e})=>{await w(e),await x(()=>b(e.querySelector(`[data-resume-preview]`)).toHaveAttribute(`data-over`))}}),A=[`Default`,`OnPhone`,`Stacked`,`WithSwitches`,`TooLong`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...T.input.parameters?.docs?.source},description:{story:`For a visitor: the two pages across the width, and the download link. No heading, no switches.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...E.input.parameters?.docs?.source},description:{story:`In a narrow place the pages stand one under the other, each the full width.`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...D.input.parameters?.docs?.source},description:{story:`As the site's Resume overlay shows it (Justin, Dec 3 2026): one page under the other at any width,
no larger than 1.25 times life, and "Download PDF" as a large button pinned to the bottom of the
screen while the pages scroll under it. Scroll the frame to see it stay put.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...O.input.parameters?.docs?.source},description:{story:`With a heading and the switches (as in Justin's tool): a switch lights up its kind on the pages
and says how many stretches of it there are; switching it off puts the pages back as they print.`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { maxPages: 1 },
  play: async ({ canvasElement }) => {
    await pagesIn(canvasElement);
    await waitFor(() => expect(canvasElement.querySelector('[data-resume-preview]')).toHaveAttribute('data-over'));
  },
})`,...k.input.parameters?.docs?.source},description:{story:"A resume that takes more pages than it may is flagged (`data-over`), for whoever is tuning it.",...k.input.parameters?.docs?.description}}}})))()}j();export{T as Default,E as OnPhone,D as Stacked,k as TooLong,O as WithSwitches,A as __namedExportsOrder};