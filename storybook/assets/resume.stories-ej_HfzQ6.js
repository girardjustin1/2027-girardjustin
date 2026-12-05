import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-DVOkPUwT.js";import{a as i,i as a,n as o,o as s,s as c,t as l}from"./resume-BvXCgOW8.js";import{n as u,t as d}from"./sample-resume-BQLyNbo1.js";var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),c(),u(),f=t(),p=r.meta({title:`Shared Parts/Resume Parts`,component:a,parameters:{layout:`padded`},decorators:[e=>(0,f.jsx)(`div`,{className:`mx-auto w-full max-w-5xl p-6`,children:(0,f.jsx)(e,{})})]}),m=p.story({args:{name:d.name,headline:d.headline,contact:d.contact,pdfHref:`#`}}),h=p.story({args:{...m.input.args,pdfHref:void 0}}),g=p.story({render:()=>(0,f.jsx)(`ol`,{children:(0,f.jsx)(l,{role:d.experience[0],last:!0})})}),_=p.story({render:()=>(0,f.jsxs)(`section`,{className:`flex flex-col gap-10`,children:[(0,f.jsx)(i,{children:`Experience`}),(0,f.jsx)(o,{roles:d.experience})]})}),v=p.story({render:()=>(0,f.jsxs)(`section`,{className:`flex flex-col gap-6`,children:[(0,f.jsx)(i,{children:`Skills`}),(0,f.jsx)(s,{skills:d.skills??[]})]})}),y=[`Header`,`HeaderWithoutPdf`,`SingleRole`,`Timeline`,`Skills`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: SAMPLE_RESUME.name,
    headline: SAMPLE_RESUME.headline,
    contact: SAMPLE_RESUME.contact,
    pdfHref: '#',
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ...Header.input.args, pdfHref: undefined },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <ol>
      <ExperienceItem role={SAMPLE_RESUME.experience[0]} last />
    </ol>
  ),
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <section className="flex flex-col gap-10">
      <SectionLabel>Experience</SectionLabel>
      <ExperienceTimeline roles={SAMPLE_RESUME.experience} />
    </section>
  ),
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <section className="flex flex-col gap-6">
      <SectionLabel>Skills</SectionLabel>
      <SkillTags skills={SAMPLE_RESUME.skills ?? []} />
    </section>
  ),
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{m as Header,h as HeaderWithoutPdf,g as SingleRole,v as Skills,_ as Timeline,y as __namedExportsOrder};