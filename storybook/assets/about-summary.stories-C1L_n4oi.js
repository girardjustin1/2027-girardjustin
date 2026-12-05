import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{a as o,n as s,o as c,r as l,s as u,t as d}from"./about-summary-DUYQuhEH.js";import{i as f,n as p,r as m,t as h}from"./about-summary-nryDymGy.js";var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),u(),p(),f(),g=t(),r(),{expect:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y=a.meta({title:`Showcase (new base)/Drafts/About Page`,component:h,parameters:{layout:`fullscreen`},args:l}),b=y.story({play:async({canvas:e,canvasElement:t})=>{await _(e.getByRole(`heading`,{level:1,name:`Product design and design systems`})).toBeVisible(),await _(e.getAllByRole(`article`)).toHaveLength(7),await _(e.getAllByRole(`listitem`).filter(e=>e.closest(`ol`))).toHaveLength(5),await _(e.getByRole(`link`,{name:`LinkedIn`})).toHaveAttribute(`href`,`https://www.linkedin.com/in/girardjustin/`),await _(e.getByRole(`img`,{name:`DraftKings`})).toBeInTheDocument(),await _(e.queryByRole(`heading`,{name:`Feedback`})).not.toBeInTheDocument();let n=t.querySelectorAll(`.line-art`);await _(n).toHaveLength(5);let r=n[4];r.scrollIntoView({block:`center`}),await v(()=>_(r).toHaveAttribute(`data-drawn`,`true`))}}),x=y.story({args:c({hero:`paper`,design:`paper`,process:`paper`}),play:async({canvasElement:e})=>{await _(e.querySelectorAll(`.line-art`)).toHaveLength(0),await _(e.querySelectorAll(`main img[alt=""]`)).toHaveLength(10)}}),S=y.story({args:c({hero:`line`,design:`line`,process:`line`}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.line-art`);await _(t).toHaveLength(10),await v(()=>_(t[0]).toHaveAttribute(`data-drawn`,`true`))}}),C=y.story({args:{quotes:{title:`Feedback`,items:[1,2,3].map(e=>({quote:`Placeholder ${e}. A recommendation from LinkedIn goes here, word for word.`,name:`Name to come`,role:`Role and company to come`}))}},play:async({canvas:e})=>{await _(e.getByRole(`heading`,{name:`Feedback`})).toBeVisible(),await _(e.getAllByRole(`figure`)).toHaveLength(3)}}),w=y.story({globals:{theme:`dark`}}),T=y.story({decorators:[e=>(0,g.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full border-x border-border`,children:(0,g.jsx)(e,{})})]}),E=[{name:`Paper`,note:`Cut-paper stills. Full set of ten. Used for the hero and "What I design".`,set:`paper`},{name:`Line`,note:`SVG icons that draw themselves. Full set of ten. Used for the process steps.`,set:`line`}],D=y.story({parameters:{controls:{disable:!0}},render:()=>(0,g.jsxs)(`div`,{className:`min-h-svh bg-background px-[clamp(20px,4vw,64px)] py-12 text-foreground`,children:[E.map(e=>(0,g.jsxs)(`section`,{"aria-label":e.name,className:`mb-14`,children:[(0,g.jsx)(`h2`,{className:`font-heading text-2xl font-medium`,children:e.name}),(0,g.jsx)(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:e.note}),(0,g.jsx)(`ul`,{className:`m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-5`,children:d.map(t=>{let n=o(e.set,t);return(0,g.jsxs)(`li`,{children:[(0,g.jsxs)(`div`,{className:`aspect-[1024/688] overflow-hidden rounded-2xl bg-muted`,children:[n.kind===`image`&&(0,g.jsx)(`img`,{src:n.src,alt:``,className:`size-full object-cover`}),n.kind===`line`&&(0,g.jsx)(m,{svg:n.svg,className:`[--line-art-surface:var(--card)]`})]}),(0,g.jsx)(`p`,{className:`mt-2 font-mono text-xs text-muted-foreground`,children:t})]},t)})})]},e.name)),(0,g.jsxs)(`section`,{"aria-label":`Not taken further`,children:[(0,g.jsx)(`h2`,{className:`font-heading text-2xl font-medium`,children:`Not taken further`}),(0,g.jsx)(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:`Test images only: a dark direction and a flat one. Either can be made into a full set.`}),(0,g.jsx)(`ul`,{className:`m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-5`,children:Object.entries(s).map(([e,t])=>(0,g.jsxs)(`li`,{children:[(0,g.jsx)(`img`,{src:t,alt:``,className:`aspect-[1024/688] w-full rounded-2xl object-cover`}),(0,g.jsx)(`p`,{className:`mt-2 font-mono text-xs text-muted-foreground`,children:e})]},e))})]})]}),play:async({canvasElement:e})=>{await _(e.querySelectorAll(`.line-art`)).toHaveLength(10),await _(e.querySelectorAll(`img`)).toHaveLength(13)}}),O=[`Default`,`PaperImagery`,`LineImagery`,`WithFeedbackPlaceholders`,`DarkTheme`,`OnPhone`,`ImageryDirections`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Product design and design systems' })).toBeVisible();
    await expect(canvas.getAllByRole('article')).toHaveLength(7);
    await expect(canvas.getAllByRole('listitem').filter((li) => li.closest('ol'))).toHaveLength(5);
    await expect(canvas.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/girardjustin/');
    await expect(canvas.getByRole('img', { name: 'DraftKings' })).toBeInTheDocument();
    // No feedback section until there are real recommendations to show.
    await expect(canvas.queryByRole('heading', { name: 'Feedback' })).not.toBeInTheDocument();

    // A process icon waits until it is scrolled to, then plays.
    const icons = canvasElement.querySelectorAll<HTMLElement>('.line-art');
    await expect(icons).toHaveLength(5);
    const last = icons[4];
    last.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(last).toHaveAttribute('data-drawn', 'true'));
  },
})`,...b.input.parameters?.docs?.source},description:{story:`The recommended mix: cut-paper stills for the hero and "What I design", and line icons for the
five process steps. Each icon draws itself the first time it scrolls into view.`,...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: aboutSummary({ hero: 'paper', design: 'paper', process: 'paper' }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.line-art')).toHaveLength(0);
    await expect(canvasElement.querySelectorAll('main img[alt=""]')).toHaveLength(10);
  },
})`,...x.input.parameters?.docs?.source},description:{story:`Every picture from the cut-paper set.`,...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: aboutSummary({ hero: 'line', design: 'line', process: 'line' }),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.line-art');
    await expect(icons).toHaveLength(10);
    // The hero icon is on screen at load, so it plays straight away.
    await waitFor(() => expect(icons[0]).toHaveAttribute('data-drawn', 'true'));
  },
})`,...S.input.parameters?.docs?.source},description:{story:`Every picture from the line set, all animated.`,...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    quotes: {
      title: 'Feedback',
      items: [1, 2, 3].map((n) => ({
        quote: \`Placeholder \${n}. A recommendation from LinkedIn goes here, word for word.\`,
        name: 'Name to come',
        role: 'Role and company to come',
      })),
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Feedback' })).toBeVisible();
    await expect(canvas.getAllByRole('figure')).toHaveLength(3);
  },
})`,...C.input.parameters?.docs?.source},description:{story:`Where feedback would sit. PLACEHOLDER TEXT: there are no recommendations in the workspace yet,
and none will be written for Justin. He supplies the real ones and confirms each name.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({ globals: { theme: 'dark' } })`,...w.input.parameters?.docs?.source},description:{story:`Dark theme. The paper stills stay light; the line icons follow the theme.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
})`,...T.input.parameters?.docs?.source},description:{story:`Phone width (390px): one column, pictures above their text.`,...T.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="min-h-svh bg-background px-[clamp(20px,4vw,64px)] py-12 text-foreground">
      {DIRECTIONS.map((direction) => (
        <section key={direction.name} aria-label={direction.name} className="mb-14">
          <h2 className="font-heading text-2xl font-medium">{direction.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{direction.note}</p>
          <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-5">
            {ABOUT_ART_NAMES.map((name) => {
              const art = aboutArt(direction.set, name);
              return (
                <li key={name}>
                  <div className="aspect-[1024/688] overflow-hidden rounded-2xl bg-muted">
                    {art.kind === 'image' && <img src={art.src} alt="" className="size-full object-cover" />}
                    {art.kind === 'line' && <LineArt svg={art.svg} className="[--line-art-surface:var(--card)]" />}
                  </div>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{name}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <section aria-label="Not taken further">
        <h2 className="font-heading text-2xl font-medium">Not taken further</h2>
        <p className="mt-1 text-sm text-muted-foreground">Test images only: a dark direction and a flat one. Either can be made into a full set.</p>
        <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-5">
          {Object.entries(ABOUT_ART_OTHER_DIRECTIONS).map(([name, src]) => (
            <li key={name}>
              <img src={src} alt="" className="aspect-[1024/688] w-full rounded-2xl object-cover" />
              <p className="mt-2 font-mono text-xs text-muted-foreground">{name}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.line-art')).toHaveLength(10);
    await expect(canvasElement.querySelectorAll('img')).toHaveLength(13);
  },
})`,...D.input.parameters?.docs?.source},description:{story:`All the imagery on one board, to pick a direction. Two directions have a full set of ten; the
other two (dark and flat) have test images only.`,...D.input.parameters?.docs?.description}}}})))()}k();export{w as DarkTheme,b as Default,D as ImageryDirections,S as LineImagery,T as OnPhone,x as PaperImagery,C as WithFeedbackPlaceholders,O as __namedExportsOrder};