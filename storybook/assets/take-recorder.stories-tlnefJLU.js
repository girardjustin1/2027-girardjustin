import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,K as n,n as r,r as i}from"./iframe-0CB2prsV.js";import{i as a,n as o}from"./take-recorder-C3jV7eJZ.js";import{l as s,s as c}from"./rehearsal-5rQ7HZCd.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),r(),s(),a(),n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={id:`sample`,question:`Placeholder question`,terms:[`placeholder system`,`trade-off`]},d=`So, um, basically I think it went well. We secured the placeholder system and it was, like, fine.`,f=`I cut the placeholder review from weeks to days. I chose the trade-off of fewer screens so the team could ship the placeholder system first.`,p=i.meta({component:o,parameters:{layout:`padded`}}),m=p.story({args:{transcript:d,checks:c(d,28,20,u,[{pattern:`\\bsecured\\b`,why:`Placeholder rule`}])},play:async({canvas:e})=>{await l(e.getByText(`Opens with a run-up`)).toBeVisible(),await l(e.getByText(/Never say “secured”/)).toBeVisible(),await l(e.getByText(/8 s over/)).toBeVisible()}}),h=p.story({args:{transcript:f,checks:c(f,11,20,u)},play:async({canvas:e})=>{await l(e.getByText(`Opens with a point`)).toBeVisible(),await l(e.getByText(`Terms 2 of 2`)).toBeVisible()}}),g=[`Loose`,`Tight`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { transcript: LOOSE, checks: checkTake(LOOSE, 28, 20, CARD, [{ pattern: '\\\\bsecured\\\\b', why: 'Placeholder rule' }]) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Opens with a run-up')).toBeVisible();
    await expect(canvas.getByText(/Never say “secured”/)).toBeVisible();
    await expect(canvas.getByText(/8 s over/)).toBeVisible();
  },
})`,...m.input.parameters?.docs?.source},description:{story:`A loose take: a run-up opening, fillers and a never-say phrase.`,...m.input.parameters?.docs?.description}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { transcript: TIGHT, checks: checkTake(TIGHT, 11, 20, CARD) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Opens with a point')).toBeVisible();
    await expect(canvas.getByText('Terms 2 of 2')).toBeVisible();
  },
})`,...h.input.parameters?.docs?.source},description:{story:`A tight take: a point first, in time, with both terms.`,...h.input.parameters?.docs?.description}}}})))()}_();export{m as Loose,h as Tight,g as __namedExportsOrder};