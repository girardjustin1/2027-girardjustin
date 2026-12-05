import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-DVOkPUwT.js";import{n as s,t as c}from"./showcase-UEwFce5R.js";import{i as l,t as u}from"./showcase-legacy-D78SjqY6.js";import{i as d,n as f,r as p,t as m}from"./showcase-location-DUal4iVM.js";function h(e){let[t,n]=(0,g.useState)(e.location??m);return(0,_.jsxs)(`div`,{className:`flex h-svh flex-col`,children:[(0,_.jsxs)(`p`,{className:`flex items-center gap-3 border-b border-border bg-muted px-4 py-2 font-mono text-xs text-muted-foreground`,children:[(0,_.jsxs)(`output`,{"aria-label":`Address`,children:[`#`,d(t)]}),(0,_.jsx)(`button`,{type:`button`,className:`ml-auto underline`,onClick:()=>n({project:`one-bite`,shot:2,overlay:null}),children:`Follow a link to One Bite, picture 2`})]}),(0,_.jsx)(`div`,{className:`relative flex-1`,children:(0,_.jsx)(c,{...e,fill:`container`,location:t,onLocationChange:(t,r)=>{e.onLocationChange?.(t,r),n(t)}})})]})}var g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),g=i(),a(),l(),s(),f(),_=t(),r(),{expect:v,fn:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C=o.meta({title:`Showcase (new base)/Links and Addresses`,component:c,parameters:{layout:`fullscreen`},args:u}),w=C.story({args:{location:{project:`toweriq`,shot:4,overlay:null}},play:async({canvas:e})=>{await v(e.getByRole(`region`,{name:`TowerIQ details`})).toBeVisible(),await v(e.getByRole(`button`,{name:/^TowerIQ, picture 4 of 15/})).toHaveAttribute(`aria-current`,`true`)}}),T=C.story({args:{location:{project:`not-a-project`,shot:2,overlay:null}},play:async({canvas:e})=>{await v(e.queryByRole(`button`,{name:/picture 2 of/})).not.toBeInTheDocument(),await v(e.queryByRole(`button`,{name:`Scroll for details`})).toBeNull(),await v(e.queryByRole(`dialog`)).toBeNull(),await x(()=>v(e.getByRole(`img`,{name:/Angled collage of Fusion Worldwide/})).toBeVisible())}}),E=C.story({args:{onLocationChange:y()},render:e=>(0,_.jsx)(h,{...e}),play:async({canvas:e,args:t})=>{let n=e.getByRole(`status`,{name:`Address`});await v(n).toHaveTextContent(`#/showcase`),await b.click(e.getByRole(`img`,{name:/Printed mailer box|Pawlicy Advisor comparison/})),await x(()=>v(n).toHaveTextContent(`#/showcase/pawlicy-advisor`)),await v(t.onLocationChange).toHaveBeenLastCalledWith({project:`pawlicy-advisor`,shot:null,overlay:null,details:!1},`push`),await b.click(e.getByRole(`button`,{name:/^Pawlicy Advisor, picture 3 of 13/})),await x(()=>v(n).toHaveTextContent(`#/showcase/pawlicy-advisor/3`)),await v(t.onLocationChange).toHaveBeenLastCalledWith({project:`pawlicy-advisor`,shot:3,overlay:null,details:!1},`push`),await b.keyboard(`{ArrowRight}`),await x(()=>v(n).toHaveTextContent(`#/showcase/pawlicy-advisor/4`)),await v(t.onLocationChange).toHaveBeenLastCalledWith({project:`pawlicy-advisor`,shot:4,overlay:null,details:!1},`replace`),await b.click(e.getByRole(`button`,{name:`Follow a link to One Bite, picture 2`})),await x(()=>v(e.getByRole(`button`,{name:/^One Bite, picture 2 of 8/})).toHaveAttribute(`aria-current`,`true`)),await v(n).toHaveTextContent(`#/showcase/one-bite/2`),await b.click(e.getByRole(`button`,{name:`Resume`})),await x(()=>v(n).toHaveTextContent(`#/showcase/resume`))}}),D=C.story({args:{location:p(`/showcase/toweriq/details`)},play:async({canvas:e,args:t})=>{await v(t.location).toEqual({project:`toweriq`,shot:null,overlay:null,details:!0});let n=e.getByRole(`dialog`,{name:`TowerIQ: Project details`});await v(n).toBeVisible(),await v(S(n).getByRole(`heading`,{level:2,name:`TowerIQ`})).toBeVisible();let r=e.getByRole(`button`,{name:`Scroll for details`});await v(r).toHaveAttribute(`aria-expanded`,`true`),await v(r).not.toBeVisible(),await v(e.queryByRole(`button`,{name:/^TowerIQ, picture/})).toBeNull(),await b.keyboard(`{Escape}`),await x(()=>v(e.queryByRole(`dialog`)).toBeNull()),await x(()=>v(r).toBeVisible()),await v(r).toHaveAttribute(`aria-expanded`,`false`),await v(e.getAllByRole(`button`,{name:/^TowerIQ, picture/})).toHaveLength(15)}}),O=C.story({args:{location:{project:`toweriq`,shot:null,overlay:null},onLocationChange:y()},render:e=>(0,_.jsx)(h,{...e}),play:async({canvas:e,canvasElement:t,args:n})=>{let r=e.getByRole(`status`,{name:`Address`}),i=e.getByRole(`button`,{name:`Scroll for details`});await b.click(i);let a=await e.findByRole(`dialog`,{name:`TowerIQ: Project details`});await x(()=>v(a).toBeVisible()),await v(r).toHaveTextContent(`#/showcase/toweriq/details`),await v(n.onLocationChange).toHaveBeenLastCalledWith({project:`toweriq`,shot:null,overlay:null,details:!0},`push`),await b.click(S(a).getByRole(`heading`,{level:2,name:`TowerIQ`})),await v(e.getByRole(`dialog`)).toBe(a),await v(n.onLocationChange).toHaveBeenCalledTimes(1),await b.click(t.querySelector(`[data-sheet-ground]`)),await x(()=>v(e.queryByRole(`dialog`)).toBeNull()),await v(r).toHaveTextContent(/#\/showcase\/toweriq$/),await v(n.onLocationChange).toHaveBeenLastCalledWith({project:`toweriq`,shot:null,overlay:null,details:!1},`push`),await x(()=>v(i).toHaveFocus())}}),k=[`DeepLinkToPicture`,`DeepLinkUnknownProject`,`AddressFollowsYou`,`DeepLinkToDetails`,`DetailsCloseOnTheGround`],w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { location: { project: 'toweriq', shot: 4, overlay: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'TowerIQ details' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: /^TowerIQ, picture 4 of 15/ })).toHaveAttribute('aria-current', 'true');
  },
})`,...w.input.parameters?.docs?.source},description:{story:`A link straight to one picture: TowerIQ, picture 4.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { location: { project: 'not-a-project', shot: 2, overlay: null } },
  play: async ({ canvas }) => {
    // No project is open: no picture in view, no "Scroll for details" button, no details sheet.
    await expect(canvas.queryByRole('button', { name: /picture 2 of/ })).not.toBeInTheDocument();
    await expect(canvas.queryByRole('button', { name: 'Scroll for details' })).toBeNull();
    await expect(canvas.queryByRole('dialog')).toBeNull();
    // The covers rise in on load, so the first one takes a moment to show.
    await waitFor(() => expect(canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ })).toBeVisible());
  },
})`,...T.input.parameters?.docs?.source},description:{story:`A link to a project that does not exist lands on the covers.`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { onLocationChange: fn() },
  render: (args) => <WithAddressBar {...args} />,
  play: async ({ canvas, args }) => {
    const address = canvas.getByRole('status', { name: 'Address' });
    await expect(address).toHaveTextContent('#/showcase');

    await userEvent.click(canvas.getByRole('img', { name: /Printed mailer box|Pawlicy Advisor comparison/ }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: null, overlay: null, details: false }, 'push');

    await userEvent.click(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 3 of 13/ }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/3'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 3, overlay: null, details: false }, 'push');

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/4'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 4, overlay: null, details: false }, 'replace');

    // A link arriving from outside (browser back or forward, a pasted URL) moves the Showcase.
    await userEvent.click(canvas.getByRole('button', { name: 'Follow a link to One Bite, picture 2' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: /^One Bite, picture 2 of 8/ })).toHaveAttribute('aria-current', 'true'));
    await expect(address).toHaveTextContent('#/showcase/one-bite/2');

    await userEvent.click(canvas.getByRole('button', { name: 'Resume' }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/resume'));
  },
})`,...E.input.parameters?.docs?.source},description:{story:`Every place has its own address. Opening a project or a picture adds a step to the browser's
history; moving to the next picture replaces the address, so Back leaves the filmstrip in one step.`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { location: parseShowcasePath('/showcase/toweriq/details')! },
  play: async ({ canvas, args }) => {
    await expect(args.location).toEqual({ project: 'toweriq', shot: null, overlay: null, details: true });
    const sheet = canvas.getByRole('dialog', { name: 'TowerIQ: Project details' });
    await expect(sheet).toBeVisible();
    await expect(within(sheet).getByRole('heading', { level: 2, name: 'TowerIQ' })).toBeVisible();
    // The project's button and pictures are out of reach behind the sheet.
    const button = canvas.getByRole('button', { name: 'Scroll for details' });
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(button).not.toBeVisible();
    await expect(canvas.queryByRole('button', { name: /^TowerIQ, picture/ })).toBeNull();
    // One step back lands on the project's mosaic, not on the covers.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(button).toBeVisible());
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getAllByRole('button', { name: /^TowerIQ, picture/ })).toHaveLength(15);
  },
})`,...D.input.parameters?.docs?.source},description:{story:"A link straight to a project's details: `/showcase/toweriq/details` opens on the sheet, over the mosaic.",...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { location: { project: 'toweriq', shot: null, overlay: null }, onLocationChange: fn() },
  render: (args) => <WithAddressBar {...args} />,
  play: async ({ canvas, canvasElement, args }) => {
    const address = canvas.getByRole('status', { name: 'Address' });
    const button = canvas.getByRole('button', { name: 'Scroll for details' });
    await userEvent.click(button);
    const sheet = await canvas.findByRole('dialog', { name: 'TowerIQ: Project details' });
    await waitFor(() => expect(sheet).toBeVisible());
    await expect(address).toHaveTextContent('#/showcase/toweriq/details');
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'toweriq', shot: null, overlay: null, details: true }, 'push');

    // A click on the panel itself changes nothing.
    await userEvent.click(within(sheet).getByRole('heading', { level: 2, name: 'TowerIQ' }));
    await expect(canvas.getByRole('dialog')).toBe(sheet);
    await expect(args.onLocationChange).toHaveBeenCalledTimes(1);

    await userEvent.click(canvasElement.querySelector('[data-sheet-ground]')!);
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await expect(address).toHaveTextContent(/#\\/showcase\\/toweriq$/);
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'toweriq', shot: null, overlay: null, details: false }, 'push');
    await waitFor(() => expect(button).toHaveFocus());
  },
})`,...O.input.parameters?.docs?.source},description:{story:"The details sheet has its own address. Opening it adds `/details`; a click on the dark ground\nround the panel closes it and the address is the project's again. Both are steps for Back.",...O.input.parameters?.docs?.description}}}})))()}A();export{E as AddressFollowsYou,D as DeepLinkToDetails,w as DeepLinkToPicture,T as DeepLinkUnknownProject,O as DetailsCloseOnTheGround,k as __namedExportsOrder};