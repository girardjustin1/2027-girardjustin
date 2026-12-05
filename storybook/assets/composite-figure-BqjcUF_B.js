import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-DVOkPUwT.js";import{n,t as r}from"./dist-B1ljAZPu.js";function i({composite:e,className:t,rounded:n=!1}){let{backdrop:i,background:o,aspect:s=`16 / 10`,layers:c=[],caption:l,scrim:u=0}=e;return(0,a.jsxs)(`figure`,{className:r(`flex flex-col gap-2.5`,t),children:[(0,a.jsxs)(`div`,{className:r(`group relative w-full overflow-hidden bg-muted`,n&&`rounded-2xl`),style:{aspectRatio:s,background:o},children:[i&&(0,a.jsx)(`img`,{src:i,alt:``,"aria-hidden":!0,className:`absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}),u>0&&(0,a.jsx)(`div`,{"aria-hidden":!0,className:`absolute inset-0 bg-black`,style:{opacity:u}}),c.map(e=>(0,a.jsx)(`img`,{src:e.src,alt:e.alt,className:r(`absolute max-w-none transition-transform duration-700 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none`,e.shadow!==!1&&`drop-shadow-[0_28px_48px_rgba(0,0,0,0.32)]`),style:{width:`${e.width*100}%`,left:`${((e.x??.5)-e.width/2)*100}%`,top:`${(e.y??.1)*100}%`,rotate:e.rotate?`${e.rotate}deg`:void 0}},e.src+(e.x??``)+(e.y??``)))]}),l&&(0,a.jsx)(`figcaption`,{className:`text-sm text-muted-foreground`,children:l})]})}var a;function o(){return(o=e((()=>{n(),a=t(),i.__docgenInfo={description:`Backdrop + real screens in device cut-outs, layered in code. The screens stay pixel-accurate
because the devices are ls.graphics renders of the live UI; only the backdrop is generated.`,methods:[],displayName:`CompositeFigure`,props:{composite:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  /** Photo or texture behind the devices (AI-generated backdrops hold no UI and no text). */
  backdrop?: string;
  /** CSS background used with or instead of the backdrop image. */
  background?: string;
  aspect?: string;
  layers?: CsLayer[];
  caption?: string;
  /** Darkens the backdrop, 0–1, so light devices stand out. */
  scrim?: number;
}`,signature:{properties:[{key:`backdrop`,value:{name:`string`,required:!1},description:`Photo or texture behind the devices (AI-generated backdrops hold no UI and no text).`},{key:`background`,value:{name:`string`,required:!1},description:`CSS background used with or instead of the backdrop image.`},{key:`aspect`,value:{name:`string`,required:!1}},{key:`layers`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the figure. */
  width: number;
  /** Horizontal centre of the layer (0.5 = middle). */
  x?: number;
  /** Top edge of the layer; values near 1 push it off the bottom so it bleeds. */
  y?: number;
  rotate?: number;
  /** Soft drop shadow under the device (on by default). */
  shadow?: boolean;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the figure.`},{key:`x`,value:{name:`number`,required:!1},description:`Horizontal centre of the layer (0.5 = middle).`},{key:`y`,value:{name:`number`,required:!1},description:`Top edge of the layer; values near 1 push it off the bottom so it bleeds.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`shadow`,value:{name:`boolean`,required:!1},description:`Soft drop shadow under the device (on by default).`}]}}],raw:`CsLayer[]`,required:!1}},{key:`caption`,value:{name:`string`,required:!1}},{key:`scrim`,value:{name:`number`,required:!1},description:`Darkens the backdrop, 0–1, so light devices stand out.`}]}},description:``},className:{required:!1,tsType:{name:`string`},description:``},rounded:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}export{o as n,i as t};