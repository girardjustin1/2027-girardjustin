import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-0CB2prsV.js";import{n,t as r}from"./download-D0oaEmi6.js";import{n as i,t as a}from"./button-D1r92670.js";import{n as o,t as s}from"./dist-B1ljAZPu.js";function c({children:e,className:t}){return(0,m.jsx)(`h2`,{className:s(`font-mono text-xs font-normal uppercase tracking-[0.14em] text-muted-foreground`,t),children:e})}function l({eyebrow:e=`Resume`,name:t,headline:n,contact:i,pdfHref:o,pdfLabel:s=`Download PDF`}){return(0,m.jsxs)(`header`,{className:`flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between`,children:[(0,m.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,m.jsx)(`p`,{className:`font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground`,children:e}),(0,m.jsx)(`h1`,{className:`font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl`,children:t}),(0,m.jsx)(`p`,{className:`text-base text-muted-foreground`,children:n}),i.length>0&&(0,m.jsx)(`p`,{className:`font-mono text-xs tracking-wide text-muted-foreground`,children:i.join(` · `)})]}),o&&(0,m.jsx)(a,{asChild:!0,variant:`outline`,className:`h-9 shrink-0 self-start px-4 font-mono text-xs uppercase tracking-[0.1em] sm:mt-9`,children:(0,m.jsxs)(`a`,{href:o,download:!0,children:[(0,m.jsx)(r,{"data-icon":`inline-start`}),s]})})]})}function u({role:e,last:t=!1}){let n=[`${e.start} – ${e.end}`,e.location].filter(Boolean).join(` · `);return(0,m.jsxs)(`li`,{className:`relative pl-9 sm:pl-11`,children:[!t&&(0,m.jsx)(`span`,{"aria-hidden":!0,className:`absolute top-5 bottom-[-3rem] left-[7px] w-px bg-border`}),(0,m.jsx)(`span`,{"aria-hidden":!0,className:`absolute top-1 left-0 size-[15px] rounded-full border border-border bg-background`}),(0,m.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-x-2.5 gap-y-1`,children:[(0,m.jsx)(`h3`,{className:`font-sans text-base font-medium text-foreground`,children:e.company}),(0,m.jsx)(`span`,{className:h,children:e.title})]}),(0,m.jsx)(`p`,{className:s(h,`mt-1`),children:n}),(0,m.jsx)(`ul`,{className:`mt-4 flex flex-col gap-2.5`,children:e.bullets.map(e=>(0,m.jsx)(`li`,{className:`relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:top-[0.6em] before:left-0 before:size-1 before:rounded-full before:bg-muted-foreground/60 before:content-['']`,children:e},e))})]})}function d({roles:e}){return(0,m.jsx)(`ol`,{className:`flex flex-col gap-12`,children:e.map((t,n)=>(0,m.jsx)(u,{role:t,last:n===e.length-1},`${t.company}-${t.start}`))})}function f({skills:e}){return(0,m.jsx)(`ul`,{className:`flex flex-wrap gap-2`,children:e.map(e=>(0,m.jsx)(`li`,{className:`rounded-sm border border-border px-2.5 py-1.5 font-mono text-xs tracking-wide text-muted-foreground`,children:e},e))})}function p({data:e,tools:t}){return(0,m.jsxs)(`div`,{className:`flex flex-col gap-16`,children:[(0,m.jsx)(l,{name:e.name,headline:e.headline,contact:e.contact,pdfHref:e.pdfHref}),(0,m.jsxs)(`section`,{className:`flex flex-col gap-10`,children:[(0,m.jsx)(c,{children:`Experience`}),(0,m.jsx)(d,{roles:e.experience})]}),t&&(0,m.jsxs)(`section`,{className:`flex flex-col gap-6`,children:[(0,m.jsx)(c,{children:`Tools`}),t]}),e.skills&&e.skills.length>0&&(0,m.jsxs)(`section`,{className:`flex flex-col gap-6`,children:[(0,m.jsx)(c,{children:`Skills`}),(0,m.jsx)(f,{skills:e.skills})]})]})}var m,h;function g(){return(g=e((()=>{n(),i(),o(),m=t(),h=`font-mono text-xs tracking-wide text-muted-foreground`,c.__docgenInfo={description:`Uppercase mono eyebrow / section label.`,methods:[],displayName:`SectionLabel`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:``},className:{required:!1,tsType:{name:`string`},description:``}}},l.__docgenInfo={description:``,methods:[],displayName:`ResumeHeader`,props:{eyebrow:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Resume'`,computed:!1}},name:{required:!0,tsType:{name:`string`},description:``},headline:{required:!0,tsType:{name:`string`},description:``},contact:{required:!0,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},pdfHref:{required:!1,tsType:{name:`string`},description:``},pdfLabel:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Download PDF'`,computed:!1}}}},u.__docgenInfo={description:``,methods:[],displayName:`ExperienceItem`,props:{role:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`company`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`start`,value:{name:`string`,required:!0}},{key:`end`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`string`,required:!1}},{key:`about`,value:{name:`string`,required:!1},description:`One line on what the company is, for layouts that show it (the two-page resume sheets).`},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!1},description:`Live links to the work (hosted Storybooks), shown as one line under the company line.`},{key:`bullets`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}},description:``},last:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}},d.__docgenInfo={description:``,methods:[],displayName:`ExperienceTimeline`,props:{roles:{required:!0,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`company`,value:{name:`string`,required:!0}},{key:`title`,value:{name:`string`,required:!0}},{key:`start`,value:{name:`string`,required:!0}},{key:`end`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`string`,required:!1}},{key:`about`,value:{name:`string`,required:!1},description:`One line on what the company is, for layouts that show it (the two-page resume sheets).`},{key:`links`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; href: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`href`,value:{name:`string`,required:!0}}]}}],raw:`{ label: string; href: string }[]`,required:!1},description:`Live links to the work (hosted Storybooks), shown as one line under the company line.`},{key:`bullets`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}}]}}],raw:`ResumeRole[]`},description:``}}},f.__docgenInfo={description:``,methods:[],displayName:`SkillTags`,props:{skills:{required:!0,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``}}},p.__docgenInfo={description:``,methods:[],displayName:`ResumeBody`,props:{data:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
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
}`,signature:{properties:[{key:`school`,value:{name:`string`,required:!0}},{key:`credential`,value:{name:`string`,required:!0}},{key:`location`,value:{name:`string`,required:!1}},{key:`date`,value:{name:`string`,required:!1}}]}}],raw:`ResumeEducation[]`,required:!1}}]}},description:``},tools:{required:!1,tsType:{name:`ReactNode`},description:`Optional Tools block (e.g. the App Dock).`}}}})))()}export{c as a,l as i,d as n,f as o,p as r,g as s,u as t};