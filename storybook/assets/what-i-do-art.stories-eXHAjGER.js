import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{l as o,n as s,o as c,u as l}from"./landing-B2Gr9tBk.js";import{n as u,t as d}from"./service-cards-kDoklbM0.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),u(),c(),l(),f=t(),r(),{expect:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g=a.meta({title:`Landing Page/Drafts/What I Do (Liniqo art)`,component:d,parameters:{layout:`fullscreen`},args:{title:s.design.title,intro:s.design.intro,label:s.design.label,statement:s.design.statement,items:s.design.items,renderArt:e=>{let t=o[e];return t?(0,f.jsx)(t,{className:`h-full w-auto max-w-full text-white/80`}):null}},decorators:[e=>(0,f.jsx)(`div`,{className:`bg-background py-10 font-sans text-foreground`,children:(0,f.jsx)(e,{})})]}),_=g.story({play:async({canvas:e})=>{let t=h(e.getByRole(`list`)).getAllByRole(`listitem`);await p(t).toHaveLength(6),await m(()=>p(t[0].getBoundingClientRect().width).toBeGreaterThan(0));let n=new Set;for(let e of t){let t=e.querySelector(`[data-art] svg`);await p(t).not.toBeNull(),await p(t).toHaveAttribute(`aria-hidden`,`true`),await p(t.hasAttribute(`width`)).toBe(!1),await p(t.querySelectorAll(`path[stroke]`).length).toBeGreaterThan(5),await p(t.querySelector(`[data-float]`)).not.toBeNull();let[,,r,i]=t.getAttribute(`viewBox`).split(` `).map(Number);await p(Math.abs(r/i-4/3)).toBeLessThan(.01);for(let e of t.querySelectorAll(`path[stroke]:not([stroke="none"])`)){let t=e.getAttribute(`stroke`),n=e.style.stroke.includes(`--color-brand`);await p(t===`currentColor`||n).toBe(!0)}t.querySelectorAll(`[id]`).forEach(e=>n.add(e.id))}await p(n.size).toBe(0);for(let e of t){let t=e.querySelector(`[data-art] svg`).getBoundingClientRect();await p(t.height).toBeGreaterThan(100)}}}),v=[`Default`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards).toHaveLength(6);
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const ids = new Set<string>();
    for (const card of cards) {
      const svg = card.querySelector<SVGSVGElement>('[data-art] svg');
      await expect(svg).not.toBeNull();
      // Decorative, sized by the card, made of paths the draw-in can trace.
      await expect(svg).toHaveAttribute('aria-hidden', 'true');
      await expect(svg!.hasAttribute('width')).toBe(false);
      await expect(svg!.querySelectorAll('path[stroke]').length).toBeGreaterThan(5);
      // The drawing floats over its floor, and every picture has the same 4:3 frame.
      await expect(svg!.querySelector('[data-float]')).not.toBeNull();
      const [, , w, h] = svg!.getAttribute('viewBox')!.split(' ').map(Number);
      await expect(Math.abs(w / h - 4 / 3)).toBeLessThan(0.01);
      // Lines take the card's text colour (Tailwind gives it as oklab, so any colour syntax counts):
      // the path itself says currentColor, or the brand green as the accent.
      for (const path of svg!.querySelectorAll('path[stroke]:not([stroke="none"])')) {
        const own = path.getAttribute('stroke')!;
        const accent = (path as SVGPathElement).style.stroke.includes('--color-brand');
        await expect(own === 'currentColor' || accent).toBe(true);
      }
      svg!.querySelectorAll('[id]').forEach((el) => ids.add(el.id));
    }
    // No ids, so nothing can collide when all six are on one page.
    await expect(ids.size).toBe(0);
    // Each picture is laid out with room to draw in.
    for (const card of cards) {
      const box = card.querySelector('[data-art] svg')!.getBoundingClientRect();
      await expect(box.height).toBeGreaterThan(100);
    }
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Six cards, each with its Liniqo picture: stroked lines, one green accent, drawn in, then floating.`,..._.input.parameters?.docs?.description}}}})))()}y();export{_ as Default,v as __namedExportsOrder};