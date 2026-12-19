import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-0CB2prsV.js";import{n as o,t as s}from"./resume-marks-BMVTN8HW.js";import{a as c,i as l,n as u,r as d}from"./resume-sheets-BsL0D2WC.js";import{a as f,c as p,l as m,o as h,s as g,t as _,u as v}from"./justin-resume-sheets-DkBYyr6K.js";import{n as y,t as b}from"./sample-resume-BQLyNbo1.js";var x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{n(),i(),y(),v(),o(),c(),x=t(),r(),{expect:S,fn:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T=a.meta({title:`Shared Parts/Resume Sheets (two pages)`,component:d,parameters:{layout:`fullscreen`},args:{data:f,contacts:h,skillLines:p,titles:g,mark:(0,x.jsx)(u,{}),experienceNote:void 0,moreRoles:_,topSkills:m,onPages:C()},decorators:[e=>(0,x.jsx)(`div`,{className:`min-h-svh bg-neutral-200 p-8 print:bg-white print:p-0`,children:(0,x.jsx)(e,{})})]}),E=e=>w(()=>S(e.querySelectorAll(`.resume-page`).length).toBeGreaterThan(0),{timeout:5e3}).then(()=>[...e.querySelectorAll(`.resume-page`)]),D=T.story({play:async({canvas:e,canvasElement:t,args:n})=>{let r=await E(t);await S(r).toHaveLength(2),await S(n.onPages).toHaveBeenLastCalledWith(2);for(let e of r){await S(e.getBoundingClientRect().width).toBe(816),await S(e.getBoundingClientRect().height).toBe(l);let t=[...e.children].filter(e=>!e.hasAttribute(`data-resume-foot`));await S(t[t.length-1].getBoundingClientRect().bottom).toBeLessThanOrEqual(e.getBoundingClientRect().bottom-50),await S(e.querySelector(`[data-resume-foot]`)).toHaveTextContent(`Page ${r.indexOf(e)+1} / 2`)}await S(e.getByRole(`heading`,{level:1,name:`Justin Girard`})).toBeVisible(),await S(t.querySelector(`[data-resume-mark] svg`)).toHaveAttribute(`aria-hidden`,`true`);let i=t.querySelector(`[data-resume-mark]`).getBoundingClientRect();await S(Math.abs(i.width-i.height)).toBeLessThan(.5),await S(e.getAllByRole(`heading`,{level:2}).map(e=>e.firstChild?.textContent)).toEqual([`Summary`,`Work Experience`,`Education`,`Skills`]),await S(e.getByRole(`heading`,{level:2,name:/Work Experience/})).toHaveTextContent(/^Work Experience$/);let a=t.querySelector(`.resume-page article li`);await S(getComputedStyle(a).position).toBe(`static`),await S(getComputedStyle(a).display).toBe(`list-item`),await S(getComputedStyle(a).fontFamily).toMatch(/^"?DM Sans"?,/),await S(getComputedStyle(a,`::before`).content).toBe(`"• "`),await S(t.querySelector(`.resume-page article`).firstElementChild.textContent).toMatch(/^\S.* · .*\S (\w{3} )?(19|20)\d\d/),await S(t.querySelector(`[data-resume-contacts]`).textContent).toMatch(/\S · \S/);let o=[...t.querySelectorAll(`.resume-page article`)];await S(o).toHaveLength(n.data.experience.length);for(let e of o){await S(e.firstElementChild).toHaveTextContent(/·.*\b(19|20)\d\d\b/);let t=e.querySelector(`ul`);if(!t||!t.querySelector(`li`))continue;let n=e.querySelector(`h3`).getBoundingClientRect(),r=t.getBoundingClientRect();await S(r.top).toBeGreaterThanOrEqual(n.bottom-1),await S(Math.abs(r.left-n.left)).toBeLessThan(1)}await S(o.filter(e=>!e.querySelector(`li`))).toHaveLength(n.data.experience.filter(e=>e.bullets.length===0).length);let s=t.querySelector(`[data-resume-contacts]`);await S(s.getBoundingClientRect().top).toBeGreaterThan(e.getByRole(`heading`,{level:1}).getBoundingClientRect().bottom-1);for(let e of o){let t=e.querySelector(`li`);t&&await S(e.querySelector(`[data-role-about]`).getBoundingClientRect().bottom).toBeLessThanOrEqual(t.getBoundingClientRect().top+1)}await S(t.querySelectorAll(`[data-resume-top-skills] li`)).toHaveLength(n.topSkills.length),await S(r[0].querySelector(`[data-resume-runner]`)).toBeNull();let c=r[1].querySelector(`[data-resume-runner]`);await S(c).toHaveTextContent(/Justin Girard · Product Designer.*617-470-7879.*hello@girardjustin\.com/),await S(c).not.toHaveTextContent(/linkedin|Everett/);for(let e of c.children){let t=document.createRange();t.selectNodeContents(e),await S(new Set([...t.getClientRects()].filter(e=>e.width>0).map(e=>Math.round(e.top))).size).toBe(1)}await S(t.querySelectorAll(`mark`)).toHaveLength(0),await S(t.textContent).not.toContain(`[[`);let u=[...[...t.querySelectorAll(`article`)].find(e=>e.querySelector(`h3`)?.textContent?.includes(`Nimbus`)).querySelectorAll(`[data-role-links] a`)];await S(u.map(e=>e.textContent)).toEqual([`Product design system`,`Blog design system`]);for(let e of u)await S(e.href).toMatch(/^https:\/\/girardjustin1\.github\.io\//);await S(s).toHaveTextContent(/Everett, MA · Remote.*617-470-7879/)}}),O=T.story({args:{marks:s},play:async({canvasElement:e})=>{await E(e);let t=new Set;for(let n of s){let r=e.querySelector(`mark[data-mark="${n}"]`);await S(r).not.toBeNull(),t.add(getComputedStyle(r).textDecorationStyle)}await S(t.size).toBe(5),await S(e.querySelectorAll(`.resume-page`)).toHaveLength(2)}}),k=T.story({args:{marks:[`metric`]},play:async({canvasElement:e})=>{await E(e);let t=[...e.querySelectorAll(`mark`)];await S(t.length).toBeGreaterThan(10),await S(t.every(e=>e.dataset.mark===`metric`)).toBe(!0),await S(t.filter(e=>/\d/.test(e.textContent??``)).length).toBeGreaterThanOrEqual(10)}}),A=T.story({args:{data:{...b,experience:[{company:`Company Name`,title:`Job Title`,start:`Jan 2020`,end:`Present`,location:`City, ST`,bullets:[`Cut onboarding time 30% by redesigning the training plan with project managers in Figma and React 19.`]}]},contacts:[{label:`City, ST`},{label:`example.com`}],skillLines:[],titles:void 0,marks:s,terms:{tools:[`Figma`,`React 19`,`React`],soft:[`with project managers`]}},play:async({canvasElement:e})=>{await E(e);let t=t=>[...e.querySelectorAll(`mark[data-mark="${t}"]`)].map(e=>e.textContent);await S(t(`action`)).toEqual([`Cut`]),await S(t(`metric`)).toEqual([`30%`]),await S(t(`tool`)).toEqual([`Figma`,`React 19`]),await S(t(`soft`)).toEqual([`with project managers`]),await S(t(`win`).join(``)).toBe(` onboarding time `)}}),j=T.story({args:{data:{...b,experience:[{company:`Company Name`,title:`Job Title`,start:`Jan 2020`,end:`Present`,location:`City, ST`,bullets:[`Placeholder bullet for a role.`]}],projects:[{company:`Project Name`,title:``,start:`2025`,end:``,about:`Placeholder line on what the project is.`,bullets:[`Placeholder bullet for a project.`]}]},contacts:[{label:`City, ST`}],skillLines:[],titles:void 0},play:async({canvasElement:e})=>{await E(e);let t=[...e.querySelectorAll(`h2`)].map(e=>e.textContent?.trim());await S(t.indexOf(`Projects`)).toBeGreaterThan(t.indexOf(`Work Experience`)),await S([...e.querySelectorAll(`h3`)].map(e=>e.textContent)).toContain(`Project Name`)}}),M=[`Default`,`EveryKindLit`,`NumbersOnly`,`MarkedByRule`,`WithProjects`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement, args }) => {
    const pages = await pagesOf(canvasElement);
    await expect(pages).toHaveLength(2);
    await expect(args.onPages).toHaveBeenLastCalledWith(2);
    for (const page of pages) {
      await expect(page.getBoundingClientRect().width).toBe(SHEET_W);
      await expect(page.getBoundingClientRect().height).toBe(SHEET_H);
      // Nothing runs off the foot of a page, and each page says which it is.
      const words = [...page.children].filter((child) => !child.hasAttribute('data-resume-foot'));
      await expect(words[words.length - 1].getBoundingClientRect().bottom).toBeLessThanOrEqual(page.getBoundingClientRect().bottom - 50);
      await expect(page.querySelector('[data-resume-foot]')).toHaveTextContent(\`Page \${pages.indexOf(page) + 1} / 2\`);
    }
    // The name with the title under it, and the avatar beside them (a drawing, hidden from screen readers).
    await expect(canvas.getByRole('heading', { level: 1, name: 'Justin Girard' })).toBeVisible();
    await expect(canvasElement.querySelector('[data-resume-mark] svg')).toHaveAttribute('aria-hidden', 'true');
    // It is round, as the site's avatar is at rest.
    const face = canvasElement.querySelector('[data-resume-mark]')!.getBoundingClientRect();
    await expect(Math.abs(face.width - face.height)).toBeLessThan(0.5);
    await expect(canvas.getAllByRole('heading', { level: 2 }).map((title) => title.firstChild?.textContent)).toEqual(['Summary', 'Work Experience', 'Education', 'Skills']);
    // ATS: the heading reads as itself, with no note beside it (the summary carries "over a decade in design and technology").
    await expect(canvas.getByRole('heading', { level: 2, name: /Work Experience/ })).toHaveTextContent(/^Work Experience$/);
    // ATS: bullets are plain list items, not positioned boxes (Chrome prints positioned boxes last, which
    // moved every bullet away from its role in the PDF's text), and the sheets use static DM Sans, which
    // prints as TrueType rather than Type 3 glyphs.
    const bullet = canvasElement.querySelector<HTMLElement>('.resume-page article li')!;
    await expect(getComputedStyle(bullet).position).toBe('static');
    await expect(getComputedStyle(bullet).display).toBe('list-item');
    await expect(getComputedStyle(bullet).fontFamily).toMatch(/^"?DM Sans"?,/);
    // ATS: each bullet starts with a real "•" in the text, not a list marker parsers never see.
    await expect(getComputedStyle(bullet, '::before').content).toBe('"• "');
    // ATS: fields that layout keeps apart still have real spaces between them in the text, so a parser
    // reading the PDF's text layer never runs them together ("Inc.· Senior", "(Contract)Jul 2026").
    await expect(canvasElement.querySelector('.resume-page article')!.firstElementChild!.textContent).toMatch(/^\\S.* · .*\\S (\\w{3} )?(19|20)\\d\\d/);
    await expect(canvasElement.querySelector('[data-resume-contacts]')!.textContent).toMatch(/\\S · \\S/);
    // ATS: one column. A role's company, title and dates share its first line, and its bullets run
    // underneath at full width, never in a column beside them; no role is cut in two by a page.
    const roles = [...canvasElement.querySelectorAll<HTMLElement>('.resume-page article')];
    await expect(roles).toHaveLength(args.data.experience.length);
    for (const role of roles) {
      await expect(role.firstElementChild).toHaveTextContent(/·.*\\b(19|20)\\d\\d\\b/);
      // A role with no bullets yet (the freelance role at the top) is its head and company line alone.
      const ul = role.querySelector('ul');
      if (!ul || !ul.querySelector('li')) continue;
      const head = role.querySelector('h3')!.getBoundingClientRect();
      const list = ul.getBoundingClientRect();
      await expect(list.top).toBeGreaterThanOrEqual(head.bottom - 1);
      await expect(Math.abs(list.left - head.left)).toBeLessThan(1);
    }
    await expect(roles.filter((role) => !role.querySelector('li'))).toHaveLength(args.data.experience.filter((role) => role.bullets.length === 0).length);
    // ATS: the ways to reach him sit on one line under his name, with no column of their own.
    const reach = canvasElement.querySelector<HTMLElement>('[data-resume-contacts]')!;
    await expect(reach.getBoundingClientRect().top).toBeGreaterThan(canvas.getByRole('heading', { level: 1 }).getBoundingClientRect().bottom - 1);
    // Each role says in a line what the company is, before its bullets; a short list of top skills stands beside the summary.
    for (const role of roles) {
      const first = role.querySelector('li');
      if (first) await expect(role.querySelector('[data-role-about]')!.getBoundingClientRect().bottom).toBeLessThanOrEqual(first.getBoundingClientRect().top + 1);
    }
    await expect(canvasElement.querySelectorAll('[data-resume-top-skills] li')).toHaveLength(args.topSkills!.length);
    // The second page opens with one line: the name, the title and the ways to reach him.
    await expect(pages[0].querySelector('[data-resume-runner]')).toBeNull();
    // Since Dec 9 2026 only the phone and email follow the name and title there, so the line never wraps.
    const runner = pages[1].querySelector<HTMLElement>('[data-resume-runner]')!;
    await expect(runner).toHaveTextContent(/Justin Girard · Product Designer.*617-470-7879.*hello@girardjustin\\.com/);
    await expect(runner).not.toHaveTextContent(/linkedin|Everett/);
    // Each side of it (name and title; phone and email) sits on a single line.
    for (const side of runner.children) {
      const lines = document.createRange();
      lines.selectNodeContents(side);
      await expect(new Set([...lines.getClientRects()].filter((rect) => rect.width > 0).map((rect) => Math.round(rect.top))).size).toBe(1);
    }
    // As it prints: no marks, and no mark's markup left in the words.
    await expect(canvasElement.querySelectorAll('mark')).toHaveLength(0);
    await expect(canvasElement.textContent).not.toContain('[[');
    // Nimbus links to its two hosted design systems, as live text links under its company line. Found by its role:
    // since Rev 35 the first role is Self-employed, with its own client links.
    const nimbus = [...canvasElement.querySelectorAll<HTMLElement>('article')].find((role) => role.querySelector('h3')?.textContent?.includes('Nimbus'))!;
    const links = [...nimbus.querySelectorAll<HTMLAnchorElement>('[data-role-links] a')];
    await expect(links.map((link) => link.textContent)).toEqual(['Product design system', 'Blog design system']);
    for (const link of links) await expect(link.href).toMatch(/^https:\\/\\/girardjustin1\\.github\\.io\\//);
    // His phone number is on the public pages at his request (Dec 4 2026), with "Everett, MA · Remote" (Dec 5 2026).
    await expect(reach).toHaveTextContent(/Everett, MA · Remote.*617-470-7879/);
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Justin's resume: two Letter pages and no more, nothing lit.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { marks: MARK_KINDS },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const lines = new Set<string>();
    for (const kind of MARK_KINDS) {
      const mark = canvasElement.querySelector<HTMLElement>(\`mark[data-mark="\${kind}"]\`)!;
      await expect(mark).not.toBeNull();
      lines.add(getComputedStyle(mark).textDecorationStyle);
    }
    await expect(lines.size).toBe(5);
    // The marks do not move a line: still two pages.
    await expect(canvasElement.querySelectorAll('.resume-page')).toHaveLength(2);
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Every kind lit: each has a tint and its own style of underline, so they can be told apart without colour.`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { marks: ['metric'] },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const marks = [...canvasElement.querySelectorAll<HTMLElement>('mark')];
    await expect(marks.length).toBeGreaterThan(10);
    await expect(marks.every((mark) => mark.dataset.mark === 'metric')).toBe(true);
    // Many are figures; small counts are written as words ("three booking flows"), which is the house style.
    await expect(marks.filter((mark) => /\\d/.test(mark.textContent ?? '')).length).toBeGreaterThanOrEqual(10);
  },
})`,...k.input.parameters?.docs?.source},description:{story:`Only the numbers.`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    data: { ...SAMPLE_RESUME, experience: [{ company: 'Company Name', title: 'Job Title', start: 'Jan 2020', end: 'Present', location: 'City, ST', bullets: ['Cut onboarding time 30% by redesigning the training plan with project managers in Figma and React 19.'] }] },
    contacts: [{ label: 'City, ST' }, { label: 'example.com' }],
    skillLines: [],
    titles: undefined,
    marks: MARK_KINDS,
    terms: { tools: ['Figma', 'React 19', 'React'], soft: ['with project managers'] },
  },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const of = (kind: string) => [...canvasElement.querySelectorAll(\`mark[data-mark="\${kind}"]\`)].map((mark) => mark.textContent);
    await expect(of('action')).toEqual(['Cut']);
    await expect(of('metric')).toEqual(['30%']);
    await expect(of('tool')).toEqual(['Figma', 'React 19']);
    await expect(of('soft')).toEqual(['with project managers']);
    await expect(of('win').join('')).toBe(' onboarding time ');
  },
})`,...A.input.parameters?.docs?.source},description:{story:`Bullets with no marks of their own (placeholder words) are marked by rule: the first word is the
action, counts and shares are numbers, the given terms are skills, and what stands before " by "
is the result.`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    data: {
      ...SAMPLE_RESUME,
      experience: [{ company: 'Company Name', title: 'Job Title', start: 'Jan 2020', end: 'Present', location: 'City, ST', bullets: ['Placeholder bullet for a role.'] }],
      projects: [{ company: 'Project Name', title: '', start: '2025', end: '', about: 'Placeholder line on what the project is.', bullets: ['Placeholder bullet for a project.'] }],
    },
    contacts: [{ label: 'City, ST' }],
    skillLines: [],
    titles: undefined,
  },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const headings = [...canvasElement.querySelectorAll('h2')].map((h) => h.textContent?.trim());
    await expect(headings.indexOf('Projects')).toBeGreaterThan(headings.indexOf('Work Experience'));
    await expect([...canvasElement.querySelectorAll('h3')].map((h) => h.textContent)).toContain('Project Name');
  },
})`,...j.input.parameters?.docs?.source},description:{story:`A tailored resume can carry projects: a plain "Projects" heading after the experience (in reading order, for
screening software), each project set like a role, with no title needed. The live resume has none, so it never
shows this section. Placeholder content only.`,...j.input.parameters?.docs?.description}}}})))()}N();export{D as Default,O as EveryKindLit,A as MarkedByRule,k as NumbersOnly,j as WithProjects,M as __namedExportsOrder};