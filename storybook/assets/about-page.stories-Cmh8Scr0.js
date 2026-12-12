import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,n,r}from"./iframe-BkyBu1WO.js";import{a as i,i as a,n as o}from"./site-shell-BOlRSI3Z.js";import{n as s,t as c}from"./dist-B1ljAZPu.js";import{n as l,r as u}from"./about-options-DWF3ax0Y.js";import{a as d,i as f}from"./story-nav-DTA5AK3D.js";import{n as p,r as m}from"./home-page-yiEWLh8W.js";import{n as h,t as g}from"./about-section-CPsVnMR_.js";function _({children:e,className:t,height:n=480,horizon:r=.62,...i}){return(0,v.jsxs)(`div`,{className:c(`relative isolate flex flex-1 flex-col`,t),children:[(0,v.jsx)(p,{className:`-z-10`,anchor:`bottom`,fade:`top`,fadeSize:`50%`,tone:`soft`,density:1,height:n,horizon:r,...i}),e]})}var v,y;function b(){return(b=e((()=>{m(),s(),v=t(),y=`pb-64 sm:pb-72`,_.__docgenInfo={description:`Contour Tide for the About page. Wrap the page \`<main>\` with it: the waves sit low, pinned to the
bottom of the wrapper (above the footer), in the paler \`soft\` tone. The top half of the backdrop
is empty sky plus a fade, so body copy never has particles behind it.

  <SiteNav … />
  <AboutPageBackdrop>
    <main className={\`\${pageContainer} flex-1 pt-16 sm:pt-20 \${ABOUT_BACKDROP_CLEARANCE}\`}>
      <AboutSection content={…} />
    </main>
  </AboutPageBackdrop>
  <SiteFooter … />`,methods:[],displayName:`AboutPageBackdrop`,props:{children:{required:!1,tsType:{name:`ReactNode`},description:``},height:{defaultValue:{value:`480`,computed:!1},required:!1},horizon:{defaultValue:{value:`0.62`,computed:!1},required:!1}}}})))()}var x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),a(),d(),u(),b(),h(),x=t(),S=r.meta({title:`Scrolling Site (first build)/About/Page`,component:g,parameters:{layout:`fullscreen`},args:{content:l(`B`)}}),C=(0,x.jsx)(f,{active:`about`}),w=(0,x.jsx)(o,{note:`© 2026 Justin Girard`,links:[{label:`LinkedIn`,href:`https://www.linkedin.com/in/girardjustin/`}]}),T=e=>(0,x.jsxs)(`div`,{className:`flex min-h-svh flex-col bg-background text-foreground`,children:[C,(0,x.jsx)(_,{children:(0,x.jsx)(`main`,{className:`${i} flex-1 pt-16 sm:pt-20 ${y}`,children:(0,x.jsx)(e,{})})}),w]}),E=S.story({decorators:[T]}),D=S.story({args:{content:l(`E`)},decorators:[T]}),O=S.story({decorators:[e=>(0,x.jsxs)(`div`,{className:`flex min-h-svh flex-col bg-background text-foreground`,children:[C,(0,x.jsx)(`main`,{className:`${i} flex-1 pt-16 pb-24 sm:pt-20`,children:(0,x.jsx)(e,{})}),w]})]}),k=[`Default`,`LongestCopy`,`WithoutWaves`],E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({ decorators: [pageWithTide] })`,...E.input.parameters?.docs?.source},description:{story:`The section inside the site shell, as the About page would render, with the Contour Tide waves
(soft tone) sitting low on the page: pinned above the footer, below the copy.`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { content: aboutWithOption('E') },
  decorators: [pageWithTide],
})`,...D.input.parameters?.docs?.source},description:{story:`Same page with Option E (the longest copy), to check the text stays clear of the waves.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        {pageNav}
        <main className={\`\${pageContainer} flex-1 pt-16 pb-24 sm:pt-20\`}>
          <Story />
        </main>
        {pageFooter}
      </div>
    ),
  ],
})`,...O.input.parameters?.docs?.source},description:{story:`The page without the backdrop, for comparison.`,...O.input.parameters?.docs?.description}}}})))()}A();export{E as Default,D as LongestCopy,O as WithoutWaves,k as __namedExportsOrder};