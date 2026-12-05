import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t}from"./iframe-DVOkPUwT.js";import{n,t as r}from"./dist-B1ljAZPu.js";function i({collage:e,className:t,rounded:n=!1}){let{aspect:i=`4 / 3`,background:o,tint:s,items:c,caption:l}=e,u=o??(s?`color-mix(in oklab, ${s} 7%, var(--muted))`:`var(--muted)`);return(0,a.jsxs)(`figure`,{className:r(`flex flex-col gap-2.5`,t),children:[(0,a.jsx)(`div`,{className:r(`group relative w-full overflow-hidden [container-type:inline-size]`,n&&`rounded-2xl`),style:{aspectRatio:i,background:u},children:c.map((e,t)=>{let n=`${e.radius??1.4}cqw`,r={width:`${e.width*100}%`,left:`${(e.x-e.width/2)*100}%`,top:`${e.y*100}%`,zIndex:e.z??t+1,rotate:e.rotate?`${e.rotate}deg`:void 0,transitionDelay:`${t*25}ms`},i=e.flat?void 0:`0 0.15cqw 0.4cqw rgb(12 10 8 / 0.05), 0 1.6cqw 3.6cqw -1cqw rgb(12 10 8 / 0.16)`;return(0,a.jsx)(`div`,{className:`absolute transition-transform duration-700 ease-out group-hover:-translate-y-[1.2cqw] motion-reduce:transition-none`,style:r,children:e.card?(0,a.jsx)(`div`,{className:`bg-white`,style:{borderRadius:n,padding:`1.8cqw`,boxShadow:i},children:(0,a.jsx)(`img`,{src:e.src,alt:e.alt,className:`block w-full`})}):(0,a.jsx)(`img`,{src:e.src,alt:e.alt,className:`block w-full`,style:{borderRadius:n,boxShadow:i}})},e.src+t)})}),l&&(0,a.jsx)(`figcaption`,{className:`text-sm text-muted-foreground`,children:l})]})}var a;function o(){return(o=e((()=>{n(),a=t(),i.__docgenInfo={description:`A cover built from real components of one design system: cropped captures of live Storybook
stories, arranged on the warm container surface. No devices, no generated backgrounds.
Sizes inside the tile use container units, so the layout holds at any tile size.`,methods:[],displayName:`ComponentCollage`,props:{collage:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  aspect?: string;
  /** Surface behind the pieces (CSS). Default: the warm container colour. */
  background?: string;
  /** Brand colour; a few percent of it tints the surface so each project reads differently. */
  tint?: string;
  items: CollageItem[];
  caption?: string;
}`,signature:{properties:[{key:`aspect`,value:{name:`string`,required:!1}},{key:`background`,value:{name:`string`,required:!1},description:`Surface behind the pieces (CSS). Default: the warm container colour.`},{key:`tint`,value:{name:`string`,required:!1},description:`Brand colour; a few percent of it tints the surface so each project reads differently.`},{key:`items`,value:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{
  src: string;
  alt: string;
  /** Width as a share of the tile (0–1). */
  width: number;
  /** Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge. */
  x: number;
  /** Top edge (0–1). */
  y: number;
  /** Put the capture on a white card with padding. Use for loose elements with no surface of their own. */
  card?: boolean;
  /** Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape. */
  radius?: number;
  /** No shadow, for logos and illustrations that should sit flat on the surface. */
  flat?: boolean;
  rotate?: number;
  z?: number;
}`,signature:{properties:[{key:`src`,value:{name:`string`,required:!0}},{key:`alt`,value:{name:`string`,required:!0}},{key:`width`,value:{name:`number`,required:!0},description:`Width as a share of the tile (0–1).`},{key:`x`,value:{name:`number`,required:!0},description:`Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge.`},{key:`y`,value:{name:`number`,required:!0},description:`Top edge (0–1).`},{key:`card`,value:{name:`boolean`,required:!1},description:`Put the capture on a white card with padding. Use for loose elements with no surface of their own.`},{key:`radius`,value:{name:`number`,required:!1},description:`Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape.`},{key:`flat`,value:{name:`boolean`,required:!1},description:`No shadow, for logos and illustrations that should sit flat on the surface.`},{key:`rotate`,value:{name:`number`,required:!1}},{key:`z`,value:{name:`number`,required:!1}}]}}],raw:`CollageItem[]`,required:!0}},{key:`caption`,value:{name:`string`,required:!1}}]}},description:``},className:{required:!1,tsType:{name:`string`},description:``},rounded:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}export{o as n,i as t};