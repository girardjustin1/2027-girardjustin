import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{n as o,t as s}from"./composite-figure-DyZX74RH.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./interior-bokeh-DbE1or26.js";import{n as m,t as h}from"./ep-macbook-Bu_qjD2I.js";var g;function _(){return(_=e((()=>{g=new URL(`riso-red-blue-CjlYvMG6.jpg`,import.meta.url).href})))()}var v;function y(){return(y=e((()=>{v=new URL(`ep-ipad-hand-D64v917T.png`,import.meta.url).href})))()}var b;function x(){return(x=e((()=>{b=new URL(`ep-phone-C-pXVDmC.png`,import.meta.url).href})))()}var S;function C(){return(C=e((()=>{S=new URL(`ep-phones-duo-CHX0jaqA.png`,import.meta.url).href})))()}var w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{n(),i(),d(),l(),p(),_(),y(),m(),x(),C(),o(),w=t(),r(),{expect:T}=__STORYBOOK_MODULE_TEST__,E=a.meta({title:`Shared Parts/Media/Composite Figure`,component:s,parameters:{layout:`fullscreen`},decorators:[e=>(0,w.jsx)(`div`,{className:`bg-background p-8`,children:(0,w.jsx)(`div`,{className:`mx-auto max-w-3xl`,children:(0,w.jsx)(e,{})})})],args:{composite:{backdrop:f,aspect:`16 / 10`,caption:`Laptop and phone on a navy gradient.`,layers:[{src:h,alt:`Design Requests overview on a laptop`,width:.66,x:.42,y:.16},{src:b,alt:`Hotel details on a phone`,width:.17,x:.83,y:.2,rotate:5}]}}}),D=E.story({play:async({canvas:e})=>{await T(e.getByAltText(`Design Requests overview on a laptop`)).toBeVisible(),await T(e.getByText(`Laptop and phone on a navy gradient.`)).toBeVisible()}}),O=E.story({args:{composite:{backdrop:u,layers:[{src:v,alt:`Labs overview on a tablet in hand`,width:.58,x:.52,y:.1}]}}}),k=E.story({args:{composite:{backdrop:g,layers:[{src:v,alt:`Labs overview on a tablet in hand`,width:.74,x:.5,y:.08}]}}}),A=E.story({args:{composite:{backdrop:c,scrim:.15,layers:[{src:S,alt:`Mobile landing and hotel details on two phones`,width:.42,x:.5,y:.08}]}}}),j=E.story({args:{rounded:!0,composite:{backdrop:f,aspect:`1 / 1`,layers:[{src:b,alt:`Hotel details on a phone`,width:.5,x:.5,y:.14}]}}}),M=[`LaptopAndPhone`,`InHandInterior`,`CroppedOnTexture`,`PhonesOnPhoto`,`RoundedSquare`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByAltText('Design Requests overview on a laptop')).toBeVisible();
    await expect(canvas.getByText('Laptop and phone on a navy gradient.')).toBeVisible();
  },
})`,...D.input.parameters?.docs?.source},description:{story:`Two devices on a gradient. Every layer keeps its alt text.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    composite: {
      backdrop: interior,
      layers: [{ src: ipadHand, alt: 'Labs overview on a tablet in hand', width: 0.58, x: 0.52, y: 0.1 }],
    },
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Tablet in hand in front of a blurred interior (Sana-style in-hand shot).`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    composite: {
      backdrop: riso,
      layers: [{ src: ipadHand, alt: 'Labs overview on a tablet in hand', width: 0.74, x: 0.5, y: 0.08 }],
    },
  },
})`,...k.input.parameters?.docs?.source},description:{story:`Oversized device cropped by the frame on a grainy texture (Fantasy-style crop).`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    composite: {
      backdrop: arena,
      scrim: 0.15,
      layers: [{ src: phonesDuo, alt: 'Mobile landing and hotel details on two phones', width: 0.42, x: 0.5, y: 0.08 }],
    },
  },
})`,...A.input.parameters?.docs?.source},description:{story:`Phone pair on a photo backdrop, darkened with a scrim.`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    rounded: true,
    composite: {
      backdrop: navy,
      aspect: '1 / 1',
      layers: [{ src: phone, alt: 'Hotel details on a phone', width: 0.5, x: 0.5, y: 0.14 }],
    },
  },
})`,...j.input.parameters?.docs?.source},description:{story:`Rounded square tile, as used for thumbnails.`,...j.input.parameters?.docs?.description}}}})))()}N();export{k as CroppedOnTexture,O as InHandInterior,D as LaptopAndPhone,A as PhonesOnPhoto,j as RoundedSquare,M as __namedExportsOrder};