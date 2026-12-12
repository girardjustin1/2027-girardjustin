import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{n as o,t as s}from"./hairline-figure-BhCxATRO.js";import{i as c,n as l,s as u}from"./landing-chcliKqd.js";import{n as d,t as f}from"./step-cards-D6nXl42K.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),o(),u(),d(),p=t(),r(),{expect:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g=e=>(0,p.jsxs)(`div`,{className:`bg-background font-sans text-foreground`,children:[(0,p.jsx)(`p`,{className:`m-0 flex h-[50svh] items-end justify-center pb-10 text-sm text-muted-foreground`,children:`Scroll down`}),(0,p.jsx)(e,{}),(0,p.jsx)(`div`,{className:`h-[60svh]`})]}),_=a.meta({title:`Landing Page/Step Cards`,component:f,parameters:{layout:`fullscreen`},args:{title:c.title,steps:c.items,renderArt:(e,t)=>{let n=c.items[e].figure;return n?(0,p.jsx)(s,{figure:n,play:t,accent:!0,tone:`bright`,className:`h-full w-auto`}):null}},argTypes:{renderArt:{control:!1}},decorators:[g]}),v=_.story({play:async({canvas:e})=>{await m(e.getAllByRole(`button`)).toHaveLength(5);let t=e.getByRole(`button`,{name:`Understand`});t.scrollIntoView({block:`center`}),await h(()=>m(t).toHaveAttribute(`aria-expanded`,`true`)),await m(t.closest(`li`)).toHaveClass(`dark`),await m(e.getByRole(`button`,{name:`Review and hand off`})).toHaveAttribute(`aria-expanded`,`false`)}}),y=_.story({play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Review and hand off`});t.scrollIntoView({block:`center`}),await h(()=>m(t).toHaveAttribute(`aria-expanded`,`true`)),await m(e.getAllByRole(`button`,{expanded:!0})).toHaveLength(5)}}),b=_.story({play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Review and hand off`});await t.click(n),await m(n).toHaveAttribute(`aria-expanded`,`true`),await h(()=>m(e.getByText(/Feedback comes in and I update the prototype/)).toBeVisible())}}),x=_.story({args:{intro:l.why.text}}),S=[`Default`,`AllOpen`,`ClickATitle`,`WithIntro`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('button')).toHaveLength(5);
    const first = canvas.getByRole('button', { name: 'Understand' });
    first.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(first).toHaveAttribute('aria-expanded', 'true'));
    await expect(first.closest('li')).toHaveClass('dark');
    // The last card is still below the line, closed and light.
    await expect(canvas.getByRole('button', { name: 'Review and hand off' })).toHaveAttribute('aria-expanded', 'false');
  },
})`,...v.input.parameters?.docs?.source},description:{story:`Scroll down: each card opens and turns dark as it comes up the window.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: 'Review and hand off' });
    last.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(last).toHaveAttribute('aria-expanded', 'true'));
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(5);
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Scrolled to the end: every card is open.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const last = canvas.getByRole('button', { name: 'Review and hand off' });
    await userEvent.click(last);
    await expect(last).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByText(/Feedback comes in and I update the prototype/)).toBeVisible());
  },
})`,...b.input.parameters?.docs?.source},description:{story:`A title is a button: it opens or closes its card without scrolling.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({ args: { intro: LANDING.why.text } })`,...x.input.parameters?.docs?.source},description:{story:`With a paragraph, the title is set small beside it, as on the reference.`,...x.input.parameters?.docs?.description}}}})))()}C();export{y as AllOpen,b as ClickATitle,v as Default,x as WithIntro,S as __namedExportsOrder};