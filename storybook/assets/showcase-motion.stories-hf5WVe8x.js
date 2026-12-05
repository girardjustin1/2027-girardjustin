import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-DVOkPUwT.js";import{n as s,t as c}from"./showcase-UEwFce5R.js";import{i as l,t as u}from"./showcase-legacy-D78SjqY6.js";import{n as d,t as f}from"./showcase-location-DUal4iVM.js";function p(){let e=u.projects[1],[t,n]=(0,g.useState)(f),[r,i]=(0,g.useState)(!1);return(0,_.jsxs)(`div`,{className:`min-h-svh bg-background p-16 font-sans text-foreground`,children:[(0,_.jsx)(`p`,{className:`m-0 text-sm text-muted-foreground`,children:`A page with one project card. Click it; Escape closes the project.`}),(0,_.jsx)(`button`,{type:`button`,"data-cover-id":e.id,"aria-label":`Open ${e.name}`,onClick:()=>{n({project:e.id,shot:null,overlay:null}),i(!0)},className:`mt-8 block h-[420px] w-[300px] cursor-zoom-in overflow-hidden rounded-[48px] bg-muted`,style:{visibility:r?`hidden`:void 0},children:(0,_.jsx)(`img`,{src:e.cover.src,alt:``,className:`size-full object-cover`,style:{objectPosition:e.cover.position}})}),r?(0,_.jsx)(c,{...u,fill:`fixed`,location:t,onLocationChange:n,outside:{animateIn:!0,onClosed:()=>i(!1),coverRect:e=>{let t=document.querySelector(`[data-cover-id="${e}"]`);if(!t)return null;let n=t.getBoundingClientRect();return{x:n.left,y:n.top,w:n.width,h:n.height,radius:48}}}}):null]})}function m(){let[e,t]=(0,g.useState)({project:`tablelist`,shot:null,overlay:null}),[n,r]=(0,g.useState)(!0);return(0,_.jsxs)(`div`,{className:`relative min-h-[200svh] bg-background`,children:[(0,_.jsx)(`div`,{"data-cover-id":`tablelist`,"data-testid":`card`,className:`absolute top-[105svh] left-[60%] h-[420px] w-[300px] rounded-[48px] bg-muted`,style:{visibility:n?`hidden`:`visible`}}),n?(0,_.jsx)(c,{...u,fill:`fixed`,location:e,onLocationChange:t,outside:{animateIn:!1,onClosed:()=>r(!1),coverRect:e=>{let t=document.querySelector(`[data-cover-id="${e}"]`);if(!t)return null;let n=t.getBoundingClientRect();return{x:n.left,y:n.top,w:n.width,h:n.height,radius:48}}}}):null]})}function h(){let[e,t]=(0,g.useState)({project:null,shot:null,overlay:`resume`});return(0,_.jsxs)(`div`,{className:`relative min-h-svh bg-background`,children:[u.projects.slice(0,3).map((e,t)=>(0,_.jsx)(`div`,{"data-cover-id":e.id,className:`absolute top-[30svh] h-[420px] w-[300px] rounded-[48px] bg-muted`,style:{left:`${4+t*32}%`}},e.id)),(0,_.jsx)(c,{...u,fill:`fixed`,location:e,onLocationChange:t,outside:{animateIn:!1,onClosed:()=>{},coverRect:e=>{let t=document.querySelector(`[data-cover-id="${e}"]`);if(!t)return null;let n=t.getBoundingClientRect();return{x:n.left,y:n.top,w:n.width,h:n.height,radius:48}}}})]})}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{n(),g=i(),a(),l(),s(),d(),_=t(),r(),{expect:v,fireEvent:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C=o.meta({title:`Showcase (new base)/Motion and Scrolling`,component:c,parameters:{layout:`fullscreen`},args:u}),w=e=>parseFloat(getComputedStyle(e).opacity)>.99,T=C.story({play:async({canvas:e})=>{let t=e.getByRole(`img`,{name:/Angled collage of Fusion Worldwide/}).closest(`button`),n=S(t).getByText(`Fusion Worldwide`).parentElement;await x(()=>v(w(t)).toBe(!0),{timeout:3e3}),await v(getComputedStyle(n).opacity).toBe(`0`);let r=t.getBoundingClientRect().width;await b.tab(),await b.tab(),await b.tab(),await b.tab(),await v(t).toHaveFocus(),await x(()=>v(parseFloat(getComputedStyle(n).opacity)).toBeGreaterThan(.99)),await x(()=>v(t.getBoundingClientRect().width).toBeGreaterThan(r*2),{timeout:3e3})}}),E=C.story({play:async({canvas:e})=>{let t=e.getByRole(`img`,{name:/Printed mailer box/}).closest(`button`),n=e.getByRole(`img`,{name:/Angled collage of Fusion Worldwide/}).closest(`button`);await x(()=>v(w(t)).toBe(!0),{timeout:3e3});let r=t.getBoundingClientRect().width,i=n.getBoundingClientRect().width;await b.hover(t),await x(()=>v(t.getBoundingClientRect().width).toBeGreaterThan(r*2),{timeout:3e3}),await v(n.getBoundingClientRect().width).toBeLessThan(i*.85),await v(S(t).getByText(`Pet Insurance`)).toBeInTheDocument(),await b.unhover(t),await x(()=>v(Math.abs(t.getBoundingClientRect().width-r)).toBeLessThan(1),{timeout:3e3}),await v(S(t).queryByText(`Pet Insurance`)).toBeNull()}}),D=C.story({play:async({canvas:e})=>{let t=[/Angled collage of Fusion Worldwide/,/Printed mailer box/].map(t=>e.getByRole(`img`,{name:t}).closest(`button`));await x(()=>v(t.every(w)).toBe(!0),{timeout:3e3});let n=t.map(e=>e.getBoundingClientRect().width);await b.hover(t[0]),await b.hover(t[1]),await b.unhover(t[1]),await new Promise(e=>setTimeout(e,500)),t.forEach((e,t)=>v(Math.abs(e.getBoundingClientRect().width-n[t])).toBeLessThan(1))}}),O=C.story({play:async({canvas:e})=>{let t=e.getByRole(`img`,{name:/Angled collage of Fusion Worldwide/}).closest(`button`),n=[...t.closest(`ul`).querySelectorAll(`button`)];await v(n).toHaveLength(7);let r=e=>n[e].getBoundingClientRect();await v(r(3).top).toBe(r(0).top),await v(r(4).top).toBeGreaterThan(r(0).bottom),await v(Math.abs((r(4).left+r(6).right)/2-(r(0).left+r(3).right)/2)).toBeLessThan(1),await v(r(4).left).toBeGreaterThan(r(0).left+20);let i=t.closest(`ul`).parentElement;await v(i.scrollHeight).toBeGreaterThan(i.clientHeight);let a=r(4).top;i.scrollTop=200,await x(()=>v(r(4).top).toBeLessThan(a-100));let o=e.getAllByLabelText(/^Placeholder, picture/)[0];await x(()=>v(new DOMMatrixReadOnly(getComputedStyle(o.parentElement).transform).m42).toBeLessThan(-100))}}),k=C.story({play:async({canvas:e})=>{let t=e.getByRole(`img`,{name:/Pawlicy Advisor comparison|Printed mailer box/});await b.click(t);let n=await e.findByRole(`region`,{name:`Pawlicy Advisor details`});await x(()=>v(n).toBeVisible());let r=S(n).getByRole(`button`,{name:`Scroll for details`});await x(()=>v(r).toBeVisible()),await v(r).toHaveFocus(),await v(r).toHaveAttribute(`aria-expanded`,`false`),await v(e.queryByRole(`dialog`)).toBeNull();let i=e.getAllByRole(`button`,{name:/^Pawlicy Advisor, picture/});await v(i).toHaveLength(13);for(let e of i)await v(e).toBeVisible()}}),A=C.story({args:{initial:{project:1}},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 8 of 13/}),n=e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 2 of 13/});await x(()=>v(t.getBoundingClientRect().width).toBeGreaterThan(0)),await new Promise(e=>setTimeout(e,150)),await b.keyboard(`{Escape}`),await new Promise(e=>setTimeout(e,300)),await v(getComputedStyle(t).opacity).toBe(`1`),await v(getComputedStyle(n).opacity).toBe(`1`),await v(Number(getComputedStyle(t).zIndex)).toBeGreaterThan(Number(getComputedStyle(n).zIndex)),await x(()=>v(e.getByRole(`img`,{name:/Printed mailer box/})).toBeVisible(),{timeout:3e3}),await x(()=>v(getComputedStyle(t).opacity).toBe(`0`),{timeout:3e3})}}),j=C.story({args:{initial:{project:5}},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:/^Tablelist, picture 12 of 12/}),n=e.getAllByRole(`button`,{name:/^Tablelist, picture/});await x(()=>{let e=n.map(e=>e.getBoundingClientRect()),r=Math.min(...e.map(e=>e.left)),i=Math.max(...e.map(e=>e.right)),a=Math.min(...e.map(e=>e.top)),o=Math.max(...e.map(e=>e.bottom)),s=t.getBoundingClientRect();v(Math.abs((s.left+s.right)/2-(r+i)/2)).toBeLessThan(2),v(Math.abs((s.top+s.bottom)/2-(a+o)/2)).toBeLessThan(2)},{timeout:3e3})}}),M=C.story({args:{initial:{project:0,shot:4}},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:/picture 5 of 12/});await v(t).toHaveAttribute(`aria-current`,`true`),await y.wheel(t,{deltaY:20}),await new Promise(e=>setTimeout(e,500)),await v(t).toHaveAttribute(`aria-current`,`true`);for(let e=0;e<6;e++)await y.wheel(t,{deltaY:40});await x(()=>v(e.getByRole(`button`,{name:/picture 6 of 12/})).toHaveAttribute(`aria-current`,`true`))}}),N=e=>new Promise(t=>setTimeout(t,e)),P=C.story({args:{initial:{project:1}},play:async({canvas:e})=>{let t=e.getByRole(`region`,{name:`Pawlicy Advisor details`}),n=e.getByRole(`button`,{name:`Scroll for details`});await v(n).toBeVisible(),await v(n.querySelector(`svg`)).toHaveClass(`animate-bounce`),await y.wheel(t,{deltaY:20}),await v(e.getByRole(`region`,{name:`Pawlicy Advisor details`})).toBeInTheDocument(),await N(400);for(let e=0;e<6;e++)await y.wheel(t,{deltaY:60});await e.findByRole(`region`,{name:`Cheers Cash details`}),await N(300),await v(e.getByRole(`region`,{name:`Cheers Cash details`})).toBeInTheDocument(),await v(e.getByRole(`button`,{name:/^Cheers Cash, picture 1 of 9/})).not.toHaveAttribute(`aria-current`),await v(e.queryByRole(`dialog`)).toBeNull(),await v(e.queryAllByLabelText(/^Go to /)).toHaveLength(0);for(let t of[`Pawlicy Advisor details`,`Fusion Worldwide details`,`Fusion Worldwide details`]){await N(800);for(let t=0;t<3;t++)await y.wheel(e.getByRole(`region`,{name:/details$/}),{deltaY:-60});await e.findByRole(`region`,{name:t})}await N(800),await b.keyboard(`{ArrowDown}`),await e.findByRole(`region`,{name:`Pawlicy Advisor details`}),await b.click(e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 1 of 13/})),await x(()=>v(e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 1 of 13/})).toHaveAttribute(`aria-current`,`true`))}}),F=C.story({args:{showDetails:!1,initial:{project:1,shot:12}},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 13 of 13/});await v(t).toHaveAttribute(`aria-current`,`true`),await v(e.queryByRole(`button`,{name:`Scroll for details`})).toBeNull(),await N(400);for(let e=0;e<3;e++)await y.wheel(t,{deltaY:60});await x(()=>v(t).not.toHaveAttribute(`aria-current`)),await v(e.queryByRole(`dialog`)).toBeNull(),await v(e.getByRole(`region`,{name:`Pawlicy Advisor`})).toBeInTheDocument(),await N(900),await b.click(t),await x(()=>v(t).toHaveAttribute(`aria-current`,`true`)),await N(700),await b.click(e.getByRole(`button`,{name:`Back to all pictures`})),await x(()=>v(t).not.toHaveAttribute(`aria-current`))}}),I=C.story({args:{initial:{project:1,shot:12}},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 13 of 13/});await v(t).toHaveAttribute(`aria-current`,`true`),await N(400),await y.wheel(t,{deltaY:30}),await v(e.queryByRole(`dialog`)).toBeNull(),await N(400);for(let e=0;e<3;e++)await y.wheel(t,{deltaY:60});let n=await e.findByRole(`dialog`,{name:`Pawlicy Advisor: Project details`});await x(()=>v(n).toBeVisible()),await y.wheel(n,{deltaY:-200}),await v(e.getByRole(`dialog`,{name:`Pawlicy Advisor: Project details`})).toBeVisible(),await N(800);for(let e=0;e<3;e++)await y.wheel(n,{deltaY:-60});await x(()=>v(e.queryByRole(`dialog`)).toBeNull()),await v(e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 13 of 13/})).toHaveAttribute(`aria-current`,`true`)}}),L=C.story({args:{initial:{project:1,shot:2}},play:async({canvas:e})=>{await b.keyboard(`{Escape}`),await x(()=>v(e.queryByRole(`button`,{name:/picture 3 of 13/})).not.toHaveAttribute(`aria-current`)),await b.keyboard(`{Escape}`),await x(()=>v(e.queryByRole(`region`,{name:`Pawlicy Advisor details`})).not.toBeInTheDocument())}}),R=C.story({args:{initial:{resume:!0}},play:async({canvas:e})=>{await v(e.getByRole(`region`,{name:`Resume`})).toBeVisible(),await b.keyboard(`{Escape}`),await x(()=>v(e.getByRole(`button`,{name:`Resume`})).toHaveAttribute(`aria-pressed`,`false`))}}),z=C.story({parameters:{controls:{disable:!0}},render:()=>(0,_.jsx)(p,{}),play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Open Pawlicy Advisor`});await b.click(t),await x(()=>v(e.getByRole(`region`,{name:`Pawlicy Advisor details`})).toBeVisible(),{timeout:4e3}),await v(getComputedStyle(t).visibility).toBe(`hidden`),await v(e.getByRole(`button`,{name:`Scroll for details`})).toBeVisible(),await v(e.getAllByRole(`button`,{name:/^Pawlicy Advisor, picture/})).toHaveLength(13),await v(e.queryByRole(`dialog`)).toBeNull(),await v(e.queryByRole(`navigation`,{name:`Primary`})).toBeNull();let n=e.getByRole(`button`,{name:`Close Pawlicy Advisor`});window.matchMedia(`(hover: none)`).matches?await v(n).toBeVisible():await v(n).not.toBeVisible();let r=e.getByRole(`button`,{name:`Back`});await v(r).toHaveAttribute(`data-cursor`,`close`),await b.click(r),await x(()=>v(e.queryByRole(`region`,{name:`Pawlicy Advisor details`})).toBeNull()),await x(()=>v(getComputedStyle(t).visibility).toBe(`visible`),{timeout:5e3}),await v(e.queryByRole(`button`,{name:`Back`})).toBeNull(),await v(e.queryByLabelText(/^Pawlicy Advisor, picture/)).toBeNull()}}),B=C.story({parameters:{controls:{disable:!0}},render:()=>(0,_.jsx)(m,{}),play:async({canvas:e,canvasElement:t})=>{let n=e.getByTestId(`card`),r=await e.findByRole(`button`,{name:/^Tablelist, picture 1 of 12/},{timeout:4e3});await x(()=>v(e.getByRole(`region`,{name:`Tablelist details`})).toBeVisible(),{timeout:4e3});let i=n.getBoundingClientRect();await v(i.top).toBeGreaterThan(window.innerHeight),await N(600),await b.keyboard(`{Escape}`),await x(()=>v(Math.abs(r.getBoundingClientRect().top-i.top)).toBeLessThan(3),{timeout:4e3});let a=t.querySelector(`.fixed.inset-0`);await v([a,...a.querySelectorAll(`*`)].every(e=>e.scrollTop===0)).toBe(!0),await x(()=>v(getComputedStyle(n).visibility).toBe(`visible`),{timeout:5e3})}}),V=C.story({parameters:{controls:{disable:!0}},render:()=>(0,_.jsx)(h,{}),play:async({canvas:e,canvasElement:t})=>{await x(()=>v(e.getByRole(`region`,{name:`Resume`})).toBeVisible(),{timeout:4e3}),await N(600);let n=[...t.querySelectorAll(`button[aria-label*=", picture "]`)];await v(n.length).toBeGreaterThan(10),await v(n.every(e=>getComputedStyle(e).opacity===`0`)).toBe(!0)}}),H=C.story({args:{initial:{project:3}},play:async({canvas:e})=>{let t=e.getByRole(`button`,{name:`Back`});await v(t).toHaveAttribute(`data-cursor`,`close`),await v(e.queryByRole(`button`,{name:`Previous picture`})).toBeNull(),await v(e.queryByRole(`button`,{name:`Next picture`})).toBeNull(),await b.click(t),await x(()=>v(e.queryByRole(`region`,{name:`TowerIQ details`})).toBeNull())}}),U=C.story({args:{initial:{project:0,shot:4}},play:async({canvas:e})=>{let t=t=>e.getByRole(`button`,{name:RegExp(`picture ${t} of 12`)}),n=e.getByRole(`button`,{name:`Back`}),r=()=>e.getByRole(`button`,{name:`Previous picture`}),i=()=>e.getByRole(`button`,{name:`Next picture`});await v(t(5)).toHaveAttribute(`aria-current`,`true`),await v(n).toHaveAttribute(`data-cursor`,`back`),await v(r()).toHaveAttribute(`data-cursor`,`left`),await v(r()).toHaveAttribute(`aria-disabled`,`false`),await v(i()).toHaveAttribute(`data-cursor`,`right`),await v(i()).toHaveAttribute(`aria-disabled`,`false`),await v(r()).toHaveAttribute(`data-cursor-solid`),await v(i()).toHaveAttribute(`data-cursor-solid`);let a=n.getBoundingClientRect(),o=r().getBoundingClientRect(),s=i().getBoundingClientRect(),c=t(5).getBoundingClientRect();await v(Math.abs(o.width-a.width/2)).toBeLessThan(1),await v(Math.abs(s.width-a.width/2)).toBeLessThan(1),await v(Math.abs(o.left-a.left)).toBeLessThan(1),await v(Math.abs(s.left-(a.left+a.width/2))).toBeLessThan(1),await v(s.top).toBe(o.top),await v(s.height).toBe(o.height),await v(o.top).toBeLessThanOrEqual(c.top+1),await v(o.bottom).toBeGreaterThanOrEqual(c.bottom-1);let l={x:a.left+a.width/2,y:c.top+c.height/2};await v(document.elementFromPoint(l.x-10,l.y)).toBe(r()),await v(document.elementFromPoint(l.x+10,l.y)).toBe(i());for(let e of[4,5,6])await v(t(e)).toHaveAttribute(`data-cursor`,`dot`);await b.click(i()),await x(()=>v(t(6)).toHaveAttribute(`aria-current`,`true`)),await v(t(5)).not.toHaveAttribute(`aria-current`);for(let e=5;e>=1;e--)await b.click(r()),await x(()=>v(t(e)).toHaveAttribute(`aria-current`,`true`));await v(r()).toHaveAttribute(`aria-disabled`,`true`),await v(r()).toHaveAttribute(`data-cursor`,`dot`),await v(i()).toHaveAttribute(`data-cursor`,`right`),await b.click(r()),await new Promise(e=>setTimeout(e,300)),await v(t(1)).toHaveAttribute(`aria-current`,`true`),await v(n).toHaveAttribute(`data-cursor`,`back`),await v(i()).toBeInTheDocument()}}),W=[`CoverNameOnHover`,`CoverGrowsOnHover`,`PointerPassingThrough`,`SecondRowScrollsDown`,`ProjectOpens`,`ClosesBackUnderTheCover`,`VideoInTheMiddle`,`FilmstripFollowsTheWheel`,`ScrollLeadsToTheNextProject`,`WithoutTheDetailsSheet`,`ScrollPastTheLastPictureOpensTheDetails`,`EscapeStepsBack`,`ResumeClosesOnEscape`,`OpensOverAPage`,`FoldsBackOntoACardBelowTheWindow`,`NoPicturesUnderTheResume`,`MosaicCursorHint`,`FilmstripCursorHints`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ }).closest('button')!;
    const pill = within(cover).getByText('Fusion Worldwide').parentElement!;
    await waitFor(() => expect(risen(cover)).toBe(true), { timeout: 3000 });
    await expect(getComputedStyle(pill).opacity).toBe('0');
    const before = cover.getBoundingClientRect().width;
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(cover).toHaveFocus();
    await waitFor(() => expect(parseFloat(getComputedStyle(pill).opacity)).toBeGreaterThan(0.99));
    // The focused cover grows wide, the same as under the pointer.
    await waitFor(() => expect(cover.getBoundingClientRect().width).toBeGreaterThan(before * 2), { timeout: 3000 });
  },
})`,...T.input.parameters?.docs?.source},description:{story:`A cover's name sits on a pill at the foot of the card. It is hidden until the cover is hovered or
reached with the keyboard (checked here with focus); on touch screens and phones it always shows.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Printed mailer box/ }).closest('button')!;
    const first = canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ }).closest('button')!;
    await waitFor(() => expect(risen(cover)).toBe(true), { timeout: 3000 });
    const before = cover.getBoundingClientRect().width;
    const firstBefore = first.getBoundingClientRect().width;
    await userEvent.hover(cover);
    await waitFor(() => expect(cover.getBoundingClientRect().width).toBeGreaterThan(before * 2), { timeout: 3000 });
    await expect(first.getBoundingClientRect().width).toBeLessThan(firstBefore * 0.85);
    await expect(within(cover).getByText('Pet Insurance')).toBeInTheDocument();
    await userEvent.unhover(cover);
    await waitFor(() => expect(Math.abs(cover.getBoundingClientRect().width - before)).toBeLessThan(1), { timeout: 3000 });
    await expect(within(cover).queryByText('Pet Insurance')).toBeNull();
  },
})`,...E.input.parameters?.docs?.source},description:{story:`The cover under the pointer grows wide, showing more of its picture, and the others narrow to make
room, so the row keeps its length. The wide cover's pill adds the kind of work. Keyboard focus does
the same. Off for touch, phones and reduced motion.`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const covers = [/Angled collage of Fusion Worldwide/, /Printed mailer box/].map(
      (name) => canvas.getByRole('img', { name }).closest('button')!,
    );
    await waitFor(() => expect(covers.every(risen)).toBe(true), { timeout: 3000 });
    const before = covers.map((el) => el.getBoundingClientRect().width);
    // Across two covers and off again, well inside the wait.
    await userEvent.hover(covers[0]);
    await userEvent.hover(covers[1]);
    await userEvent.unhover(covers[1]);
    await new Promise((resolve) => setTimeout(resolve, 500));
    covers.forEach((el, i) => expect(Math.abs(el.getBoundingClientRect().width - before[i])).toBeLessThan(1));
  },
})`,...D.input.parameters?.docs?.source},description:{story:`A pointer that only passes over the covers moves nothing: a cover grows once the pointer has
stayed on it for a moment, and the row waits a moment before it relaxes.`,...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const first = canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ }).closest('button')!;
    const covers = [...first.closest('ul')!.querySelectorAll('button')];
    await expect(covers).toHaveLength(7);
    const box = (i: number) => covers[i].getBoundingClientRect();
    await expect(box(3).top).toBe(box(0).top);
    await expect(box(4).top).toBeGreaterThan(box(0).bottom);
    // The short row is centred under the full one.
    await expect(Math.abs((box(4).left + box(6).right) / 2 - (box(0).left + box(3).right) / 2)).toBeLessThan(1);
    await expect(box(4).left).toBeGreaterThan(box(0).left + 20);
    const scroller = first.closest('ul')!.parentElement!;
    await expect(scroller.scrollHeight).toBeGreaterThan(scroller.clientHeight);
    const before = box(4).top;
    scroller.scrollTop = 200;
    await waitFor(() => expect(box(4).top).toBeLessThan(before - 100));
    // Folded pictures are hidden from screen readers, so they are found by their label, not by role.
    const picture = canvas.getAllByLabelText(/^Placeholder, picture/)[0];
    await waitFor(() => expect(new DOMMatrixReadOnly(getComputedStyle(picture.parentElement!).transform).m42).toBeLessThan(-100));
  },
})`,...O.input.parameters?.docs?.source},description:{story:`Seven covers sit as four and three. The second row shows below the first and the covers scroll
down to it; the pictures folded under each cover ride along, so a project in the second row still
opens from under its own cover.`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Pawlicy Advisor comparison|Printed mailer box/ });
    await userEvent.click(cover);
    const panel = await canvas.findByRole('region', { name: 'Pawlicy Advisor details' });
    await waitFor(() => expect(panel).toBeVisible());
    const button = within(panel).getByRole('button', { name: 'Scroll for details' });
    await waitFor(() => expect(button).toBeVisible());
    // Keyboard users land on the button; the details sheet stays shut until it is pressed.
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('dialog')).toBeNull();
    const pictures = canvas.getAllByRole('button', { name: /^Pawlicy Advisor, picture/ });
    await expect(pictures).toHaveLength(13);
    for (const picture of pictures) await expect(picture).toBeVisible();
  },
})`,...k.input.parameters?.docs?.source},description:{story:`Opening a cover sends its pictures out into the mosaic, with the "Scroll for details" button underneath.`,...k.input.parameters?.docs?.description}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 1 } },
  play: async ({ canvas }) => {
    // Pawlicy Advisor's cover is its eighth picture.
    const coverPicture = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 8 of 13/ });
    const another = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 2 of 13/ });
    // The Showcase starts in place without motion and moves from its second frame on: closing before
    // that would be instant, so let it settle first.
    await waitFor(() => expect(coverPicture.getBoundingClientRect().width).toBeGreaterThan(0));
    await new Promise((resolve) => setTimeout(resolve, 150));
    await userEvent.keyboard('{Escape}');
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(getComputedStyle(coverPicture).opacity).toBe('1');
    await expect(getComputedStyle(another).opacity).toBe('1');
    await expect(Number(getComputedStyle(coverPicture).zIndex)).toBeGreaterThan(Number(getComputedStyle(another).zIndex));
    await waitFor(() => expect(canvas.getByRole('img', { name: /Printed mailer box/ })).toBeVisible(), { timeout: 3000 });
    await waitFor(() => expect(getComputedStyle(coverPicture).opacity).toBe('0'), { timeout: 3000 });
  },
})`,...A.input.parameters?.docs?.source},description:{story:`Closing a project stacks its pictures back under the cover they came from. They stay solid the whole
way (no fade), the cover's own picture travels on top, and the cover is back when they have landed.`,...A.input.parameters?.docs?.description}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 5 } },
  play: async ({ canvas }) => {
    const video = canvas.getByRole('button', { name: /^Tablelist, picture 12 of 12/ });
    const all = canvas.getAllByRole('button', { name: /^Tablelist, picture/ });
    await waitFor(
      () => {
        const boxes = all.map((el) => el.getBoundingClientRect());
        const left = Math.min(...boxes.map((b) => b.left));
        const right = Math.max(...boxes.map((b) => b.right));
        const top = Math.min(...boxes.map((b) => b.top));
        const bottom = Math.max(...boxes.map((b) => b.bottom));
        const box = video.getBoundingClientRect();
        expect(Math.abs((box.left + box.right) / 2 - (left + right) / 2)).toBeLessThan(2);
        expect(Math.abs((box.top + box.bottom) / 2 - (top + bottom) / 2)).toBeLessThan(2);
      },
      { timeout: 3000 },
    );
  },
})`,...j.input.parameters?.docs?.source},description:{story:`A project's video sits in the exact middle of its mosaic, with the still pictures around it.
It keeps its place in the order: in the filmstrip it is still the last picture.`,...j.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    const fifth = canvas.getByRole('button', { name: /picture 5 of 12/ });
    await expect(fifth).toHaveAttribute('aria-current', 'true');
    await fireEvent.wheel(fifth, { deltaY: 20 });
    await new Promise((resolve) => setTimeout(resolve, 500));
    await expect(fifth).toHaveAttribute('aria-current', 'true');
    for (let i = 0; i < 6; i++) await fireEvent.wheel(fifth, { deltaY: 40 });
    await waitFor(() => expect(canvas.getByRole('button', { name: /picture 6 of 12/ })).toHaveAttribute('aria-current', 'true'));
  },
})`,...M.input.parameters?.docs?.source},description:{story:`The filmstrip follows the wheel and comes to rest on a picture. A light touch falls back to the
picture it started on; a push carries on to the next one.`,...M.input.parameters?.docs?.description}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 1 } },
  play: async ({ canvas }) => {
    const panel = canvas.getByRole('region', { name: 'Pawlicy Advisor details' });
    // The words under the pictures, with an arrow that hops.
    const hint = canvas.getByRole('button', { name: 'Scroll for details' });
    await expect(hint).toBeVisible();
    await expect(hint.querySelector('svg')).toHaveClass('animate-bounce');
    // A small nudge changes nothing.
    await fireEvent.wheel(panel, { deltaY: 20 });
    await expect(canvas.getByRole('region', { name: 'Pawlicy Advisor details' })).toBeInTheDocument();
    // A scroll down goes to the next project, and the rest of that push does not run on to the one after.
    await pause(400);
    for (let i = 0; i < 6; i++) await fireEvent.wheel(panel, { deltaY: 60 });
    await canvas.findByRole('region', { name: 'Cheers Cash details' });
    await pause(300);
    await expect(canvas.getByRole('region', { name: 'Cheers Cash details' })).toBeInTheDocument();
    // No picture is singled out, and nothing has opened.
    await expect(canvas.getByRole('button', { name: /^Cheers Cash, picture 1 of 9/ })).not.toHaveAttribute('aria-current');
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(canvas.queryAllByLabelText(/^Go to /)).toHaveLength(0);
    // Scrolling up, in new gestures, goes back to the one before, and stops at the first project.
    for (const name of ['Pawlicy Advisor details', 'Fusion Worldwide details', 'Fusion Worldwide details']) {
      await pause(800);
      for (let i = 0; i < 3; i++) await fireEvent.wheel(canvas.getByRole('region', { name: /details$/ }), { deltaY: -60 });
      await canvas.findByRole('region', { name });
    }
    // The arrows: down to the next project, up to the one before.
    await pause(800);
    await userEvent.keyboard('{ArrowDown}');
    await canvas.findByRole('region', { name: 'Pawlicy Advisor details' });
    // A click on a picture leads in among the pictures.
    await userEvent.click(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 1 of 13/ }));
    await waitFor(() => expect(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 1 of 13/ })).toHaveAttribute('aria-current', 'true'));
  },
})`,...P.input.parameters?.docs?.source},description:{story:`With all of a project's pictures in view, scrolling leads to the next project, and back up to the
one before: one project for each gesture, stopping at the first and the last. The down and up
arrows do the same. A click on a picture is the way in among the pictures. The words under the
pictures are a button that opens the details. There is no row of dots to jump between projects.`,...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { showDetails: false, initial: { project: 1, shot: 12 } },
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 13 of 13/ });
    await expect(last).toHaveAttribute('aria-current', 'true');
    await expect(canvas.queryByRole('button', { name: 'Scroll for details' })).toBeNull();
    // A real push past the end goes back to all the pictures; nothing opens.
    await pause(400);
    for (let i = 0; i < 3; i++) await fireEvent.wheel(last, { deltaY: 60 });
    await waitFor(() => expect(last).not.toHaveAttribute('aria-current'));
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(canvas.getByRole('region', { name: 'Pawlicy Advisor' })).toBeInTheDocument();
    // In among the pictures again, at the last one: the right half of the row leads back out.
    await pause(900);
    await userEvent.click(last);
    await waitFor(() => expect(last).toHaveAttribute('aria-current', 'true'));
    await pause(700);
    await userEvent.click(canvas.getByRole('button', { name: 'Back to all pictures' }));
    await waitFor(() => expect(last).not.toHaveAttribute('aria-current'));
  },
})`,...F.input.parameters?.docs?.source},description:{story:`\`showDetails={false}\` (the landing page's setting for now): there is no "Scroll for details", and
from the last picture a further scroll, or a click on the right half of the row, goes back to all
the project's pictures.`,...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 1, shot: 12 } },
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 13 of 13/ });
    await expect(last).toHaveAttribute('aria-current', 'true');
    // A small nudge is not enough.
    await pause(400);
    await fireEvent.wheel(last, { deltaY: 30 });
    await expect(canvas.queryByRole('dialog')).toBeNull();
    // A real push past the end opens the details.
    await pause(400);
    for (let i = 0; i < 3; i++) await fireEvent.wheel(last, { deltaY: 60 });
    const sheet = await canvas.findByRole('dialog', { name: 'Pawlicy Advisor: Project details' });
    await waitFor(() => expect(sheet).toBeVisible());
    // What is left of that same gesture does not close it again.
    await fireEvent.wheel(sheet, { deltaY: -200 });
    await expect(canvas.getByRole('dialog', { name: 'Pawlicy Advisor: Project details' })).toBeVisible();
    // A new gesture, scrolling up from the very top of the sheet, comes back to the last picture.
    await pause(800);
    for (let i = 0; i < 3; i++) await fireEvent.wheel(sheet, { deltaY: -60 });
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await expect(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 13 of 13/ })).toHaveAttribute('aria-current', 'true');
  },
})`,...I.input.parameters?.docs?.source},description:{story:`Past the last picture, a further scroll down opens the project's details; scrolling up from the
top of the details comes back to that picture.`,...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 1, shot: 2 } },
  play: async ({ canvas }) => {
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('button', { name: /picture 3 of 13/ })).not.toHaveAttribute('aria-current'));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'Pawlicy Advisor details' })).not.toBeInTheDocument());
  },
})`,...L.input.parameters?.docs?.source},description:{story:`Escape steps back out one level at a time: filmstrip, project, home.`,...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { resume: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Resume' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Resume' })).toHaveAttribute('aria-pressed', 'false'));
  },
})`,...R.input.parameters?.docs?.source},description:{story:`Escape closes the Resume overlay, the same step back as About.`,...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithACard />,
  play: async ({ canvas }) => {
    const card = canvas.getByRole('button', { name: 'Open Pawlicy Advisor' });
    await userEvent.click(card);
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Pawlicy Advisor details' })).toBeVisible(), { timeout: 4000 });
    await expect(getComputedStyle(card).visibility).toBe('hidden');
    await expect(canvas.getByRole('button', { name: 'Scroll for details' })).toBeVisible();
    await expect(canvas.getAllByRole('button', { name: /^Pawlicy Advisor, picture/ })).toHaveLength(13);
    await expect(canvas.queryByRole('dialog')).toBeNull();
    // Over a page a project has no top bar.
    await expect(canvas.queryByRole('navigation', { name: 'Primary' })).toBeNull();
    // The close button is there for touch and the keyboard; with a mouse it is not shown.
    const close = canvas.getByRole('button', { name: 'Close Pawlicy Advisor' });
    if (window.matchMedia('(hover: none)').matches) await expect(close).toBeVisible();
    else await expect(close).not.toBeVisible();
    // A click on the empty ground steps back out.
    const ground = canvas.getByRole('button', { name: 'Back' });
    await expect(ground).toHaveAttribute('data-cursor', 'close');
    await userEvent.click(ground);
    // The pictures fold back, then the Showcase goes and the card returns.
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'Pawlicy Advisor details' })).toBeNull());
    await waitFor(() => expect(getComputedStyle(card).visibility).toBe('visible'), { timeout: 5000 });
    await expect(canvas.queryByRole('button', { name: 'Back' })).toBeNull();
    await expect(canvas.queryByLabelText(/^Pawlicy Advisor, picture/)).toBeNull();
  },
})`,...z.input.parameters?.docs?.source},description:{story:`Over a page (how the landing page uses it): the Showcase has no covers of its own. A project's
pictures fly out of the card on the page underneath and fold back onto it, and the page shows
through while they do. When they have landed, the Showcase is taken away and the card is back.
A project here has no top bar. A click on the empty ground (or Escape) closes it; the small close
button in the corner is for touch and the keyboard, so with a mouse it stays out of sight.`,...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithACardBelowTheWindow />,
  play: async ({ canvas, canvasElement }) => {
    const card = canvas.getByTestId('card');
    const first = await canvas.findByRole('button', { name: /^Tablelist, picture 1 of 12/ }, { timeout: 4000 });
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Tablelist details' })).toBeVisible(), { timeout: 4000 });
    const target = card.getBoundingClientRect();
    await expect(target.top).toBeGreaterThan(window.innerHeight);
    await pause(600);
    await userEvent.keyboard('{Escape}');
    // Folded: the cover's picture stands on the card, and nothing inside the Showcase has scrolled.
    await waitFor(() => expect(Math.abs(first.getBoundingClientRect().top - target.top)).toBeLessThan(3), { timeout: 4000 });
    const showcase = canvasElement.querySelector('.fixed.inset-0')!;
    await expect([showcase, ...showcase.querySelectorAll('*')].every((el) => el.scrollTop === 0)).toBe(true);
    await waitFor(() => expect(getComputedStyle(card).visibility).toBe('visible'), { timeout: 5000 });
  },
})`,...B.input.parameters?.docs?.source},description:{story:`Over a page, a project folds back onto its card where the card is, even when that is below the
bottom edge of the window. (The Showcase's own row of covers, unseen here, has this project on
its second row; it once scrolled itself to bring that cover into view, which carried the folding
pictures well above the card. Found with Tablelist and One Bite, Dec 3 2026.)`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithTheResumeOverIt />,
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Resume' })).toBeVisible(), { timeout: 4000 });
    await pause(600);
    const pictures = [...canvasElement.querySelectorAll<HTMLElement>('button[aria-label*=", picture "]')];
    await expect(pictures.length).toBeGreaterThan(10);
    await expect(pictures.every((picture) => getComputedStyle(picture).opacity === '0')).toBe(true);
  },
})`,...V.input.parameters?.docs?.source},description:{story:`Over a page, with About or Resume open and no project opened, none of a project's pictures show.
(A project's stack stands on its card on the page while that project folds back; the first
project's stack once showed beside the Resume overlay too, wherever its card happened to be.
Found by Justin on the resume, Dec 3 2026.)`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 3 } },
  play: async ({ canvas }) => {
    const ground = canvas.getByRole('button', { name: 'Back' });
    await expect(ground).toHaveAttribute('data-cursor', 'close');
    // No picture is in view, so there is nothing to step through.
    await expect(canvas.queryByRole('button', { name: 'Previous picture' })).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next picture' })).toBeNull();
    await userEvent.click(ground);
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'TowerIQ details' })).toBeNull());
  },
})`,...H.input.parameters?.docs?.source},description:{story:`In a project's mosaic the empty ground is one large "Back" button. The cursor follower reads its
hint and shows a cross there: a click closes the project.`,...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    const picture = (n: number) => canvas.getByRole('button', { name: new RegExp(\`picture \${n} of 12\`) });
    const ground = canvas.getByRole('button', { name: 'Back' });
    const previous = () => canvas.getByRole('button', { name: 'Previous picture' });
    const next = () => canvas.getByRole('button', { name: 'Next picture' });
    await expect(picture(5)).toHaveAttribute('aria-current', 'true');
    await expect(ground).toHaveAttribute('data-cursor', 'back');
    await expect(previous()).toHaveAttribute('data-cursor', 'left');
    await expect(previous()).toHaveAttribute('aria-disabled', 'false');
    await expect(next()).toHaveAttribute('data-cursor', 'right');
    await expect(next()).toHaveAttribute('aria-disabled', 'false');
    // Over a picture the sign is drawn solid.
    await expect(previous()).toHaveAttribute('data-cursor-solid');
    await expect(next()).toHaveAttribute('data-cursor-solid');

    // Each half is half the screen wide and as tall as the row, and lies over the pictures.
    const whole = ground.getBoundingClientRect();
    const left = previous().getBoundingClientRect();
    const right = next().getBoundingClientRect();
    const inView = picture(5).getBoundingClientRect();
    await expect(Math.abs(left.width - whole.width / 2)).toBeLessThan(1);
    await expect(Math.abs(right.width - whole.width / 2)).toBeLessThan(1);
    await expect(Math.abs(left.left - whole.left)).toBeLessThan(1);
    await expect(Math.abs(right.left - (whole.left + whole.width / 2))).toBeLessThan(1);
    await expect(right.top).toBe(left.top);
    await expect(right.height).toBe(left.height);
    await expect(left.top).toBeLessThanOrEqual(inView.top + 1);
    await expect(left.bottom).toBeGreaterThanOrEqual(inView.bottom - 1);
    // A click on the picture in view lands on a half, not on the picture.
    const middle = { x: whole.left + whole.width / 2, y: inView.top + inView.height / 2 };
    await expect(document.elementFromPoint(middle.x - 10, middle.y)).toBe(previous());
    await expect(document.elementFromPoint(middle.x + 10, middle.y)).toBe(next());
    // The pictures themselves give no hint of their own.
    for (const n of [4, 5, 6]) await expect(picture(n)).toHaveAttribute('data-cursor', 'dot');

    // The right half steps one picture on.
    await userEvent.click(next());
    await waitFor(() => expect(picture(6)).toHaveAttribute('aria-current', 'true'));
    await expect(picture(5)).not.toHaveAttribute('aria-current');

    // Back to the first picture, one step per click.
    for (let n = 5; n >= 1; n--) {
      await userEvent.click(previous());
      await waitFor(() => expect(picture(n)).toHaveAttribute('aria-current', 'true'));
    }
    await expect(previous()).toHaveAttribute('aria-disabled', 'true');
    await expect(previous()).toHaveAttribute('data-cursor', 'dot');
    await expect(next()).toHaveAttribute('data-cursor', 'right');

    // At the end of the row that half does nothing: same picture, and the row stays open.
    await userEvent.click(previous());
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(picture(1)).toHaveAttribute('aria-current', 'true');
    await expect(ground).toHaveAttribute('data-cursor', 'back');
    await expect(next()).toBeInTheDocument();
  },
})`,...U.input.parameters?.docs?.source},description:{story:`With one picture in view the hints change. The band the row of pictures takes is two halves, lying
over the pictures: the left half steps to the picture before (an arrow left), the right half to the
one after (an arrow right). Above and below the band the ground steps back to the mosaic (a
returning arrow). At the first picture the left half does nothing, so quick clicks never fall out
of the row.`,...U.input.parameters?.docs?.description}}}})))()}G();export{A as ClosesBackUnderTheCover,E as CoverGrowsOnHover,T as CoverNameOnHover,L as EscapeStepsBack,U as FilmstripCursorHints,M as FilmstripFollowsTheWheel,B as FoldsBackOntoACardBelowTheWindow,H as MosaicCursorHint,V as NoPicturesUnderTheResume,z as OpensOverAPage,D as PointerPassingThrough,k as ProjectOpens,R as ResumeClosesOnEscape,P as ScrollLeadsToTheNextProject,I as ScrollPastTheLastPictureOpensTheDetails,O as SecondRowScrollsDown,j as VideoInTheMiddle,F as WithoutTheDetailsSheet,W as __namedExportsOrder};