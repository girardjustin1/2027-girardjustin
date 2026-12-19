import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-0CB2prsV.js";import{a as i,i as a,n as o,r as s}from"./site-shell-BJR0GyYn.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{i as u,u as d}from"./justin-resume-sheets-DkBYyr6K.js";import{r as f,s as p}from"./resume-CSPjV65a.js";import{n as m,t as h}from"./toolkit-D1OfHaoN.js";import{n as g,t as _}from"./sample-resume-BQLyNbo1.js";function v({data:e,tools:t,brand:n=`JG`,homeHref:r,linkTarget:a,nav:c=[],footerNote:u,footerLinks:d,onToggleTheme:p}){return(0,y.jsxs)(`div`,{className:`flex min-h-svh flex-col bg-background text-foreground`,children:[(0,y.jsx)(s,{brand:n,brandName:e.name,homeHref:r,linkTarget:a,links:c,onToggleTheme:p}),(0,y.jsx)(`main`,{className:l(i,`flex-1 pt-16 pb-24 sm:pt-20`),children:(0,y.jsx)(f,{data:e,tools:t})}),(0,y.jsx)(o,{note:u??`© ${new Date().getFullYear()} ${e.name}`,links:d})]})}var y;function b(){return(b=e((()=>{c(),a(),p(),y=t(),v.__docgenInfo={description:`Base template: site nav, resume content and footer.`,methods:[],displayName:`ResumePage`,props:{data:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  name: string;
  headline: string;
  /** Short items joined with " · " under the headline (email, city, etc.). */
  contact: string[];
  pdfHref?: string;
  /** Optional summary paragraph (used by the printable resume). */
  summary?: string;
  experience: ResumeRole[];
  /**
   * Projects, in the same shape as a role (the company is the project's name; the title may be empty), shown as their
   * own "Projects" section after the experience. Only tailored resumes use it (Dec 15 2026); the live resume has none.
   */
  projects?: ResumeRole[];
  skills?: string[];
  education?: ResumeEducation[];
}`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`headline`,value:{name:`string`,required:!0}},{key:`contact`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0},description:`Short items joined with " · " under the headline (email, city, etc.).`},{key:`pdfHref`,value:{name:`string`,required:!1}},{key:`summary`,value:{name:`string`,required:!1},description:`Optional summary paragraph (used by the printable resume).`},{key:`experience`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  company: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  /** One line on what the company is, for layouts that show it (the two-page resume sheets). */
  about?: string;
  /** Live links to the work (hosted Storybooks), shown as one line under the company line. */
  links?: { label: string; href: string }[];
  bullets: string[];
}`,signature:{properties:[{key:`company`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`start`,value:{name:`string`,required:!0}},{key:`end`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`string`,required:!1}},{key:`about`,value:{name:`string`,required:!1},description:`One line on what the company is, for layouts that show it (the two-page resume sheets).`},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!1},description:`Live links to the work (hosted Storybooks), shown as one line under the company line.`},{key:`bullets`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`ResumeRole[]`,required:!0}},{key:`projects`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  company: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  /** One line on what the company is, for layouts that show it (the two-page resume sheets). */
  about?: string;
  /** Live links to the work (hosted Storybooks), shown as one line under the company line. */
  links?: { label: string; href: string }[];
  bullets: string[];
}`,signature:{properties:[{key:`company`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`start`,value:{name:`string`,required:!0}},{key:`end`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`string`,required:!1}},{key:`about`,value:{name:`string`,required:!1},description:`One line on what the company is, for layouts that show it (the two-page resume sheets).`},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!1},description:`Live links to the work (hosted Storybooks), shown as one line under the company line.`},{key:`bullets`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`ResumeRole[]`,required:!1},description:`Projects, in the same shape as a role (the company is the project's name; the title may be empty), shown as their
own "Projects" section after the experience. Only tailored resumes use it (Dec 15 2026); the live resume has none.`},{key:`skills`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!1}},{key:`education`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  school: string;
  credential: string;
  location?: string;
  date?: string;
}`,signature:{properties:[{key:`school`,value:{name:`string`,required:!0}},{key:`credential`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`string`,required:!1}},{key:`date`,value:{name:`string`,required:!1}}]}}],raw:`ResumeEducation[]`,required:!1}}]}},description:``},tools:{required:!1,tsType:{name:`ReactNode`},description:`Optional Tools block shown between Experience and Skills (e.g. the App Dock).`},brand:{required:!1,tsType:{name:`ReactNode`},description:``,defaultValue:{value:`'JG'`,computed:!1}},homeHref:{required:!1,tsType:{name:`string`},description:`Where the brand links to.`},linkTarget:{required:!1,tsType:{name:`string`},description:`Link target for the nav, e.g. "_top" inside a Storybook iframe.`},nav:{required:!1,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string; active?: boolean }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}},{key:`active`,value:{name:`boolean`,required:!1}}]}}],raw:`NavLink[]`},description:``,defaultValue:{value:`[]`,computed:!1}},footerNote:{required:!1,tsType:{name:`ReactNode`},description:``},footerLinks:{required:!1,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string; icon?: ReactNode }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}},{key:`icon`,value:{name:`ReactNode`,required:!1}}]}}],raw:`FooterLink[]`},description:``},onToggleTheme:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),b(),m(),d(),g(),x=t(),S=r.meta({title:`Scrolling Site (first build)/Resume`,component:v,parameters:{layout:`fullscreen`},args:{data:u,tools:(0,x.jsx)(h,{}),brand:`JG`,nav:[{label:`Work`,href:`#work`},{label:`About`,href:`#about`},{label:`Resume`,href:`#resume`,active:!0}],footerLinks:[{label:`LinkedIn`,href:`https://www.linkedin.com/in/girardjustin/`}],onToggleTheme:()=>document.documentElement.classList.toggle(`dark`)}}),C=S.story(),w=S.story({args:{data:_,tools:void 0}}),T=S.story({args:{tools:void 0}}),E=S.story({globals:{viewport:{value:`mobile2`,isRotated:!1}}}),D=[`Default`,`Placeholder`,`WithoutTools`,`Mobile`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story()`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({ args: { data: SAMPLE_RESUME, tools: undefined } })`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({ args: { tools: undefined } })`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  globals: { viewport: { value: 'mobile2', isRotated: false } },
})`,...E.input.parameters?.docs?.source}}}})))()}O();export{C as Default,E as Mobile,w as Placeholder,T as WithoutTools,D as __namedExportsOrder};