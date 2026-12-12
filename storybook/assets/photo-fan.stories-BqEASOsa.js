import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{o,r as s}from"./justin-about-FqD6hx1x.js";import{n as c,t as l}from"./photo-fan-ZVFQutVB.js";var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),o(),c(),u=t(),r(),{expect:d,userEvent:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=a.meta({title:`Landing Page/Photo Fan`,component:l,parameters:{layout:`padded`},args:{photos:s},decorators:[e=>(0,u.jsx)(`div`,{className:`mx-auto max-w-[760px] bg-background py-10 font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),h=e=>[...e.querySelectorAll(`[data-photo-fan] li`)],g=m.story({play:async({canvas:e,canvasElement:t})=>{let n=e.getAllByRole(`img`);await d(n).toHaveLength(s.length);for(let e of n)await d(e.getAttribute(`alt`).length).toBeGreaterThan(20);let[r,i]=h(t).map(e=>e.getBoundingClientRect());window.innerWidth>=768&&(await d(i.left).toBeLessThan(r.right),await d(getComputedStyle(h(t)[0]).rotate).not.toBe(`none`)),await d(getComputedStyle(n[0]).filter).toContain(`grayscale`)}}),_=m.story({play:async({canvas:e,canvasElement:t})=>{let n=h(t)[1];await f.hover(n),await d(n.className).toContain(`md:hover:[rotate:0deg]`),await d(e.getAllByRole(`img`)[1].className).toContain(`group-hover/print:grayscale-0`)}}),v=m.story({args:{sortable:!0,lap:.3},play:async({canvas:e,canvasElement:t})=>{let n=t.querySelector(`[data-photo-fan]`);await d(n).toHaveAttribute(`data-sortable`);let r=()=>e.getAllByRole(`img`).map(e=>e.getAttribute(`alt`)),i=r();if(window.innerWidth<768||i.length<3)return;let a=[...n.querySelectorAll(`li`)],o=a[0].getBoundingClientRect(),s=a[2].getBoundingClientRect(),c=e=>({clientX:e,clientY:o.top+o.height/2,pointerId:1,pointerType:`mouse`,isPrimary:!0,button:0,buttons:1,bubbles:!0}),l=o.left+o.width/2,u=s.left+s.width*.8;a[0].dispatchEvent(new PointerEvent(`pointerdown`,c(l)));for(let e=1;e<=20;e++)window.dispatchEvent(new PointerEvent(`pointermove`,c(l+(u-l)*e/20))),await new Promise(e=>setTimeout(e,30));window.dispatchEvent(new PointerEvent(`pointerup`,{...c(u),buttons:0})),await p(()=>d(r()).not.toEqual(i),{timeout:3e3}),await d([...r()].sort()).toEqual([...i].sort()),await d(r().indexOf(i[0])).toBeGreaterThan(0)}}),y=m.story({args:{photos:s.slice(0,3)},play:async({canvas:e,canvasElement:t,args:n})=>{await d(e.getAllByRole(`img`)).toHaveLength(n.photos.length);let r=t.querySelector(`[data-photo-fan]`);await p(()=>d(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth+24))}}),b=m.story({decorators:[e=>(0,u.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5`,children:(0,u.jsx)(e,{})})]}),x=[`Default`,`PrintUnderThePointer`,`DragToReorder`,`ThreePhotos`,`OnPhone`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const images = canvas.getAllByRole('img');
    // Five where the family photos are present (they are kept out of the public repository for now), two without.
    await expect(images).toHaveLength(JUSTIN_FAMILY_PHOTOS.length);
    for (const image of images) await expect(image.getAttribute('alt')!.length).toBeGreaterThan(20);
    const [first, second] = prints(canvasElement).map((print) => print.getBoundingClientRect());
    // On a wide screen each print lies over the edge of the one before, and each leans.
    if (window.innerWidth >= 768) {
      await expect(second.left).toBeLessThan(first.right);
      await expect(getComputedStyle(prints(canvasElement)[0]).rotate).not.toBe('none');
    }
    await expect(getComputedStyle(images[0]).filter).toContain('grayscale');
  },
})`,...g.input.parameters?.docs?.source},description:{story:`The prints across, overlapping, every one described for a screen reader.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const print = prints(canvasElement)[1];
    await userEvent.hover(print);
    // Hover styles cannot be set off from a test, so this checks what the print is given to do under a pointer.
    await expect(print.className).toContain('md:hover:[rotate:0deg]');
    await expect(canvas.getAllByRole('img')[1].className).toContain('group-hover/print:grayscale-0');
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Under the pointer a print straightens, grows a little and shows its colour.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { sortable: true, lap: 0.3 },
  play: async ({ canvas, canvasElement }) => {
    const fan = canvasElement.querySelector<HTMLElement>('[data-photo-fan]')!;
    await expect(fan).toHaveAttribute('data-sortable');
    const order = () => canvas.getAllByRole('img').map((image) => image.getAttribute('alt'));
    const before = order();
    if (window.innerWidth < 768 || before.length < 3) return;
    // Pick the first print up and carry it past the next two.
    const prints = [...fan.querySelectorAll<HTMLElement>('li')];
    const from = prints[0].getBoundingClientRect();
    const to = prints[2].getBoundingClientRect();
    const at = (x: number) => ({ clientX: x, clientY: from.top + from.height / 2, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, bubbles: true });
    const start = from.left + from.width / 2;
    const end = to.left + to.width * 0.8;
    prints[0].dispatchEvent(new PointerEvent('pointerdown', at(start)));
    for (let i = 1; i <= 20; i++) {
      window.dispatchEvent(new PointerEvent('pointermove', at(start + ((end - start) * i) / 20)));
      await new Promise((done) => setTimeout(done, 30));
    }
    window.dispatchEvent(new PointerEvent('pointerup', { ...at(end), buttons: 0 }));
    await waitFor(() => expect(order()).not.toEqual(before), { timeout: 3000 });
    // The same photos, in another order.
    await expect([...order()].sort()).toEqual([...before].sort());
    await expect(order().indexOf(before[0])).toBeGreaterThan(0);
  },
})`,...v.input.parameters?.docs?.source},description:{story:"With `sortable`, a print can be picked up and dragged along the row into another place; the\nothers make room as it passes. With more overlap (`lap`) the prints are larger.",...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { photos: JUSTIN_FAMILY_PHOTOS.slice(0, 3) },
  play: async ({ canvas, canvasElement, args }) => {
    await expect(canvas.getAllByRole('img')).toHaveLength(args.photos.length);
    const fan = canvasElement.querySelector<HTMLElement>('[data-photo-fan]')!;
    // They fill the width and no more (a leaning print's corner may poke a few pixels past the edge).
    await waitFor(() => expect(fan.scrollWidth).toBeLessThanOrEqual(fan.clientWidth + 24));
  },
})`,...y.input.parameters?.docs?.source},description:{story:`Fewer photos share the width in the same way.`,...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5">
        <Story />
      </div>
    ),
  ],
})`,...b.input.parameters?.docs?.source},description:{story:`Phone width (390px): upright, side by side, a row to swipe through.`,...b.input.parameters?.docs?.description}}}})))()}S();export{g as Default,v as DragToReorder,b as OnPhone,_ as PrintUnderThePointer,y as ThreePhotos,x as __namedExportsOrder};