import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,K as n,n as r,r as i}from"./iframe-DVOkPUwT.js";import{n as a,t as o}from"./showcase-UEwFce5R.js";import{i as s,t as c}from"./showcase-legacy-D78SjqY6.js";var l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),r(),s(),a(),n(),{expect:l,userEvent:u,waitFor:d,within:f}=__STORYBOOK_MODULE_TEST__,p=i.meta({title:`Showcase (new base)/Screens`,component:o,parameters:{layout:`fullscreen`},args:c}),m=p.story({play:async({canvas:e})=>{await l(e.getByRole(`button`,{name:/Justin Girard, Product Designer/})).toBeVisible();let t=e.getAllByLabelText(/picture 1 of/);await l(t).toHaveLength(7);for(let e of t)await l(e).toHaveAttribute(`aria-hidden`,`true`);await d(()=>l(e.getByRole(`img`,{name:/Angled collage of Fusion Worldwide/})).toBeVisible())}}),h=p.story({args:{initial:{project:3}},play:async({canvas:e})=>{let t=e.getAllByRole(`button`,{name:/^TowerIQ, picture/})[0];await l(parseFloat(getComputedStyle(t).borderTopLeftRadius)).toBeGreaterThan(0),await l(getComputedStyle(t).clipPath).toContain(`round`)}}),g=p.story({args:{initial:{project:0}},play:async({canvas:e})=>{let t=c.projects[0],n=e.getByRole(`button`,{name:`Scroll for details`});await l(n).toHaveAttribute(`aria-haspopup`,`dialog`),await l(n).toHaveAttribute(`aria-expanded`,`false`),await l(e.queryByRole(`dialog`)).toBeNull(),await u.click(n);let r=await e.findByRole(`dialog`,{name:`${t.name}: Project details`});await d(()=>l(r).toBeVisible()),await l(r).toHaveFocus(),await l(n).toHaveAttribute(`aria-expanded`,`true`),await l(f(r).getByRole(`heading`,{level:2,name:t.name})).toBeVisible(),await l(f(r).getByText(`Area:`).nextElementSibling).toHaveTextContent(t.category),await l(f(r).getByText(`When:`).nextElementSibling).toHaveTextContent(t.years),await l(f(r).getByRole(`img`,{name:t.cover.alt})).toBeVisible();for(let e of t.sections)await l(f(r).getByRole(`heading`,{level:3,name:e.label})).toBeVisible(),await l(f(r).getByText(e.kind===`pills`?e.items.join(` · `):e.items[0])).toBeVisible();await l(e.queryByRole(`button`,{name:RegExp(`^${t.name}, picture`)})).toBeNull(),await u.keyboard(`{Escape}`),await d(()=>l(e.queryByRole(`dialog`)).toBeNull()),await d(()=>l(n).toHaveFocus()),await l(n).toHaveAttribute(`aria-expanded`,`false`),await l(e.getAllByRole(`button`,{name:RegExp(`^${t.name}, picture`)})).toHaveLength(t.shots.length)}}),_=p.story({args:{initial:{project:0,shot:4}},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:/picture 5 of 12/});await l(t).toHaveAttribute(`aria-current`,`true`);let n=new DOMMatrixReadOnly(getComputedStyle(t).transform).a;await l(parseFloat(getComputedStyle(t).borderTopLeftRadius)*n).toBeGreaterThanOrEqual(13.9),await u.keyboard(`{ArrowRight}`),await d(()=>l(e.getByRole(`button`,{name:/picture 6 of 12/})).toHaveAttribute(`aria-current`,`true`))}}),v=p.story({args:{initial:{about:!0}},play:async({canvas:e})=>{await l(e.getByRole(`region`,{name:`About`})).toBeVisible(),await l(e.getByRole(`button`,{name:`About`})).toHaveAttribute(`aria-pressed`,`true`)}}),y=p.story({play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Resume`});await u.click(t),await l(t).toHaveAttribute(`aria-pressed`,`true`),await d(()=>l(e.getByRole(`region`,{name:`Resume`})).toBeVisible());let n=f(e.getByRole(`region`,{name:`Resume`}));await d(()=>l(n.getAllByRole(`region`,{name:/Resume page \d of 2/})).toHaveLength(2),{timeout:5e3}),await l(n.getByRole(`heading`,{name:/Work Experience/})).toBeVisible(),await l(n.getByText(/· Senior Product Designer/)).toBeInTheDocument(),await l(n.getByRole(`link`,{name:`Download PDF`})).toHaveAttribute(`download`),await l(n.queryAllByRole(`button`)).toHaveLength(0),await u.click(e.getByRole(`button`,{name:`About`})),await d(()=>l(e.getByRole(`region`,{name:`About`})).toBeVisible()),await l(t).toHaveAttribute(`aria-pressed`,`false`)}}),b=p.story({args:{resume:void 0,leftLink:{label:`Resume`,href:`#/resume`}},play:async({canvas:e})=>{await l(e.getByRole(`link`,{name:`Resume`})).toHaveAttribute(`href`,`#/resume`)}}),x=[`Home`,`Project`,`ProjectDetails`,`Filmstrip`,`About`,`Resume`,`ResumeAsLink`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Justin Girard, Product Designer/ })).toBeVisible();
    // Every project's pictures wait folded under its cover, hidden from screen readers until it opens.
    const folded = canvas.getAllByLabelText(/picture 1 of/);
    await expect(folded).toHaveLength(7);
    for (const picture of folded) await expect(picture).toHaveAttribute('aria-hidden', 'true');
    // The covers rise in on load, so the first one takes a moment to show.
    await waitFor(() => expect(canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ })).toBeVisible());
  },
})`,...m.input.parameters?.docs?.source},description:{story:`The work on one screen. The covers are tall round cards in rows of four, so seven sit as four
and three (the seventh is a placeholder for now); scroll down for the second row. They rise in one
after another on load. A hovered or focused cover grows wide while the others in its row narrow,
and shows its name on a pill. Click one to open it.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 3 } },
  play: async ({ canvas }) => {
    const picture = canvas.getAllByRole('button', { name: /^TowerIQ, picture/ })[0];
    await expect(parseFloat(getComputedStyle(picture).borderTopLeftRadius)).toBeGreaterThan(0);
    await expect(getComputedStyle(picture).clipPath).toContain('round');
  },
})`,...h.input.parameters?.docs?.source},description:{story:`A project already open: its pictures in a mosaic, each with round corners.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 0 } },
  play: async ({ canvas }) => {
    const project = LEGACY_SHOWCASE.projects[0];
    const button = canvas.getByRole('button', { name: 'Scroll for details' });
    await expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('dialog')).toBeNull();

    await userEvent.click(button);
    const sheet = await canvas.findByRole('dialog', { name: \`\${project.name}: Project details\` });
    await waitFor(() => expect(sheet).toBeVisible());
    await expect(sheet).toHaveFocus();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(within(sheet).getByRole('heading', { level: 2, name: project.name })).toBeVisible();
    await expect(within(sheet).getByText('Area:').nextElementSibling).toHaveTextContent(project.category);
    await expect(within(sheet).getByText('When:').nextElementSibling).toHaveTextContent(project.years!);
    await expect(within(sheet).getByRole('img', { name: project.cover.alt })).toBeVisible();
    for (const section of project.sections) {
      await expect(within(sheet).getByRole('heading', { level: 3, name: section.label })).toBeVisible();
      await expect(within(sheet).getByText(section.kind === 'pills' ? section.items.join(' · ') : section.items[0])).toBeVisible();
    }
    // The pictures stay behind the sheet, out of reach.
    await expect(canvas.queryByRole('button', { name: new RegExp(\`^\${project.name}, picture\`) })).toBeNull();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(button).toHaveFocus());
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getAllByRole('button', { name: new RegExp(\`^\${project.name}, picture\`) })).toHaveLength(project.shots.length);
  },
})`,...g.input.parameters?.docs?.source},description:{story:`One large button under the pictures opens the project's details: a dark sheet with the name, the
area and dates, the cover and every section. Escape closes it and the button has the keyboard again.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    const picture = canvas.getByRole('button', { name: /picture 5 of 12/ });
    await expect(picture).toHaveAttribute('aria-current', 'true');
    // Round corners here too, larger than in the mosaic: on screen they are at least 14px.
    const scale = new DOMMatrixReadOnly(getComputedStyle(picture).transform).a;
    await expect(parseFloat(getComputedStyle(picture).borderTopLeftRadius) * scale).toBeGreaterThanOrEqual(13.9);
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(canvas.getByRole('button', { name: /picture 6 of 12/ })).toHaveAttribute('aria-current', 'true'));
  },
})`,..._.input.parameters?.docs?.source},description:{story:`A picture opens into a filmstrip, with round corners. Arrow keys glide to the next picture.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { about: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'About' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'About' })).toHaveAttribute('aria-pressed', 'true');
  },
})`,...v.input.parameters?.docs?.source},description:{story:`About sits over the blurred covers.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Resume' });
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Resume' })).toBeVisible());
    // The resume is two Letter pages across most of the window, with a link that downloads the file.
    const sheet = within(canvas.getByRole('region', { name: 'Resume' }));
    await waitFor(() => expect(sheet.getAllByRole('region', { name: /Resume page \\d of 2/ })).toHaveLength(2), { timeout: 5000 });
    await expect(sheet.getByRole('heading', { name: /Work Experience/ })).toBeVisible();
    await expect(sheet.getByText(/· Senior Product Designer/)).toBeInTheDocument();
    await expect(sheet.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('download');
    await expect(sheet.queryAllByRole('button')).toHaveLength(0);
    // About takes its place; the two never show together.
    await userEvent.click(canvas.getByRole('button', { name: 'About' }));
    await waitFor(() => expect(canvas.getByRole('region', { name: 'About' })).toBeVisible());
    await expect(button).toHaveAttribute('aria-pressed', 'false');
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Resume opens in the same overlay as About, from the left of the top bar.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { resume: undefined, leftLink: { label: 'Resume', href: '#/resume' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '#/resume');
  },
})`,...b.input.parameters?.docs?.source},description:{story:`Without a resume to show, the left of the bar can be a plain link.`,...b.input.parameters?.docs?.description}}}})))()}S();export{v as About,_ as Filmstrip,m as Home,h as Project,g as ProjectDetails,y as Resume,b as ResumeAsLink,x as __namedExportsOrder};