import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,K as n,n as r,r as i}from"./iframe-BkyBu1WO.js";import{n as a,t as o}from"./showcase-Dy5RQ-i1.js";import{a as s,i as c,l,o as u,s as d,t as f}from"./showcase-legacy-DYxgnGv1.js";async function p(e,t){let n=e.getBoundingClientRect();await m(Math.abs(n.left+n.width/2-window.innerWidth/2)).toBeLessThan(2);let r=[...new Set(t.map(e=>Math.round(e.getBoundingClientRect().top)))].sort((e,t)=>e-t);await m(r).toHaveLength(3),await m(Math.round(n.top)).toBe(r[1])}var m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),r(),c(),l(),a(),n(),{expect:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g=i.meta({title:`Showcase (new base)/Storybook Links`,component:o,parameters:{layout:`fullscreen`},args:{...f,projects:[d,u],showDetails:!1}}),_=g.story({args:{location:{project:`rollin-asia`,shot:null,overlay:null}},play:async({canvas:e})=>{let t=await e.findByRole(`link`,{name:/^View the Rollin’ Asia Storybook/});await h(()=>m(t).toBeVisible()),await m(t).toHaveAttribute(`href`,`https://rollinasia-storybook.vercel.app/`),await m(t).toHaveAttribute(`target`,`_blank`);let n=e.getByRole(`link`,{name:/^Visit Rollin’ Asia/});await m(n).toHaveAttribute(`href`,`https://rollinasiarestaurant.com/`),await m(n).toHaveAttribute(`target`,`_blank`),await m(e.queryByRole(`button`,{name:`Scroll for details`})).toBeNull();let r=e.getAllByRole(`button`,{name:/^Rollin’ Asia, picture \d of 9/});await m(r).toHaveLength(9),await h(()=>p(e.getByRole(`button`,{name:/^Rollin’ Asia, picture 1 of 9/}),r))}}),v=g.story({args:{location:{project:`nimbus-design-systems`,shot:null,overlay:null}},play:async({canvas:e})=>{await m(await e.findByRole(`link`,{name:/^Read the Nimbus case study/})).toHaveAttribute(`href`,`#/work/nimbus`);let t=await e.findByRole(`link`,{name:/^View the Nimbus product Storybook/});await h(()=>m(t).toBeVisible()),await m(t).toHaveAttribute(`href`,`https://girardjustin1.github.io/nimbus-v1/`),await m(e.getByRole(`link`,{name:/^View the Nimbus blog Storybook/})).toHaveAttribute(`href`,`https://girardjustin1.github.io/nimbus-webflow/`)}}),y=g.story({args:{projects:[s,u],location:{project:`eventpipe`,shot:null,overlay:null}},play:async({canvas:e})=>{let t=await e.findByRole(`link`,{name:/^Read the EventPipe case study/});await h(()=>m(t).toBeVisible()),await m(t).toHaveAttribute(`href`,`https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/start-here-overview--docs`),await m(e.queryByRole(`link`,{name:/Storybook/})).toBeNull();let n=e.getAllByRole(`button`,{name:/^EventPipe, picture \d+ of 9/});await m(n).toHaveLength(9),await h(()=>p(e.getByRole(`button`,{name:/^EventPipe, picture 1 of 9/}),n))}}),b=[`OneStorybook`,`TwoStorybooks`,`NinePictures`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { location: { project: 'rollin-asia', shot: null, overlay: null } },
  play: async ({ canvas }) => {
    const link = await canvas.findByRole('link', { name: /^View the Rollin’ Asia Storybook/ });
    await waitFor(() => expect(link).toBeVisible());
    await expect(link).toHaveAttribute('href', 'https://rollinasia-storybook.vercel.app/');
    await expect(link).toHaveAttribute('target', '_blank');
    const site = canvas.getByRole('link', { name: /^Visit Rollin’ Asia/ });
    await expect(site).toHaveAttribute('href', 'https://rollinasiarestaurant.com/');
    await expect(site).toHaveAttribute('target', '_blank');
    // No details sheet: nothing under the pictures but the links.
    await expect(canvas.queryByRole('button', { name: 'Scroll for details' })).toBeNull();
    const pictures = canvas.getAllByRole('button', { name: /^Rollin’ Asia, picture \\d of 9/ });
    await expect(pictures).toHaveLength(9);
    await waitFor(() => expectInTheMiddle(canvas.getByRole('button', { name: /^Rollin’ Asia, picture 1 of 9/ }), pictures));
  },
})`,..._.input.parameters?.docs?.source},description:{story:`One Storybook: Rollin’ Asia's nine pictures in three rows of three, with the restaurant's site and its Storybook linked under them.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { location: { project: 'nimbus-design-systems', shot: null, overlay: null } },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('link', { name: /^Read the Nimbus case study/ })).toHaveAttribute('href', '#/work/nimbus');
    const product = await canvas.findByRole('link', { name: /^View the Nimbus product Storybook/ });
    await waitFor(() => expect(product).toBeVisible());
    await expect(product).toHaveAttribute('href', 'https://girardjustin1.github.io/nimbus-v1/');
    await expect(canvas.getByRole('link', { name: /^View the Nimbus blog Storybook/ })).toHaveAttribute('href', 'https://girardjustin1.github.io/nimbus-webflow/');
  },
})`,...v.input.parameters?.docs?.source},description:{story:`Two Storybooks side by side: Nimbus has one for the product and one for the blog, after its written case study.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { projects: [EVENTPIPE_WORK, NIMBUS_WORK], location: { project: 'eventpipe', shot: null, overlay: null } },
  play: async ({ canvas }) => {
    const caseStudy = await canvas.findByRole('link', { name: /^Read the EventPipe case study/ });
    await waitFor(() => expect(caseStudy).toBeVisible());
    await expect(caseStudy).toHaveAttribute('href', 'https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/start-here-overview--docs');
    await expect(canvas.queryByRole('link', { name: /Storybook/ })).toBeNull();
    const pictures = canvas.getAllByRole('button', { name: /^EventPipe, picture \\d+ of 9/ });
    await expect(pictures).toHaveLength(9);
    await waitFor(() => expectInTheMiddle(canvas.getByRole('button', { name: /^EventPipe, picture 1 of 9/ }), pictures));
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Nine pictures (EventPipe, Dec 8 2026): three rows round the middle, the logo picture in the exact middle, and its case study linked under them (the only link since Dec 9 2026).`,...y.input.parameters?.docs?.description}}}})))()}x();export{y as NinePictures,_ as OneStorybook,v as TwoStorybooks,b as __namedExportsOrder};