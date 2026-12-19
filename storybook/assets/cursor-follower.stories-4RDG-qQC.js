import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-0CB2prsV.js";import{n as s,t as c}from"./createLucideIcon-BeTQyIMp.js";import{n as l,t as u}from"./arrow-left-D8vfVj3Q.js";import{n as d,t as f}from"./arrow-right-BVIYW0rP.js";import{n as p,t as m}from"./arrow-up-right-Db7y3t0E.js";import{n as h,t as g}from"./x-V1CbECJ9.js";import{n as _,t as v}from"./dist-B1ljAZPu.js";import{r as y,t as b}from"./index.es-uguh2Vb3.js";import{n as x,s as ee}from"./page-wipe-CTFVlZWv.js";var S,C;function w(){return(w=e((()=>{s(),S={name:`undo-2`,size:24,node:[[`path`,{d:`M9 14 4 9l5-5`,key:`102s5s`}],[`path`,{d:`M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11`,key:`f3b9sd`}]]},S.node,C=c(S)})))()}function te(e){let t={mode:`dot`,size:O,solid:!1};if(!(e instanceof Element))return t;let n=e.closest(`[data-cursor]`),r=e.closest(`a[href]`),i=n?n.getAttribute(`data-cursor`):e.closest(`iframe`)?`none`:r?`arrow`:`dot`;if(i===`none`)return{mode:i,size:0,solid:!1};if(ne.includes(i))return{mode:i,size:j,solid:n!=null&&(n.hasAttribute(`data-cursor-solid`)||n.querySelector(`img, video`)!=null)};if(i!==`arrow`)return t;let a=(n??r??e).getBoundingClientRect().height>120;return{mode:i,size:a?A:j,solid:a}}function T({speed:e=13,stretch:t=.5,homeSelector:n=`[data-cursor-home]`,avatar:r,className:i}){let a=(0,E.useRef)(null),o=(0,E.useRef)(null),s=(0,E.useRef)(null),c=(0,E.useRef)(null),l=(0,E.useRef)(null);return(0,E.useEffect)(()=>{let r=a.current,i=o.current;if(!r||!i)return;let u=window.matchMedia(`(hover: hover) and (pointer: fine)`),d=window.matchMedia(`(prefers-reduced-motion: reduce)`);if(!u.matches||d.matches)return;let f=0,p=0,m=0,h=0,g=!1,_=!0,v={mode:`dot`,size:O,solid:!1},y=null,b=!1,x=!1,S=0,C=!1,w=0,T=-1e9,E=0,D=``,A=0,j=!1,M=0,N=0,P=0,F=0,I=performance.now()+2e3,L=()=>{if(!y||!y.isConnected){y=document.querySelector(n);let e=y?.getAttribute(`data-cursor-home`);x=e===`avatar`&&s.current!=null,b=e===`keep`||e===`avatar`&&!x,y&&!b&&(y.dataset.cursorTaken=``)}if(!y)return null;let e=y.getBoundingClientRect();if(e.width===0||e.bottom<=0||e.top>=window.innerHeight)return null;let t=e.left+e.width/2,i=Math.min(window.innerHeight-1,Math.max(0,e.top+e.height/2)),a=document.elementsFromPoint(Math.min(window.innerWidth-1,Math.max(0,t)),i).find(e=>!r.contains(e)&&!s.current?.contains(e));return a&&!y.closest(`section, header, main, body`)?.contains(a)?null:e},R=n=>{let a=Math.min(64,n-F||16);F=n;let o=L();if(o&&x&&!C){let e=`${Math.round(o.left+window.scrollX)},${Math.round(o.top+window.scrollY)},${Math.round(o.width)}`;(e!==D||y?.hasAttribute(`data-cursor-wait`)||ee.active&&!ee.arrived)&&(D=e,A=n);let t=o.top+o.height/2,r=t>0&&t<window.innerHeight;if(r&&n-A>=oe){C=!0,w=n,j=!0,f=o.left+o.width/2,p=t;let e=y&&parseFloat(getComputedStyle(y).marginLeft)||0;T=n,E=o.width/2+e,ee.active||l.current?.animate([{transform:`translate3d(${(-o.width-e).toFixed(1)}px, 0, 0)`},{transform:`none`}],{duration:k,easing:`cubic-bezier(0.16, 1, 0.3, 1)`}),y&&(y.dataset.cursorLanded=``),I=Math.max(I,n+k+80)}else r&&(I=Math.max(I,n+oe+60)),o=null}if(g&&_){let e=document.elementsFromPoint(m,h).find(e=>!r.contains(e)&&!s.current?.contains(e));e&&(v=te(e))}let u=m,d=h,z=v.size,B=v.mode;o?(u=o.left+o.width/2,d=o.top+o.height/2,S=o.width,z=x?o.width*re:o.width,B=`home`):(C=!1,y&&delete y.dataset.cursorLanded);let V=o!=null||g&&_;!j&&V&&(j=!0,f=u,p=d,C=o!=null);let H={x:f,y:p};if(C)f=u,p=d;else{let t=1-Math.exp(-a/1e3*e);f+=(u-f)*t,p+=(d-p)*t,o&&Math.hypot(u-f,d-p)<1.5&&(C=!0,w=n)}let U=C?0:Math.hypot(f-H.x,p-H.y)/a;U>.02&&(M=Math.atan2(p-H.y,f-H.x));let W=B===`arrow`||ne.includes(B),G=W?0:Math.min(.55,U*.22)*t*2;N+=(G-N)*Math.min(1,a/90);let K=W||N<.004?0:M,q=x&&B===`home`,J=q&&n-w<ae;J||(r.style.transform=`translate3d(${f.toFixed(2)}px, ${p.toFixed(2)}px, 0) rotate(${K.toFixed(3)}rad) scale(${(1+N).toFixed(3)}, ${(1-N*.45).toFixed(3)})`,r.dataset.mode=B,i.style.width=i.style.height=`${z.toFixed(1)}px`),r.toggleAttribute(`data-on`,V&&!J&&!(b&&C)),r.toggleAttribute(`data-solid`,B!==`home`&&v.solid);let Y=s.current,X=c.current;if(Y&&X){let e=q&&n-T<k;Y.style.transform=q?`translate3d(${f.toFixed(2)}px, ${p.toFixed(2)}px, 0)`:r.style.transform,Y.style.clipPath=e?`inset(-4000px -4000px -4000px ${(-E).toFixed(1)}px)`:``,Y.toggleAttribute(`data-slide`,e),Y.toggleAttribute(`data-on`,q&&V),Y.toggleAttribute(`data-home`,q&&C),q||l.current?.getAnimations().forEach(e=>e.cancel()),S&&(X.style.width=X.style.height=`${S.toFixed(1)}px`,X.style.scale=q?`1`:(Math.max(z,O)/(S*re)).toFixed(3)),J||(i.style.marginTop=q?`${(-S*ie).toFixed(1)}px`:`0px`),i.toggleAttribute(`data-away`,q&&!J)}P=n>I&&N<.004&&(C||Math.abs(u-f)+Math.abs(d-p)<.2)?0:requestAnimationFrame(R)},z=(e=0)=>{I=Math.max(I,performance.now()+e),P||=(F=performance.now(),requestAnimationFrame(R))},B=e=>{e.pointerType!==`touch`&&(m=e.clientX,h=e.clientY,g=!0,_=!0,v=te(e.target),z())},V=()=>r.dataset.down=``,H=()=>delete r.dataset.down,U=()=>{_=!1,z()},W=()=>z(120),G=()=>z(2e3);return z(),window.addEventListener(`pointermove`,B,{passive:!0}),window.addEventListener(`pointerdown`,V,{passive:!0}),window.addEventListener(`pointerup`,H,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,U),window.addEventListener(`blur`,U),document.addEventListener(`scroll`,W,{capture:!0,passive:!0}),window.addEventListener(`resize`,W),window.addEventListener(`hashchange`,G),()=>{cancelAnimationFrame(P),y&&(delete y.dataset.cursorTaken,delete y.dataset.cursorLanded),window.removeEventListener(`pointermove`,B),window.removeEventListener(`pointerdown`,V),window.removeEventListener(`pointerup`,H),document.documentElement.removeEventListener(`pointerleave`,U),window.removeEventListener(`blur`,U),document.removeEventListener(`scroll`,W,{capture:!0}),window.removeEventListener(`resize`,W),window.removeEventListener(`hashchange`,G)}},[e,t,n]),(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`div`,{ref:a,"aria-hidden":`true`,"data-cursor-follower":``,"data-mode":`dot`,className:v(`group pointer-events-none fixed top-0 left-0 z-[100] opacity-0 mix-blend-difference transition-opacity duration-300 will-change-transform`,`data-[on]:opacity-100 data-[solid]:mix-blend-normal`,i),children:(0,D.jsxs)(`div`,{ref:o,className:v(`absolute flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white`,`transition-[width,height,background-color,scale,margin-top] duration-[420ms] ease-[cubic-bezier(0.3,0.9,0.3,1)]`,`group-data-[solid]:bg-[#17140f] group-data-[solid]:shadow-[0_0_0_1.5px_rgb(255_255_255/0.5)] data-[away]:invisible`,`group-data-[down]:scale-90`),children:[(0,D.jsx)(m,{className:`absolute size-[44%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=arrow]:scale-100 group-data-[mode=arrow]:opacity-100 group-data-[solid]:text-white`,strokeWidth:1.75}),(0,D.jsx)(g,{className:`absolute size-[40%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=close]:scale-100 group-data-[mode=close]:opacity-100 group-data-[solid]:text-white`,strokeWidth:1.75}),(0,D.jsx)(u,{className:`absolute size-[42%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=left]:scale-100 group-data-[mode=left]:opacity-100 group-data-[solid]:text-white`,strokeWidth:1.75}),(0,D.jsx)(f,{className:`absolute size-[42%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=right]:scale-100 group-data-[mode=right]:opacity-100 group-data-[solid]:text-white`,strokeWidth:1.75}),(0,D.jsx)(C,{className:`absolute size-[40%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=back]:scale-100 group-data-[mode=back]:opacity-100 group-data-[solid]:text-white`,strokeWidth:1.75})]})}),r?(0,D.jsx)(`div`,{ref:s,"aria-hidden":`true`,"data-cursor-avatar":``,className:`group/face pointer-events-none fixed top-0 left-0 z-[101] opacity-0 transition-opacity duration-300 will-change-transform data-[home]:pointer-events-auto data-[on]:opacity-100 data-[slide]:transition-none`,children:(0,D.jsx)(`div`,{ref:l,className:`absolute top-0 left-0`,children:(0,D.jsx)(`div`,{ref:c,className:`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-[scale] duration-[420ms] ease-[cubic-bezier(0.3,0.9,0.3,1)] group-data-[slide]/face:transition-none`,children:r})})}):null]})}var E,D,ne,O,re,ie,ae,k,oe,A,j;function M(){return(M=e((()=>{E=i(),l(),d(),p(),w(),h(),_(),x(),D=t(),ne=[`close`,`left`,`right`,`back`],O=12,re=.8,ie=.17,ae=300,k=650,oe=140,A=112,j=64,T.__docgenInfo={description:`A dot that follows the pointer. It trails a little behind and stretches along its path the faster
it goes, and over a link it becomes a circle with an arrow. With a home (see \`homeSelector\`) it
starts life as part of the page: while its home is on screen it sits there, and when the page
scrolls past, it flies to the pointer and follows it, returning when the home comes back (with an
avatar, the dot goes out and the avatar slides out at its home instead).
The real cursor stays, so nothing depends on this. Only for a mouse or trackpad, and not with
reduced motion; then the home keeps its own dot. Mount it once, at the top of the app.
Interaction reference: the cursor on cuberto.com (seen Dec 3 2026). Their code is not used.`,methods:[],displayName:`CursorFollower`,props:{speed:{required:!1,tsType:{name:`number`},description:`How quickly the dot catches up with where it is going. Higher is tighter.`,defaultValue:{value:`13`,computed:!1}},stretch:{required:!1,tsType:{name:`number`},description:`How much it stretches along its path at speed, 0 to 1.`,defaultValue:{value:`0.5`,computed:!1}},homeSelector:{required:!1,tsType:{name:`string`},description:`An element the dot belongs to when that element is on screen: it sits exactly on it, at its
size, and leaves for the pointer when the element scrolls away. On the landing page this is the
full stop of the headline. A home marked \`data-cursor-home="keep"\` draws itself: the dot is unseen
while on it, and comes out of it and goes back into it.`,defaultValue:{value:`'[data-cursor-home]'`,computed:!1}},avatar:{required:!1,tsType:{name:`ReactNode`},description:`A character for the dot to be while it is at a home marked \`data-cursor-home="avatar"\` (the
landing page's headline has Justin's bot avatar there). The follower then draws it: at home it
is the avatar; leaving, the avatar shrinks into the dot as it flies to the pointer; when its
home comes back into view the dot goes out where it is and the avatar slides out at its place,
from behind whatever stands to its left (the last letter of the headline). Give the same
element the home shows, filling its box.`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function N({home:e=!1,signs:t=!1,children:n}){return(0,P.jsxs)(`div`,{className:`min-h-[220svh] bg-background p-16 font-sans text-foreground`,children:[e?(0,P.jsxs)(`p`,{className:`m-0 font-display text-[160px] leading-none uppercase`,children:[`Home`,(0,P.jsx)(`span`,{"data-cursor-home":e===`dot`?``:e,"data-testid":`home`,className:e===`keep`?`ml-[0.03em] inline-block size-[0.3em] rounded-[30%] bg-[var(--color-brand)]`:e===`avatar`?`ml-[0.03em] inline-flex size-[0.6em] items-center justify-center data-[cursor-taken]:invisible`:`ml-[0.03em] inline-block size-[0.19em] rounded-full bg-foreground data-[cursor-taken]:invisible`,children:e===`avatar`?H:null})]}):null,t?(0,P.jsxs)(`div`,{className:`mb-10 flex flex-wrap gap-4`,children:[U.map(e=>(0,P.jsx)(`div`,{"data-cursor":e.sign,"data-testid":`sign-${e.sign}`,className:`flex h-40 w-56 items-end rounded-3xl bg-muted p-6`,children:e.label},e.sign)),(0,P.jsxs)(`div`,{"data-cursor":`right`,"data-testid":`sign-over-picture`,className:`relative h-40 w-56 overflow-hidden rounded-3xl`,children:[(0,P.jsx)(`img`,{src:W,alt:``,className:`size-full object-cover`}),(0,P.jsx)(`span`,{className:`absolute bottom-6 left-6 text-white`,children:`Next, over a picture`})]})]}):null,(0,P.jsx)(`p`,{className:`mt-10 max-w-[40ch] text-lg text-muted-foreground`,children:`Plain page: the small dot. Move fast and it stretches along its path.`}),(0,P.jsx)(`p`,{className:`mt-10 text-[40px] leading-none font-medium`,children:(0,P.jsx)(`a`,{href:`#link`,children:`A text link`})}),(0,P.jsx)(`button`,{type:`button`,className:`mt-8 rounded-full border border-foreground/25 px-6 py-3`,children:`A button`}),(0,P.jsx)(`a`,{href:`#card`,"data-testid":`card`,className:`mt-10 block h-64 w-80 rounded-[48px] bg-[color-mix(in_oklab,var(--color-brand)_30%,var(--background))] p-8`,children:`A project card`}),(0,P.jsx)(`div`,{"data-cursor":`none`,"data-testid":`quiet`,className:`mt-10 h-32 w-80 rounded-3xl bg-muted p-8`,children:`Hidden here`}),(0,P.jsx)(`div`,{className:`dark mt-10 h-48 w-80 rounded-3xl bg-background p-8 text-foreground`,children:`On a dark ground the dot turns white.`}),n]})}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,se;function ce(){return(ce=e((()=>{n(),a(),y(),M(),P=t(),r(),{expect:F,fireEvent:I,waitFor:L}=__STORYBOOK_MODULE_TEST__,R=e=>e.ownerDocument.querySelector(`[data-cursor-follower]`),z=e=>{let t=e.getBoundingClientRect();return{clientX:t.left+t.width/2,clientY:t.top+t.height/2}},B=e=>I.pointerMove(e,{...z(e),pointerType:`mouse`}),V=e=>{let t=new DOMMatrixReadOnly(getComputedStyle(e).transform);return{x:t.m41,y:t.m42}},H=(0,P.jsx)(b,{type:`circle`,state:`working`,size:`100%`,color:`#000000`,brightness:.5,saturation:.5,shading:`crisp`,shadow:0,highlight:0,light:0,rim:0,depth:.2,jumpEvery:0}),U=[{sign:`close`,label:`Close`,icon:`x`},{sign:`left`,label:`Previous`,icon:`arrow-left`},{sign:`right`,label:`Next`,icon:`arrow-right`},{sign:`back`,label:`Back`,icon:`undo-2`}],W=`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%238d9a92'/%3E%3C/svg%3E`,G=o.meta({title:`Shared Parts/Cursor Follower`,component:T,parameters:{layout:`fullscreen`},decorators:[(e,{parameters:t})=>(0,P.jsx)(N,{home:t.home,signs:t.signs,children:(0,P.jsx)(e,{})})]}),K=G.story({play:async({canvas:e,canvasElement:t})=>{let n=R(t);await B(e.getByText(/Plain page/)),await L(()=>F(n).toHaveAttribute(`data-on`)),await F(n).toHaveAttribute(`data-mode`,`dot`),await B(e.getByRole(`button`,{name:`A button`})),await L(()=>F(n).toHaveAttribute(`data-mode`,`dot`)),await B(e.getByRole(`link`,{name:`A text link`})),await L(()=>F(n).toHaveAttribute(`data-mode`,`arrow`)),await F(n).not.toHaveAttribute(`data-solid`),await B(e.getByTestId(`card`)),await L(()=>F(n).toHaveAttribute(`data-solid`)),await L(()=>F(n.firstElementChild).toHaveStyle({width:`112px`})),await B(e.getByTestId(`quiet`)),await L(()=>F(n).toHaveAttribute(`data-mode`,`none`))}}),q=G.story({play:async({canvas:e,canvasElement:t})=>{let n=R(t),r=e.getByTestId(`card`);await B(e.getByText(/Plain page/)),await B(r);let i=z(r);await L(()=>{F(Math.abs(V(n).x-i.clientX)).toBeLessThan(2),F(Math.abs(V(n).y-i.clientY)).toBeLessThan(2)})}}),J=G.story({play:async({canvas:e,canvasElement:t})=>{let n=R(t),r=e.getByText(/Plain page/);await I.pointerMove(r,{clientX:100,clientY:100,pointerType:`touch`}),await new Promise(e=>setTimeout(e,200)),await F(n).not.toHaveAttribute(`data-on`)}}),Y=G.story({parameters:{signs:!0},play:async({canvas:e,canvasElement:t})=>{let n=R(t),r=n.firstElementChild;for(let t of U)await B(e.getByTestId(`sign-${t.sign}`)),await L(()=>F(n).toHaveAttribute(`data-mode`,t.sign)),await F(n).toHaveAttribute(`data-on`),await F(n).not.toHaveAttribute(`data-solid`),await L(()=>F(r).toHaveStyle({width:`64px`})),await L(()=>{let e=[...r.querySelectorAll(`svg`)].filter(e=>getComputedStyle(e).opacity===`1`);F(e).toHaveLength(1),F(e[0]).toHaveClass(`lucide-${t.icon}`)});await B(e.getByTestId(`sign-over-picture`)),await L(()=>F(n).toHaveAttribute(`data-solid`)),await F(n).toHaveAttribute(`data-mode`,`right`),await B(e.getByText(/Plain page/)),await L(()=>F(n).toHaveAttribute(`data-mode`,`dot`)),await F(n).not.toHaveAttribute(`data-solid`)}}),X=G.story({parameters:{home:`dot`},play:async({canvas:e,canvasElement:t})=>{let n=R(t),r=e.getByTestId(`home`);await L(()=>F(n).toHaveAttribute(`data-mode`,`home`)),await L(()=>F(Math.abs(V(n).x-z(r).clientX)).toBeLessThan(2)),await F(r).toHaveAttribute(`data-cursor-taken`),await F(getComputedStyle(r).visibility).toBe(`hidden`),await F(Math.abs(parseFloat(n.firstElementChild.style.width)-r.getBoundingClientRect().width)).toBeLessThan(1),await B(e.getByText(/Plain page/)),await new Promise(e=>setTimeout(e,300)),await F(n).toHaveAttribute(`data-mode`,`home`),window.scrollTo({top:window.innerHeight*1.1}),await I.pointerMove(document.body,{clientX:300,clientY:240,pointerType:`mouse`}),await L(()=>F(n).toHaveAttribute(`data-mode`,`dot`)),await L(()=>F(Math.abs(V(n).x-300)+Math.abs(V(n).y-240)).toBeLessThan(3),{timeout:3e3}),window.scrollTo({top:0}),await L(()=>F(n).toHaveAttribute(`data-mode`,`home`)),await L(()=>F(Math.abs(V(n).x-z(r).clientX)+Math.abs(V(n).y-z(r).clientY)).toBeLessThan(3),{timeout:3e3})}}),Z=G.story({parameters:{home:`keep`},play:async({canvas:e,canvasElement:t})=>{let n=R(t),r=e.getByTestId(`home`);await L(()=>F(n).toHaveAttribute(`data-mode`,`home`)),await F(n).not.toHaveAttribute(`data-on`),await F(r).not.toHaveAttribute(`data-cursor-taken`),await F(getComputedStyle(r).visibility).toBe(`visible`),window.scrollTo({top:window.innerHeight*1.1}),await I.pointerMove(document.body,{clientX:300,clientY:240,pointerType:`mouse`}),await L(()=>F(n).toHaveAttribute(`data-on`)),await F(n).toHaveAttribute(`data-mode`,`dot`)}}),Q=G.story({args:{avatar:H},argTypes:{avatar:{control:!1}},parameters:{home:`avatar`},play:async({canvas:e,canvasElement:t})=>{let n=R(t),r=n.firstElementChild,i=t.ownerDocument.querySelector(`[data-cursor-avatar]`),a=i.firstElementChild,o=a.firstElementChild,s=e.getByTestId(`home`),c=(e,t)=>Math.abs(V(e).x-t.clientX)+Math.abs(V(e).y-t.clientY);await L(()=>{F(i).toHaveAttribute(`data-home`),F(i).not.toHaveAttribute(`data-slide`)},{timeout:4e3}),await F(i).toHaveAttribute(`data-on`),await F(getComputedStyle(s).visibility).toBe(`hidden`),await F(o.style.scale).toBe(`1`),await F(c(i,z(s))).toBeLessThan(2),await F(Math.abs(o.getBoundingClientRect().width-s.getBoundingClientRect().width)).toBeLessThan(1),await L(()=>F(r).toHaveAttribute(`data-away`)),await F(n).toHaveAttribute(`data-mode`,`home`),await F(getComputedStyle(r).visibility).toBe(`hidden`);let l={clientX:300,clientY:240};window.scrollTo({top:window.innerHeight*1.1}),await I.pointerMove(document.body,{...l,pointerType:`mouse`}),await L(()=>{F(i).not.toHaveAttribute(`data-on`),F(n).toHaveAttribute(`data-on`),F(n).toHaveAttribute(`data-mode`,`dot`)}),await F(i).not.toHaveAttribute(`data-home`),await F(Number(o.style.scale)).toBeLessThan(.3),await F(r).not.toHaveAttribute(`data-away`),await L(()=>F(c(n,l)).toBeLessThan(3),{timeout:3e3}),window.scrollTo({top:0}),await L(()=>{F(n).not.toHaveAttribute(`data-on`),F(c(n,l)).toBeLessThan(3),F(i).toHaveAttribute(`data-on`),F(i).toHaveAttribute(`data-slide`),F(a.getAnimations()).toHaveLength(1);let e=s.getBoundingClientRect().width/2+parseFloat(getComputedStyle(s).marginLeft);F(i.style.clipPath).toMatch(/^inset\(/),F(Math.abs(parseFloat(i.style.clipPath.split(` `).pop())+e)).toBeLessThan(.5)}),await L(()=>F(i).not.toHaveAttribute(`data-slide`),{timeout:3e3}),await F(i).toHaveAttribute(`data-on`),await F(i).toHaveAttribute(`data-home`),await F(i.style.clipPath).toBe(``),await F(c(i,z(s))).toBeLessThan(2),await L(()=>F(r).toHaveAttribute(`data-away`)),await F(n).toHaveAttribute(`data-mode`,`home`)}}),$=G.story({args:{speed:28,stretch:0}}),se=[`Default`,`FollowsThePointer`,`IgnoresTouch`,`Signs`,`HomeAndAway`,`HomeThatDrawsItself`,`AvatarBecomesTheDot`,`TightNoStretch`],K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    await moveOver(canvas.getByText(/Plain page/));
    // The follower draws on the next frame, so every state is waited for.
    await waitFor(() => expect(dot).toHaveAttribute('data-on'));
    await expect(dot).toHaveAttribute('data-mode', 'dot');
    await moveOver(canvas.getByRole('button', { name: 'A button' }));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    // A link takes you somewhere: the arrow. Small and inverting over text, large and solid over a card.
    await moveOver(canvas.getByRole('link', { name: 'A text link' }));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'arrow'));
    await expect(dot).not.toHaveAttribute('data-solid');
    await moveOver(canvas.getByTestId('card'));
    await waitFor(() => expect(dot).toHaveAttribute('data-solid'));
    await waitFor(() => expect(dot.firstElementChild).toHaveStyle({ width: '112px' }));
    await moveOver(canvas.getByTestId('quiet'));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'none'));
  },
})`,...K.input.parameters?.docs?.source},description:{story:`Each kind of element sets the follower's state as the pointer crosses it.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const card = canvas.getByTestId('card');
    await moveOver(canvas.getByText(/Plain page/));
    await moveOver(card);
    const want = centre(card);
    await waitFor(() => {
      expect(Math.abs(at(dot).x - want.clientX)).toBeLessThan(2);
      expect(Math.abs(at(dot).y - want.clientY)).toBeLessThan(2);
    });
  },
})`,...q.input.parameters?.docs?.source},description:{story:`It follows the pointer, arriving a moment after it.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const text = canvas.getByText(/Plain page/);
    await fireEvent.pointerMove(text, { clientX: 100, clientY: 100, pointerType: 'touch' });
    await new Promise((resolve) => setTimeout(resolve, 200));
    await expect(dot).not.toHaveAttribute('data-on');
  },
})`,...J.input.parameters?.docs?.source},description:{story:`A touch does not bring it out: there is no hover on a touch screen.`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { signs: true },
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const body = dot.firstElementChild as HTMLElement;
    for (const zone of ZONES) {
      await moveOver(canvas.getByTestId(\`sign-\${zone.sign}\`));
      await waitFor(() => expect(dot).toHaveAttribute('data-mode', zone.sign));
      await expect(dot).toHaveAttribute('data-on');
      await expect(dot).not.toHaveAttribute('data-solid');
      // The circle is 64px across and shows this sign's icon, and no other.
      await waitFor(() => expect(body).toHaveStyle({ width: '64px' }));
      await waitFor(() => {
        const shown = [...body.querySelectorAll('svg')].filter((icon) => getComputedStyle(icon).opacity === '1');
        expect(shown).toHaveLength(1);
        expect(shown[0]).toHaveClass(\`lucide-\${zone.icon}\`);
      });
    }
    // Over a picture the same sign is a solid circle.
    await moveOver(canvas.getByTestId('sign-over-picture'));
    await waitFor(() => expect(dot).toHaveAttribute('data-solid'));
    await expect(dot).toHaveAttribute('data-mode', 'right');
    // Back on plain page it is the small dot again.
    await moveOver(canvas.getByText(/Plain page/));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    await expect(dot).not.toHaveAttribute('data-solid');
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`Where a click closes something or steps through a set, the element asks for a sign with
\`data-cursor\`: a cross, an arrow left or right, or a returning arrow, in a 64px circle. On plain
ground the circle inverts what is under it; over a picture it is solid.`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { home: 'dot' },
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const home = canvas.getByTestId('home');
    // At home: on the full stop, at its size, and the page's own dot hidden.
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'home'));
    await waitFor(() => expect(Math.abs(at(dot).x - centre(home).clientX)).toBeLessThan(2));
    await expect(home).toHaveAttribute('data-cursor-taken');
    await expect(getComputedStyle(home).visibility).toBe('hidden');
    await expect(Math.abs(parseFloat((dot.firstElementChild as HTMLElement).style.width) - home.getBoundingClientRect().width)).toBeLessThan(1);
    // A pointer elsewhere does not pull it off while its home is on screen.
    await moveOver(canvas.getByText(/Plain page/));
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(dot).toHaveAttribute('data-mode', 'home');
    // Scrolled past: it leaves for the pointer and becomes the small dot.
    window.scrollTo({ top: window.innerHeight * 1.1 });
    await fireEvent.pointerMove(document.body, { clientX: 300, clientY: 240, pointerType: 'mouse' });
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    await waitFor(() => expect(Math.abs(at(dot).x - 300) + Math.abs(at(dot).y - 240)).toBeLessThan(3), { timeout: 3000 });
    // Back at the top: it returns to its home.
    window.scrollTo({ top: 0 });
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'home'));
    await waitFor(() => expect(Math.abs(at(dot).x - centre(home).clientX) + Math.abs(at(dot).y - centre(home).clientY)).toBeLessThan(3), { timeout: 3000 });
  },
})`,...X.input.parameters?.docs?.source},description:{story:`With a home (here the full stop of a headline, as on the landing page) the dot starts as part of
the page: it sits on its home at the home's size, and the home's own dot steps aside. When the
page scrolls past, it flies to the pointer and follows it; scrolled back, it returns.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { home: 'keep' },
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const home = canvas.getByTestId('home');
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'home'));
    await expect(dot).not.toHaveAttribute('data-on');
    await expect(home).not.toHaveAttribute('data-cursor-taken');
    await expect(getComputedStyle(home).visibility).toBe('visible');
    window.scrollTo({ top: window.innerHeight * 1.1 });
    await fireEvent.pointerMove(document.body, { clientX: 300, clientY: 240, pointerType: 'mouse' });
    await waitFor(() => expect(dot).toHaveAttribute('data-on'));
    await expect(dot).toHaveAttribute('data-mode', 'dot');
  },
})`,...Z.input.parameters?.docs?.source},description:{story:'A home that draws itself (marked `data-cursor-home="keep"`): it stays as it is, and the dot is\nunseen while on it. Scrolled past, the dot comes out of it for the pointer.',...Z.input.parameters?.docs?.description}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { avatar: AVATAR },
  argTypes: { avatar: { control: false } },
  parameters: { home: 'avatar' },
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const body = dot.firstElementChild as HTMLElement;
    const face = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-cursor-avatar]')!;
    const slider = face.firstElementChild as HTMLElement;
    const figure = slider.firstElementChild as HTMLElement;
    const home = canvas.getByTestId('home');
    const off = (el: HTMLElement, to: { clientX: number; clientY: number }) => Math.abs(at(el).x - to.clientX) + Math.abs(at(el).y - to.clientY);
    // At rest (it slides out on load too): the follower's avatar stands at full size where the page's
    // own, now hidden, one is.
    await waitFor(
      () => {
        expect(face).toHaveAttribute('data-home');
        expect(face).not.toHaveAttribute('data-slide');
      },
      { timeout: 4000 },
    );
    await expect(face).toHaveAttribute('data-on');
    await expect(getComputedStyle(home).visibility).toBe('hidden');
    await expect(figure.style.scale).toBe('1');
    await expect(off(face, centre(home))).toBeLessThan(2);
    await expect(Math.abs(figure.getBoundingClientRect().width - home.getBoundingClientRect().width)).toBeLessThan(1);
    // The dot waits behind it, unseen.
    await waitFor(() => expect(body).toHaveAttribute('data-away'));
    await expect(dot).toHaveAttribute('data-mode', 'home');
    await expect(getComputedStyle(body).visibility).toBe('hidden');
    // Away: the avatar is gone, shrunk to the dot's size, and the dot is at the pointer.
    const pointer = { clientX: 300, clientY: 240 };
    window.scrollTo({ top: window.innerHeight * 1.1 });
    await fireEvent.pointerMove(document.body, { ...pointer, pointerType: 'mouse' });
    await waitFor(() => {
      expect(face).not.toHaveAttribute('data-on');
      expect(dot).toHaveAttribute('data-on');
      expect(dot).toHaveAttribute('data-mode', 'dot');
    });
    await expect(face).not.toHaveAttribute('data-home');
    await expect(Number(figure.style.scale)).toBeLessThan(0.3);
    await expect(body).not.toHaveAttribute('data-away');
    await waitFor(() => expect(off(dot, pointer)).toBeLessThan(3), { timeout: 3000 });
    // Back: the dot goes out where it is, at the pointer, while the avatar slides out at its home,
    // cut off at the edge it comes from (the home's left edge, its margin included).
    window.scrollTo({ top: 0 });
    await waitFor(() => {
      expect(dot).not.toHaveAttribute('data-on');
      expect(off(dot, pointer)).toBeLessThan(3);
      expect(face).toHaveAttribute('data-on');
      expect(face).toHaveAttribute('data-slide');
      expect(slider.getAnimations()).toHaveLength(1);
      const edge = home.getBoundingClientRect().width / 2 + parseFloat(getComputedStyle(home).marginLeft);
      expect(face.style.clipPath).toMatch(/^inset\\(/);
      expect(Math.abs(parseFloat(face.style.clipPath.split(' ').pop()!) + edge)).toBeLessThan(0.5);
    });
    // The slide over, it stands at home as before, the dot unseen behind it.
    await waitFor(() => expect(face).not.toHaveAttribute('data-slide'), { timeout: 3000 });
    await expect(face).toHaveAttribute('data-on');
    await expect(face).toHaveAttribute('data-home');
    await expect(face.style.clipPath).toBe('');
    await expect(off(face, centre(home))).toBeLessThan(2);
    await waitFor(() => expect(body).toHaveAttribute('data-away'));
    await expect(dot).toHaveAttribute('data-mode', 'home');
  },
})`,...Q.input.parameters?.docs?.source},description:{story:`With an avatar (as on the landing page): the follower plays the avatar. At home it is the avatar
and the page's own copy steps aside; scrolled past, the avatar shrinks into the dot and flies to
the pointer. Scrolled back, the dot does not fly home: it goes out where it is, and the avatar
slides out at its home from behind the letter to its left.`,...Q.input.parameters?.docs?.description}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({ args: { speed: 28, stretch: 0 } })`,...$.input.parameters?.docs?.source},description:{story:`Tighter and with no stretch, for comparison.`,...$.input.parameters?.docs?.description}}}})))()}ce();export{Q as AvatarBecomesTheDot,K as Default,q as FollowsThePointer,X as HomeAndAway,Z as HomeThatDrawsItself,J as IgnoresTouch,Y as Signs,$ as TightNoStretch,se as __namedExportsOrder};