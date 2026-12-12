import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{n as o,t as s}from"./about-summary-CGWk3ofa.js";import{n as c,r as l,t as u}from"./home-draft-Bl-nUPdX.js";var d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),l(),o(),d=t(),r(),{expect:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`Showcase (new base)/Drafts/Home Page (Klarna layout)`,component:s,parameters:{layout:`fullscreen`},args:u}),g=h.story({play:async({canvas:e,canvasElement:t})=>{await f(e.getByRole(`heading`,{level:1})).toBeVisible();let n=e.getByRole(`list`,{name:`Selected work`});await f(m(n).getAllByRole(`link`)).toHaveLength(7),await f(m(n).getAllByRole(`link`)[0]).toHaveAttribute(`href`,`#/showcase/fusion-worldwide`),await f(e.getByRole(`link`,{name:`TenFore Golf`})).toHaveAttribute(`href`,`#/work/tenfore-golf`),await f(e.getByRole(`heading`,{level:1,name:`Design systems, built as working code`})).toBeVisible(),await f(e.getByRole(`img`,{name:/Justin Girard sitting in the sand/})).toBeVisible(),await f(e.getByRole(`button`,{name:`Design systems`})).toHaveAttribute(`aria-expanded`,`true`),await f(e.getByRole(`link`,{name:`See TenFore Golf`})).toHaveAttribute(`href`,`#/work/tenfore-golf`);let r=[...t.querySelectorAll(`main section`)].map(e=>e.getAttribute(`aria-labelledby`)??`facts`);await f(r).toEqual([`about-title`,`about-work`,`about-process`,`about-design`,`about-logos`,`facts`,`about-audiences`,`about-closing`]),await p(()=>f(e.getByRole(`button`,{name:`Understand`})).toHaveAttribute(`aria-current`,`step`))}}),_=h.story({play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`list`,{name:`Selected work`}),r=m(n).getAllByRole(`link`);await p(()=>f(r[1].getBoundingClientRect().width).toBeGreaterThan(0));let i=r.map(e=>e.getBoundingClientRect().width),a=r[1].getBoundingClientRect();await t.pointer({target:r[1],coords:{clientX:a.left+a.width/2,clientY:a.top+a.height/2}}),await p(()=>f(r[1].getBoundingClientRect().width).toBeGreaterThan(i[1]*2),{timeout:3e3}),await f(r[0].getBoundingClientRect().width).toBeLessThan(i[0]*.85),await f(m(r[1]).getByText(`Pet Insurance`)).toBeInTheDocument()}}),v=h.story({globals:{typeface:`inter-jakarta`}}),y=h.story({globals:{theme:`dark`}}),b=h.story({args:{...c(`paper`),designLayout:`cards`,heroPhoto:void 0}}),x=h.story({decorators:[e=>(0,d.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border`,children:(0,d.jsx)(e,{})})],play:async({canvas:e})=>{await f(e.queryByRole(`button`,{name:`Understand`})).toBeNull(),await f(e.getAllByRole(`heading`,{level:3,name:/Understand|Map the flow/})).toHaveLength(2)}}),S=[`Default`,`ProjectCardGrows`,`PreviousTypefaces`,`Dark`,`PaperImagery`,`OnPhone`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    const work = canvas.getByRole('list', { name: 'Selected work' });
    await expect(within(work).getAllByRole('link')).toHaveLength(7);
    await expect(within(work).getAllByRole('link')[0]).toHaveAttribute('href', '#/showcase/fusion-worldwide');
    await expect(canvas.getByRole('link', { name: 'TenFore Golf' })).toHaveAttribute('href', '#/work/tenfore-golf');
    await expect(canvas.getByRole('heading', { level: 1, name: 'Design systems, built as working code' })).toBeVisible();
    await expect(canvas.getByRole('img', { name: /Justin Girard sitting in the sand/ })).toBeVisible();
    // "What I design" is a list with one item open, linking to a case study.
    await expect(canvas.getByRole('button', { name: 'Design systems' })).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('link', { name: 'See TenFore Golf' })).toHaveAttribute('href', '#/work/tenfore-golf');
    // The sections run in the reference's order: cards, then the pinned steps, then the rest.
    const ids = [...canvasElement.querySelectorAll('main section')].map((section) => section.getAttribute('aria-labelledby') ?? 'facts');
    await expect(ids).toEqual(['about-title', 'about-work', 'about-process', 'about-design', 'about-logos', 'facts', 'about-audiences', 'about-closing']);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Understand' })).toHaveAttribute('aria-current', 'step'));
  },
})`,...g.input.parameters?.docs?.source},description:{story:`The whole page. Hover a project card; scroll down to the pinned "How I work" section.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, userEvent }) => {
    const work = canvas.getByRole('list', { name: 'Selected work' });
    const cards = within(work).getAllByRole('link');
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(0));
    const before = cards.map((card) => card.getBoundingClientRect().width);
    // The row reads where the pointer is, so the pointer goes to the middle of the card.
    const box = cards[1].getBoundingClientRect();
    await userEvent.pointer({ target: cards[1], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(before[1] * 2), { timeout: 3000 });
    await expect(cards[0].getBoundingClientRect().width).toBeLessThan(before[0] * 0.85);
    await expect(within(cards[1]).getByText('Pet Insurance')).toBeInTheDocument();
  },
})`,..._.input.parameters?.docs?.source},description:{story:`A hovered project card grows wide, the others narrow, and its pill shows the name and category.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({ globals: { typeface: 'inter-jakarta' } })`,...v.input.parameters?.docs?.source},description:{story:`The typefaces used until Dec 3 2026 (Inter headings, Plus Jakarta Sans body), for comparison.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({ globals: { theme: 'dark' } })`,...y.input.parameters?.docs?.source},description:{story:`Dark theme.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({ args: { ...homeDraft('paper'), designLayout: 'cards', heroPhoto: undefined } })`,...b.input.parameters?.docs?.source},description:{story:`The paper stills in place of the isometric figures, and "What I design" as picture cards.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Understand' })).toBeNull();
    await expect(canvas.getAllByRole('heading', { level: 3, name: /Understand|Map the flow/ })).toHaveLength(2);
  },
})`,...x.input.parameters?.docs?.source},description:{story:`Phone width (390px): project cards two per row, and the steps as a plain list.`,...x.input.parameters?.docs?.description}}}})))()}C();export{y as Dark,g as Default,x as OnPhone,b as PaperImagery,v as PreviousTypefaces,_ as ProjectCardGrows,S as __namedExportsOrder};