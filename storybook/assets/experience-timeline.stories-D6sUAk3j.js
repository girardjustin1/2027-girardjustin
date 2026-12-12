import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{l as o,r as s}from"./justin-resume-sheets-DsKPsjOg.js";import{n as c,r as l,t as u}from"./experience-timeline-CIuHlaVT.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),o(),c(),d=t(),r(),{expect:f}=__STORYBOOK_MODULE_TEST__,p=a.meta({title:`Landing Page/Experience Timeline`,component:u,parameters:{layout:`padded`},args:{roles:s.experience},decorators:[e=>(0,d.jsx)(`div`,{className:`mx-auto max-w-[1100px] bg-background py-10 font-sans text-foreground`,children:(0,d.jsx)(e,{})})]}),m=p.story({play:async({canvas:e,canvasElement:t})=>{let n=t.querySelectorAll(`[data-experience-timeline] > li`);await f(n).toHaveLength(s.experience.length),await f(e.queryAllByRole(`button`)).toHaveLength(0);let r=s.experience.find(e=>e.bullets.length>0);await f(e.getByRole(`heading`,{level:3,name:new RegExp(r.company)})).toHaveTextContent(r.title),await f(e.getByText(r.bullets[0])).toBeVisible(),await f(e.getByText(`${r.start} to ${r.end}`)).toBeVisible();for(let e of s.experience)await f(t.querySelector(`#role-${l(e.company)}`)).not.toBeNull()}}),h=p.story({args:{roles:[{...s.experience[0],bullets:[]},s.experience[1]]},play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-experience-timeline] > li`);await f(t).toHaveLength(2),await f(t[0].querySelector(`ul`)).toBeNull()}}),g=p.story({args:{roles:s.experience.slice(0,2).map((e,t)=>({...e,bullets:[],about:[`Concurrent contract; publisher ad platform, design systems for its product and blog.`,`Concurrent contract; event hotel booking platform.`][t]}))},play:async({canvas:e,canvasElement:t})=>{let n=t.querySelectorAll(`[data-experience-timeline] > li`);await f(n[0].querySelector(`ul`)).toBeNull();let r=e.getByText(/publisher ad platform/);await f(r).toBeVisible();let i=n[0].querySelector(`p`);await f(i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()}}),_=p.story({args:{roles:[{...s.experience[0],links:[{label:`View Storybook`,href:`https://girardjustin1.github.io/nimbus-webflow/`}]},{...s.experience[1],links:void 0}]},play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`View Storybook`});await f(t).toHaveAttribute(`href`,`https://girardjustin1.github.io/nimbus-webflow/`),await f(t).toHaveAttribute(`target`,`_blank`),await f(e.getAllByRole(`link`)).toHaveLength(1)}}),v=p.story({args:{roles:s.experience.slice(0,1)}}),y=p.story({decorators:[e=>(0,d.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5`,children:(0,d.jsx)(e,{})})]}),b=[`Default`,`RoleWithoutBullets`,`WithCompanyLines`,`RoleWithALink`,`OneRole`,`OnPhone`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-experience-timeline] > li');
    await expect(entries).toHaveLength(JUSTIN_RESUME.experience.length);
    await expect(canvas.queryAllByRole('button')).toHaveLength(0);
    // The first role with bullets (the freelance role at the top has none yet).
    const first = JUSTIN_RESUME.experience.find((role) => role.bullets.length > 0)!;
    await expect(canvas.getByRole('heading', { level: 3, name: new RegExp(first.company) })).toHaveTextContent(first.title);
    await expect(canvas.getByText(first.bullets[0])).toBeVisible();
    await expect(canvas.getByText(\`\${first.start} to \${first.end}\`)).toBeVisible();
    // Each entry can be led to by an address.
    for (const role of JUSTIN_RESUME.experience) await expect(canvasElement.querySelector(\`#role-\${roleSlug(role.company)}\`)).not.toBeNull();
  },
})`,...m.input.parameters?.docs?.source},description:{story:`Every role given, in the order given, with its bullets in view and nothing to press.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { roles: [{ ...JUSTIN_RESUME.experience[0], bullets: [] }, JUSTIN_RESUME.experience[1]] },
  play: async ({ canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-experience-timeline] > li');
    await expect(entries).toHaveLength(2);
    await expect(entries[0].querySelector('ul')).toBeNull();
  },
})`,...h.input.parameters?.docs?.source},description:{story:`A role with nothing listed under it is its heading and dates alone.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    roles: JUSTIN_RESUME.experience.slice(0, 2).map((role, i) => ({
      ...role,
      bullets: [],
      about: ['Concurrent contract; publisher ad platform, design systems for its product and blog.', 'Concurrent contract; event hotel booking platform.'][i],
    })),
  },
  play: async ({ canvas, canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-experience-timeline] > li');
    await expect(entries[0].querySelector('ul')).toBeNull();
    const line = canvas.getByText(/publisher ad platform/);
    await expect(line).toBeVisible();
    // The line sits under the dates.
    const dates = entries[0].querySelector('p')!;
    await expect(dates.compareDocumentPosition(line) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  },
})`,...g.input.parameters?.docs?.source},description:{story:`Each role with its one-line company description in place of bullets, as the About page shows them.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { roles: [{ ...JUSTIN_RESUME.experience[0], links: [{ label: 'View Storybook', href: 'https://girardjustin1.github.io/nimbus-webflow/' }] }, { ...JUSTIN_RESUME.experience[1], links: undefined }] },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'View Storybook' });
    await expect(link).toHaveAttribute('href', 'https://girardjustin1.github.io/nimbus-webflow/');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(canvas.getAllByRole('link')).toHaveLength(1);
  },
})`,..._.input.parameters?.docs?.source},description:{story:`A role can carry links to see its work; they open in a new tab.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({ args: { roles: JUSTIN_RESUME.experience.slice(0, 1) } })`,...v.input.parameters?.docs?.source},description:{story:`One role: a ring and no line below it.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5">
        <Story />
      </div>
    ),
  ],
})`,...y.input.parameters?.docs?.source},description:{story:`Phone width (390px).`,...y.input.parameters?.docs?.description}}}})))()}x();export{m as Default,y as OnPhone,v as OneRole,_ as RoleWithALink,h as RoleWithoutBullets,g as WithCompanyLines,b as __namedExportsOrder};