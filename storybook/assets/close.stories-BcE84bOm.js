import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{n as o,t as s}from"./faq-list-CTtjVGi-.js";import{n as c,s as l}from"./landing-chcliKqd.js";var u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),l(),o(),u=t(),r(),{expect:d,waitFor:f}=__STORYBOOK_MODULE_TEST__,p=a.meta({title:`Landing Page/FAQ`,component:s,parameters:{layout:`fullscreen`},args:{...c.faq,openOnArrival:void 0},decorators:[e=>(0,u.jsx)(`div`,{className:`dark min-h-svh bg-background font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),m=p.story({play:async({canvas:e,canvasElement:t})=>{await d(e.getAllByRole(`button`,{expanded:!1})).toHaveLength(8);let n=e.getByRole(`heading`,{level:2,name:`Questions and Answers`});await d(getComputedStyle(n).textAlign).toBe(`center`);let r=t.querySelector(`ul`).getBoundingClientRect();await d(Math.abs(r.left-(t.getBoundingClientRect().right-r.right))).toBeLessThan(2),await d(n.getBoundingClientRect().bottom).toBeLessThanOrEqual(r.top)}}),h=p.story({play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Do you design in code?`}).closest(`li`);await d(t).toHaveClass(`hover:bg-foreground/10`),await d(getComputedStyle(t).backgroundColor).toBe(`rgba(0, 0, 0, 0)`)}}),g=p.story({args:{openOnArrival:0},decorators:[e=>(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`div`,{className:`h-[120vh]`}),(0,u.jsx)(e,{})]})],play:async({canvas:e,canvasElement:t})=>{await d(e.queryAllByRole(`button`,{expanded:!0})).toHaveLength(0),t.querySelector(`section`).scrollIntoView({block:`start`}),await new Promise(e=>setTimeout(e,400)),await d(e.queryAllByRole(`button`,{expanded:!0})).toHaveLength(0),await f(()=>d(e.getByRole(`button`,{name:`What kind of role are you looking for?`})).toHaveAttribute(`aria-expanded`,`true`),{timeout:3e3}),await d(e.getAllByRole(`button`,{expanded:!0})).toHaveLength(1)}}),_=p.story({play:async({canvas:e,userEvent:t})=>{await d(e.getByText(`The questions I get asked most. Sadly, none of them are about my golf game.`)).toBeVisible();let n=e.getByRole(`button`,{name:`Expand all`});await t.click(n),await d(e.getAllByRole(`button`,{expanded:!0})).toHaveLength(8),await d(n).toHaveTextContent(`Collapse all`),await t.click(e.getByRole(`button`,{name:`Do you design in code?`})),await d(n).toHaveTextContent(`Expand all`),await t.click(n),await d(n).toHaveTextContent(`Collapse all`),await t.click(n),await d(e.getAllByRole(`button`,{expanded:!1})).toHaveLength(8)}}),v=p.story({play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`What kind of role are you looking for?`});await t.click(n),await d(n).toHaveAttribute(`aria-expanded`,`true`),await f(()=>d(e.getByText(/A remote product design or design systems role: full-time, contract, fractional or contract-to-hire/)).toBeVisible()),await t.click(e.getByRole(`button`,{name:`Do you design in code?`})),await d(e.getAllByRole(`button`,{expanded:!0})).toHaveLength(2)}}),y=p.story({decorators:[e=>(0,u.jsx)(`div`,{className:`bg-background font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),b=[`Default`,`RowUnderThePointer`,`OpensOneOnArrival`,`ExpandAndCollapseAll`,`OpenAnAnswer`,`OnLight`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('button', { expanded: false })).toHaveLength(8);
    const title = canvas.getByRole('heading', { level: 2, name: 'Questions and Answers' });
    await expect(getComputedStyle(title).textAlign).toBe('center');
    // The list is as far from the left edge as from the right.
    const list = canvasElement.querySelector('ul')!.getBoundingClientRect();
    await expect(Math.abs(list.left - (canvasElement.getBoundingClientRect().right - list.right))).toBeLessThan(2);
    await expect(title.getBoundingClientRect().bottom).toBeLessThanOrEqual(list.top);
  },
})`,...m.input.parameters?.docs?.source},description:{story:`Eight questions, all closed, under a centred title, in a column in the middle of the page.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const row = canvas.getByRole('button', { name: 'Do you design in code?' }).closest('li')!;
    await expect(row).toHaveClass('hover:bg-foreground/10');
    await expect(getComputedStyle(row).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  },
})`,...h.input.parameters?.docs?.source},description:{story:`The row under the pointer takes a faint grey wash (the grey of the round buttons at the foot of
the page). A test cannot put a real pointer on the row, so this checks only that the row carries
the rule for it and is clear at rest; move the pointer over a row here to see it.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { openOnArrival: 0 },
  decorators: [
    (Story) => (
      <div>
        <div className="h-[120vh]" />
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    // Below the window, nothing is open.
    await expect(canvas.queryAllByRole('button', { expanded: true })).toHaveLength(0);
    canvasElement.querySelector('section')!.scrollIntoView({ block: 'start' });
    // In view, it is still closed for a moment.
    await new Promise((done) => setTimeout(done, 400));
    await expect(canvas.queryAllByRole('button', { expanded: true })).toHaveLength(0);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'What kind of role are you looking for?' })).toHaveAttribute('aria-expanded', 'true'), { timeout: 3000 });
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(1);
  },
})`,...g.input.parameters?.docs?.source},description:{story:"With `openOnArrival`, that one answer opens by itself the first time the section comes into view,\nto show that the rows open. It waits a moment first (`openAfter`), so the visitor sees it open.",...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('The questions I get asked most. Sadly, none of them are about my golf game.')).toBeVisible();
    const all = canvas.getByRole('button', { name: 'Expand all' });
    await userEvent.click(all);
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(8);
    await expect(all).toHaveTextContent('Collapse all');
    // Closing one answer by hand turns the button back into "Expand all".
    await userEvent.click(canvas.getByRole('button', { name: 'Do you design in code?' }));
    await expect(all).toHaveTextContent('Expand all');
    await userEvent.click(all);
    await expect(all).toHaveTextContent('Collapse all');
    await userEvent.click(all);
    await expect(canvas.getAllByRole('button', { expanded: false })).toHaveLength(8);
  },
})`,..._.input.parameters?.docs?.source},description:{story:`One button under the title opens every answer; once all are open it reads "Collapse all" and closes them.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const role = canvas.getByRole('button', { name: 'What kind of role are you looking for?' });
    await userEvent.click(role);
    await expect(role).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByText(/A remote product design or design systems role: full-time, contract, fractional or contract-to-hire/)).toBeVisible());
    await userEvent.click(canvas.getByRole('button', { name: 'Do you design in code?' }));
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(2);
  },
})`,...v.input.parameters?.docs?.source},description:{story:`A question opens its answer; opening another leaves the first open.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
})`,...y.input.parameters?.docs?.source},description:{story:`On the light page, for comparison.`,...y.input.parameters?.docs?.description}}}})))()}x();export{m as Default,_ as ExpandAndCollapseAll,y as OnLight,v as OpenAnAnswer,g as OpensOneOnArrival,h as RowUnderThePointer,b as __namedExportsOrder};