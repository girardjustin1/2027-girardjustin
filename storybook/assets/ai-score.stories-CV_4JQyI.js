import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-0CB2prsV.js";import{l as o,s}from"./rehearsal-5rQ7HZCd.js";import{n as c,r as l,t as u}from"./ai-score-DJ2WuVsN.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),o(),l(),d=t(),r(),{expect:f}=__STORYBOOK_MODULE_TEST__,p={scores:{clarity:7,specificity:5,structure:8,seniority:6,length:9},overall:7,strengths:[`Placeholder: opens with the result.`],cut:[`Placeholder: "basically"`],missing:[`Placeholder: the trade-off.`],factRisks:[`Placeholder: a figure that is not in the story.`],rewrite:`Placeholder rewrite: the point, the proof, the trade-off and the lesson, in his own words.`,nextFocus:`Placeholder: name the trade-off.`,trend:`Placeholder: up one from the last take.`},m=(e,t)=>({cardId:`sample`,interview:`General`,date:t,mode:`20s`,seconds:20,transcript:`Placeholder transcript.`,checks:s(`Placeholder transcript.`,20,20,{id:`sample`,question:`Placeholder`}),ai:{...p,overall:e,scores:{clarity:e,specificity:e,structure:e,seniority:e,length:e}}}),h=a.meta({component:u,parameters:{layout:`padded`},args:{ai:p}}),g=h.story({play:async({canvas:e})=>{await f(e.getByLabelText(`Overall 7 out of 10`)).toBeVisible(),await f(e.getByText(`Fact risks`)).toBeVisible(),await f(e.getByText(/Placeholder rewrite/)).toBeVisible()}}),_=h.story({args:{ai:{...p,factRisks:[]}},play:async({canvas:e})=>{await f(e.queryByText(`Fact risks`)).toBeNull()}}),v=h.story({render:()=>(0,d.jsx)(c,{takes:[m(4,`2026-01-02T10:00`),m(6,`2026-01-03T10:00`),m(8,`2026-01-04T10:00`)]}),play:async({canvas:e})=>{await f(e.getByRole(`img`,{name:`Overall score by take: 4, 6, 8`})).toBeVisible(),await f(e.getByText(`Best`)).toBeVisible()}}),y=h.story({render:()=>(0,d.jsx)(c,{takes:[]}),play:async({canvas:e})=>{await f(e.getByText(/Not practised yet/)).toBeVisible()}}),b=[`Verdict`,`NoFactRisks`,`History`,`NotPractised`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Overall 7 out of 10')).toBeVisible();
    await expect(canvas.getByText('Fact risks')).toBeVisible();
    await expect(canvas.getByText(/Placeholder rewrite/)).toBeVisible();
  },
})`,...g.input.parameters?.docs?.source},description:{story:`A verdict: the overall score and the five, fact risks in red, keep, cut, missing, the rewrite, the next focus and the trend.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ai: { ...AI, factRisks: [] } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Fact risks')).toBeNull();
  },
})`,..._.input.parameters?.docs?.source},description:{story:`A clean verdict has no fact-risk box.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => <CardTrack takes={[take(4, '2026-01-02T10:00'), take(6, '2026-01-03T10:00'), take(8, '2026-01-04T10:00')]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Overall score by take: 4, 6, 8' })).toBeVisible();
    await expect(canvas.getByText('Best')).toBeVisible();
  },
})`,...v.input.parameters?.docs?.source},description:{story:`A card's history: practised, last and best, a sparkline of the overall score, and the five scores per take.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => <CardTrack takes={[]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Not practised yet/)).toBeVisible();
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Before any take.`,...y.input.parameters?.docs?.description}}}})))()}x();export{v as History,_ as NoFactRisks,y as NotPractised,g as Verdict,b as __namedExportsOrder};