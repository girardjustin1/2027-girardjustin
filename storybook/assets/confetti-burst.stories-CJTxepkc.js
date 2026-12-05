import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-DVOkPUwT.js";import{n as s,t as c}from"./pill-button-i3fFAQMi.js";import{r as l,t as u}from"./confetti-burst-CnEX-Zuj.js";var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),d=i(),a(),l(),s(),f=t(),r(),{expect:p,fn:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g=o.meta({title:`Landing Page/Confetti Burst`,component:u,parameters:{layout:`fullscreen`},args:{shots:[{x:300,y:420,angle:-100},{x:620,y:420,angle:-80}],colors:[`#21bd78`,`#ffc83d`,`#8b7bff`,`#ff6b4a`,`#000000`],life:5,onDone:m()},decorators:[e=>(0,f.jsx)(`div`,{className:`min-h-[640px] bg-background font-sans text-foreground`,children:(0,f.jsx)(e,{})})]}),_=g.story({play:async({canvasElement:e})=>{let t=e.ownerDocument.querySelector(`[data-confetti-burst]`);await p(t).toBeInTheDocument(),await p(t).toHaveAttribute(`aria-hidden`,`true`),await p(getComputedStyle(t).position).toBe(`fixed`),await p(getComputedStyle(t).pointerEvents).toBe(`none`),await h(()=>p(t.querySelector(`canvas`)).not.toBeNull())}}),v=g.story({args:{life:1},render:function(e){let[t,n]=(0,d.useState)(!1);return(0,f.jsxs)(`div`,{className:`grid min-h-[640px] place-items-center`,children:[(0,f.jsx)(c,{onClick:()=>n(!0),children:`Celebrate`}),t&&(0,f.jsx)(u,{...e,onDone:()=>{e.onDone?.(),n(!1)}})]})},play:async({canvas:e,canvasElement:t,args:n,userEvent:r})=>{let i=t.ownerDocument;await p(i.querySelector(`[data-confetti-burst]`)).toBeNull(),await r.click(e.getByRole(`button`,{name:/Celebrate/})),await p(i.querySelector(`[data-confetti-burst]`)).not.toBeNull(),await h(()=>p(n.onDone).toHaveBeenCalledTimes(1),{timeout:4e3}),await h(()=>p(i.querySelector(`[data-confetti-burst]`)).toBeNull())}}),y=[`Default`,`ThrownThenGone`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvasElement }) => {
    const sheet = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-confetti-burst]')!;
    await expect(sheet).toBeInTheDocument();
    await expect(sheet).toHaveAttribute('aria-hidden', 'true');
    await expect(getComputedStyle(sheet).position).toBe('fixed');
    await expect(getComputedStyle(sheet).pointerEvents).toBe('none');
    await waitFor(() => expect(sheet.querySelector('canvas')).not.toBeNull());
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Fired as soon as it is on the page: one sheet over the window, hidden from screen readers, letting the pointer through.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { life: 1 },
  render: function Thrown(args) {
    const [up, setUp] = useState(false);
    return (
      <div className="grid min-h-[640px] place-items-center">
        <PillButton onClick={() => setUp(true)}>Celebrate</PillButton>
        {up && (
          <ConfettiBurst
            {...args}
            onDone={() => {
              args.onDone?.();
              setUp(false);
            }}
          />
        )}
      </div>
    );
  },
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    const page = canvasElement.ownerDocument;
    await expect(page.querySelector('[data-confetti-burst]')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: /Celebrate/ }));
    await expect(page.querySelector('[data-confetti-burst]')).not.toBeNull();
    await waitFor(() => expect(args.onDone).toHaveBeenCalledTimes(1), { timeout: 4000 });
    await waitFor(() => expect(page.querySelector('[data-confetti-burst]')).toBeNull());
  },
})`,...v.input.parameters?.docs?.source},description:{story:`A short life, to show the end: it says when every piece has gone, and whoever holds it takes it off the page.`,...v.input.parameters?.docs?.description}}}})))()}b();export{_ as Default,v as ThrownThenGone,y as __namedExportsOrder};