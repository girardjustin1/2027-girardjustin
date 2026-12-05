import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{n as o,t as s}from"./createLucideIcon-BB8rLzKQ.js";import{i as c,n as l,r as u}from"./site-shell-CPnycjuW.js";var d,f;function p(){return(p=e((()=>{o(),d={name:`mail`,size:24,node:[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]},d.node,f=s(d)})))()}var m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),p(),i(),c(),m=t(),r(),{expect:h,userEvent:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=a.meta({title:`Shared Parts/Site Shell`,component:u,parameters:{layout:`fullscreen`},args:{brand:`JG`,brandName:`Justin Girard`,links:[{label:`Work`,href:`#work`},{label:`About`,href:`#about`,active:!0},{label:`Resume`,href:`#resume`}],onToggleTheme:()=>document.documentElement.classList.toggle(`dark`)}}),y=v.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Justin Girard`});await h(t).toHaveTextContent(`JG`),await h(e.getByRole(`link`,{name:`About`})).toHaveAttribute(`aria-current`,`page`)}}),b=v.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Justin Girard`});await g.hover(t),await _(()=>h(t).toHaveTextContent(`Justin Girard`),{timeout:3e3})}}),x=v.story({play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Justin Girard`});await g.hover(t),await _(()=>h(t).toHaveTextContent(`Justin Girard`),{timeout:3e3}),await g.unhover(t),await _(()=>h(t).toHaveTextContent(/^JG$/),{timeout:3e3})}}),S=v.story({decorators:[e=>(0,m.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full border-x border-border`,children:(0,m.jsx)(e,{})})]}),C=v.story({args:{brandName:void 0}}),w=v.story({render:()=>(0,m.jsx)(l,{note:`© 2027 Justin Girard`,links:[{label:`LinkedIn`,href:`https://www.linkedin.com/`},{label:`Email`,href:`mailto:hello@example.com`,icon:(0,m.jsx)(f,{})}]})}),T=[`Nav`,`NavBrandHovered`,`NavBrandFoldsBack`,`NavOnPhone`,`NavPlainBrand`,`Footer`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await expect(brand).toHaveTextContent('JG');
    await expect(canvas.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  },
})`,...y.input.parameters?.docs?.source},description:{story:`The global nav. Hover or tab to "JG" and it decodes into the full name.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent('Justin Girard'), { timeout: 3000 });
  },
})`,...b.input.parameters?.docs?.source},description:{story:`Hovering the initials: they scramble, then resolve into the name, like the home headline.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent('Justin Girard'), { timeout: 3000 });
    await userEvent.unhover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^JG$/), { timeout: 3000 });
  },
})`,...x.input.parameters?.docs?.source},description:{story:`Leaving the brand folds the name back into the initials.`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
})`,...S.input.parameters?.docs?.source},description:{story:`The bar at phone width (390px). Hover does not exist on touch, so the initials stay.`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({ args: { brandName: undefined } })`,...C.input.parameters?.docs?.source},description:{story:`Plain brand without a name to reveal (any node works as the brand).`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <SiteFooter
      note="© 2027 Justin Girard"
      links={[
        { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
        { label: 'Email', href: 'mailto:hello@example.com', icon: <Mail /> },
      ]}
    />
  ),
})`,...w.input.parameters?.docs?.source}}}})))()}E();export{w as Footer,y as Nav,x as NavBrandFoldsBack,b as NavBrandHovered,S as NavOnPhone,C as NavPlainBrand,T as __namedExportsOrder};