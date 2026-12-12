import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{i as o,r as s,s as c,t as l}from"./about-summary-DqqS6GT1.js";import{n as u,t as d}from"./hairline-figure-BhCxATRO.js";import{n as f,t as p}from"./scroll-steps-yQHVj7Nx.js";function m(e,t){let n=e.querySelector(`[style*="svh"]`),r=n.offsetHeight-window.innerHeight,i=n.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:i+(t+.5)/v.length*r})}var h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),c(),u(),f(),h=t(),r(),{expect:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=s.process.steps.map(({title:e,text:t})=>({title:e,text:t})),y=l.slice(5).map(e=>o[e][0]),b=(e=!1)=>(t,n)=>(0,h.jsx)(`div`,{className:`flex size-full items-center justify-center p-[6%]`,children:(0,h.jsx)(d,{figure:y[t],play:n,accent:e,className:`h-full w-auto`})}),x=a.meta({title:`Showcase (new base)/Drafts/About Scroll Steps`,component:p,parameters:{layout:`fullscreen`},args:{label:s.process.title,steps:v,renderArt:b(),className:`mx-auto w-full max-w-[1600px] px-[clamp(20px,5vw,80px)]`},argTypes:{renderArt:{control:!1}},decorators:[e=>(0,h.jsxs)(`div`,{className:`bg-background font-sans text-foreground`,children:[(0,h.jsx)(`p`,{className:`m-0 flex h-[45svh] items-end justify-center pb-10 text-sm text-muted-foreground`,children:`Scroll down`}),(0,h.jsx)(e,{}),(0,h.jsx)(`p`,{className:`m-0 flex h-[45svh] items-start justify-center pt-10 text-sm text-muted-foreground`,children:`The page carries on here`})]})]}),S=x.story({play:async({canvas:e,canvasElement:t})=>{await _(()=>g(t.querySelectorAll(`[data-hairline] svg`)).toHaveLength(5)),await g(e.getByRole(`heading`,{name:`How I work`})).toBeVisible(),await g(e.getByRole(`button`,{name:`Understand`})).toHaveAttribute(`aria-current`,`step`)}}),C=x.story({play:async({canvas:e,canvasElement:t})=>{m(t,2);let n=e.getByRole(`button`,{name:`Build the system`});await _(()=>g(n).toHaveAttribute(`aria-current`,`step`)),await g(e.getByRole(`button`,{name:`Map the flow`})).not.toHaveAttribute(`aria-current`),await _(()=>g(e.getByText(/Tokens, components and patterns/)).toBeVisible())}}),w=x.story({play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`Prototype in code`});await t.click(n),await _(()=>g(n).toHaveAttribute(`aria-current`,`step`),{timeout:5e3})}}),T=x.story({args:{renderArt:b(!0)},play:async({canvas:e,canvasElement:t})=>{m(t,4),await _(()=>g(e.getByRole(`button`,{name:`Review and hand off`})).toHaveAttribute(`aria-current`,`step`))}}),E=x.story({globals:{theme:`dark`},play:async({canvasElement:e})=>{m(e,1)}}),D=x.story({decorators:[e=>(0,h.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full border-x border-border`,children:(0,h.jsx)(e,{})})],play:async({canvas:e})=>{await g(e.getAllByRole(`heading`,{level:3})).toHaveLength(5),await g(e.queryByRole(`button`,{name:`Understand`})).toBeNull(),await g(e.getByText(/Feedback comes in and I turn it around fast/)).toBeVisible()}}),O=[`Default`,`ThirdStep`,`ClickAHeading`,`GreenHighlight`,`Dark`,`AsAListOnPhone`],S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(5));
    await expect(canvas.getByRole('heading', { name: 'How I work' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Understand' })).toHaveAttribute('aria-current', 'step');
  },
})`,...S.input.parameters?.docs?.source},description:{story:`Scroll down: the section pins, and each stretch of scrolling brings the next step to the front.`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    scrollToStep(canvasElement, 2);
    const third = canvas.getByRole('button', { name: 'Build the system' });
    await waitFor(() => expect(third).toHaveAttribute('aria-current', 'step'));
    await expect(canvas.getByRole('button', { name: 'Map the flow' })).not.toHaveAttribute('aria-current');
    await waitFor(() => expect(canvas.getByText(/Tokens, components and patterns/)).toBeVisible());
  },
})`,...C.input.parameters?.docs?.source},description:{story:`Scrolled to the third step: its heading is lit and its text is open; the second step's card peeks out behind.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const fourth = canvas.getByRole('button', { name: 'Prototype in code' });
    await userEvent.click(fourth);
    await waitFor(() => expect(fourth).toHaveAttribute('aria-current', 'step'), { timeout: 5000 });
  },
})`,...w.input.parameters?.docs?.source},description:{story:`A heading is a button: clicking it scrolls to its step.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { renderArt: figures(true) },
  play: async ({ canvas, canvasElement }) => {
    scrollToStep(canvasElement, 4);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Review and hand off' })).toHaveAttribute('aria-current', 'step'));
  },
})`,...T.input.parameters?.docs?.source},description:{story:`The last step, with the lit strokes in the brand green.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  globals: { theme: 'dark' },
  play: async ({ canvasElement }) => {
    scrollToStep(canvasElement, 1);
  },
})`,...E.input.parameters?.docs?.source},description:{story:`Dark theme.`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    await expect(canvas.queryByRole('button', { name: 'Understand' })).toBeNull();
    await expect(canvas.getByText(/Feedback comes in and I turn it around fast/)).toBeVisible();
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Phone width (390px): no pinning. Every step is in the page, picture above its text.`,...D.input.parameters?.docs?.description}}}})))()}k();export{D as AsAListOnPhone,w as ClickAHeading,E as Dark,S as Default,T as GreenHighlight,C as ThirdStep,O as __namedExportsOrder};