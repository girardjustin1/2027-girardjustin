import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{a as o,o as s,r as c}from"./justin-about-FqD6hx1x.js";import{n as l,t as u}from"./photo-table-CZPfOymB.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),s(),l(),d=t(),r(),{expect:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=a.meta({title:`Landing Page/Photo Table`,component:u,parameters:{layout:`padded`},args:{photos:c,objects:o},decorators:[e=>(0,d.jsx)(`div`,{className:`mx-auto max-w-[1300px] bg-background py-6 font-sans text-foreground`,children:(0,d.jsx)(e,{})})]}),h=e=>[...e.querySelectorAll(`[data-table-object]`)],g=m.story({play:async({canvas:e,canvasElement:t})=>{await f(e.getAllByRole(`img`)).toHaveLength(c.length);let n=h(t);await f(n).toHaveLength(o.length);for(let e of n)await f(e).toHaveAttribute(`aria-hidden`,`true`);if(window.innerWidth<768)return;await p(()=>f(n.every(e=>getComputedStyle(e).opacity===`1`)).toBe(!0),{timeout:5e3});let r=e=>t.querySelector(`[data-table-object="${e}"]`).offsetWidth;await f(r(`keyboard`)/r(`ball`)).toBeGreaterThan(5),await f(r(`keyboard`)/r(`ball`)).toBeLessThan(9)}}),_=m.story({play:async({canvasElement:e})=>{if(window.innerWidth<768)return;let t=[...e.querySelectorAll(`[data-table-print]`)];await f(t).toHaveLength(c.length);let n=t[1];await p(()=>f(getComputedStyle(n).opacity).toBe(`1`),{timeout:5e3});let r=n.getBoundingClientRect(),i=(e,t,n=1)=>({clientX:e,clientY:t,pointerId:1,pointerType:`mouse`,isPrimary:!0,button:0,buttons:n,bubbles:!0}),a=r.left+r.width/2,o=r.top+r.height/2;n.dispatchEvent(new PointerEvent(`pointerdown`,i(a,o)));for(let e=1;e<=12;e++)window.dispatchEvent(new PointerEvent(`pointermove`,i(a+e*14,o-e*6))),await new Promise(e=>setTimeout(e,25));window.dispatchEvent(new PointerEvent(`pointerup`,i(a+168,o-72,0))),await p(()=>f(n.getBoundingClientRect().left).toBeGreaterThan(r.left+100),{timeout:3e3}),await new Promise(e=>setTimeout(e,600)),await f(n.getBoundingClientRect().left).toBeGreaterThan(r.left+100),await f(Number(getComputedStyle(n).zIndex)).toBeGreaterThan(Number(getComputedStyle(t[0]).zIndex))}}),v=m.story({play:async({canvasElement:e})=>{if(window.innerWidth<768)return;let t=e.querySelector(`[data-table-object="cap"]`);await p(()=>f(getComputedStyle(t).opacity).toBe(`1`),{timeout:5e3});let n=t.getBoundingClientRect(),r=(e,t,n=1)=>({clientX:e,clientY:t,pointerId:1,pointerType:`mouse`,isPrimary:!0,button:0,buttons:n,bubbles:!0}),i=n.left+n.width/2,a=n.top+n.height/2;t.dispatchEvent(new PointerEvent(`pointerdown`,r(i,a)));for(let e=1;e<=12;e++)window.dispatchEvent(new PointerEvent(`pointermove`,r(i-e*12,a-e*8))),await new Promise(e=>setTimeout(e,25));window.dispatchEvent(new PointerEvent(`pointerup`,r(i-144,a-96,0))),await p(()=>f(t.getBoundingClientRect().left).toBeLessThan(n.left-60),{timeout:3e3})}}),y=m.story({decorators:[e=>(0,d.jsx)(`div`,{className:`mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5`,children:(0,d.jsx)(e,{})})]}),b=[`Default`,`DragAPrint`,`DragAThing`,`OnPhone`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('img')).toHaveLength(JUSTIN_FAMILY_PHOTOS.length);
    const all = things(canvasElement);
    await expect(all).toHaveLength(JUSTIN_TABLE_OBJECTS.length);
    for (const thing of all) await expect(thing).toHaveAttribute('aria-hidden', 'true');
    if (window.innerWidth < 768) return;
    // They arrive one after another.
    await waitFor(() => expect(all.every((thing) => getComputedStyle(thing).opacity === '1')).toBe(true), { timeout: 5000 });
    // True proportions: the golf ball is far smaller than the keyboard.
    const width = (name: string) => canvasElement.querySelector<HTMLElement>(\`[data-table-object="\${name}"]\`)!.offsetWidth;
    await expect(width('keyboard') / width('ball')).toBeGreaterThan(5);
    await expect(width('keyboard') / width('ball')).toBeLessThan(9);
  },
})`,...g.input.parameters?.docs?.source},description:{story:`The prints with the things round them. The things are decoration; the photos are what a screen reader gets.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    if (window.innerWidth < 768) return;
    const prints = [...canvasElement.querySelectorAll<HTMLElement>('[data-table-print]')];
    await expect(prints).toHaveLength(JUSTIN_FAMILY_PHOTOS.length);
    const print = prints[1];
    await waitFor(() => expect(getComputedStyle(print).opacity).toBe('1'), { timeout: 5000 });
    const from = print.getBoundingClientRect();
    const at = (x: number, y: number, buttons = 1) => ({ clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons, bubbles: true });
    const x = from.left + from.width / 2;
    const y = from.top + from.height / 2;
    print.dispatchEvent(new PointerEvent('pointerdown', at(x, y)));
    for (let i = 1; i <= 12; i++) {
      window.dispatchEvent(new PointerEvent('pointermove', at(x + i * 14, y - i * 6)));
      await new Promise((done) => setTimeout(done, 25));
    }
    window.dispatchEvent(new PointerEvent('pointerup', at(x + 168, y - 72, 0)));
    // It stays where it was let go, and nothing else has moved to make room.
    await waitFor(() => expect(print.getBoundingClientRect().left).toBeGreaterThan(from.left + 100), { timeout: 3000 });
    await new Promise((done) => setTimeout(done, 600));
    await expect(print.getBoundingClientRect().left).toBeGreaterThan(from.left + 100);
    await expect(Number(getComputedStyle(print).zIndex)).toBeGreaterThan(Number(getComputedStyle(prints[0]).zIndex));
  },
})`,..._.input.parameters?.docs?.source},description:{story:`A print can be picked up, carried anywhere on the table and left there; it then lies over the other prints.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    if (window.innerWidth < 768) return;
    const cap = canvasElement.querySelector<HTMLElement>('[data-table-object="cap"]')!;
    await waitFor(() => expect(getComputedStyle(cap).opacity).toBe('1'), { timeout: 5000 });
    const from = cap.getBoundingClientRect();
    const at = (x: number, y: number, buttons = 1) => ({ clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons, bubbles: true });
    const x = from.left + from.width / 2;
    const y = from.top + from.height / 2;
    cap.dispatchEvent(new PointerEvent('pointerdown', at(x, y)));
    for (let i = 1; i <= 12; i++) {
      window.dispatchEvent(new PointerEvent('pointermove', at(x - i * 12, y - i * 8)));
      await new Promise((done) => setTimeout(done, 25));
    }
    window.dispatchEvent(new PointerEvent('pointerup', at(x - 144, y - 96, 0)));
    await waitFor(() => expect(cap.getBoundingClientRect().left).toBeLessThan(from.left - 60), { timeout: 3000 });
  },
})`,...v.input.parameters?.docs?.source},description:{story:`A thing can be picked up and moved.`,...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5">
        <Story />
      </div>
    ),
  ],
})`,...y.input.parameters?.docs?.source},description:{story:`Phone width (390px): the prints are a row to swipe, with the things in a strip under it.`,...y.input.parameters?.docs?.description}}}})))()}x();export{g as Default,_ as DragAPrint,v as DragAThing,y as OnPhone,b as __namedExportsOrder};