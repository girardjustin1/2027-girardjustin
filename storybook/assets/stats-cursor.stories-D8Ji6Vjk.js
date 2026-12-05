import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,W as i,n as a,r as o}from"./iframe-DVOkPUwT.js";import{n as s,t as c}from"./dist-B1ljAZPu.js";import{A as l,E as u,G as d,H as f,L as ee,R as te,S as p,T as m,U as ne,W as re,a as ie,c as h,g as ae,i as oe,j as se,k as ce,n as g,t as le,v as ue,w as de,z as fe}from"./three.module-rR__3-Zs.js";import{n as pe,t as me}from"./app-dock-Cls3TEd-.js";import{i as _,r as he}from"./home-props-Bmob-h2b.js";import{C as ge,w as v}from"./backgrounds-Z1dHt3Dw.js";var y,b,x,S,C,_e,w,T,E,ve,ye,be,xe,Se,Ce,we,Te,D;function Ee(){return(Ee=e((()=>{y=i(),s(),b=t(),x=`var(--font-sans, ui-sans-serif), ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`,S=90,C={gauge:{start:-135,sweep:270,closed:!1,width:200,height:172,cx:100,cy:98,valueY:109,labelY:158,valueSize:34},chrono:{start:0,sweep:360,closed:!0,width:200,height:200,cx:100,cy:100,valueY:106,labelY:127,valueSize:32},meter:{start:-90,sweep:180,closed:!1,width:200,height:128,cx:100,cy:102,valueY:90,labelY:124,valueSize:32}},_e=[{label:`Uptime`,value:99.98,max:100,unit:`%`},{label:`P95 latency`,value:42,max:120,unit:`ms`},{label:`Requests`,value:2.4,max:4,unit:`M`}],w=(e,t,n)=>Math.min(n,Math.max(t,e)),T=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,E=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},ve=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,ye=(e,t)=>{if(!t||(t.fillStyle=`#010203`,t.fillStyle=e,String(t.fillStyle)===`#010203`&&e.trim().toLowerCase()!==`#010203`))return-1;t.clearRect(0,0,1,1),t.fillRect(0,0,1,1);let n=t.getImageData(0,0,1,1).data;if(n[3]/255<.5)return-1;let r=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return .2126*r(n[0])+.7152*r(n[1])+.0722*r(n[2])},be=(e,t)=>{let n=e.parentElement,r=e.ownerDocument.defaultView;for(let e=0;e<4&&r;e+=1){for(;n;){let e=r.getComputedStyle(n).backgroundColor,i=ye(e,t);if(i>=0)return{dark:i<.35,color:e};n=n.parentElement}let e=null;try{e=r.frameElement}catch{e=null}if(!e)break;n=e.parentElement,r=e.ownerDocument.defaultView}let i=e.ownerDocument,a=i.documentElement,o=i.defaultView??window;if(a.classList.contains(`dark`))return{dark:!0,color:null};if(a.classList.contains(`light`))return{dark:!1,color:null};let s=o.getComputedStyle(a).colorScheme;return s===`dark`||s===`light`?{dark:s===`dark`,color:null}:{dark:o.matchMedia(`(prefers-color-scheme: dark)`).matches,color:null}},xe=(e,t,n,r)=>e?{text:r||`#EDEDEF`,muted:`#8C8C95`,track:n||`rgba(255,255,255,0.17)`,accent:t||`#A99BFF`}:{text:r||`#18181B`,muted:`#71717A`,track:n||`rgba(0,0,0,0.14)`,accent:t||`#5227FF`},Se=e=>{if(typeof e.decimals==`number`)return w(Math.round(e.decimals),0,4);let t=String(e.value),n=t.indexOf(`.`);return n<0?0:Math.min(3,t.length-n-1)},Ce=e=>new Intl.NumberFormat(`en-US`,{minimumFractionDigits:e,maximumFractionDigits:e}),we=(e,t,n)=>{let r=t*Math.PI/180;return[e.cx+n*Math.sin(r),e.cy-n*Math.cos(r)]},Te=e=>{let t=Math.abs(e);return t>=100||Number.isInteger(e)?String(Math.round(e)):t>=10?e.toFixed(0):String(Math.round(e*10)/10)},D=(0,y.forwardRef)(function({stats:e=_e,variant:t=`gauge`,ticks:n,majorEvery:r,numerals:i=!1,hand:a=!0,trail:o=.55,size:s=240,gap:l=32,theme:u=`auto`,accentColor:d,trackColor:f,textColor:ee,duration:te=1600,bounce:p=.3,stagger:m=140,motion:ne=`sweep`,live:re=!1,liveAmount:ie=.02,replayOnClick:h=!0,className:ae,style:oe},se){let ce=(0,y.useRef)(null),g=(0,y.useRef)([]),le=(0,y.useRef)([]),ue=(0,y.useRef)([]),de=(0,y.useRef)([]),fe=(0,y.useRef)(()=>{}),pe=(0,y.useRef)(0),me=(0,y.useRef)({duration:te,bounce:p,motion:ne,live:re,liveAmount:ie,trail:o,stagger:m}),_=(0,y.useSyncExternalStore)(E,ve,()=>!1),[he,ge]=(0,y.useState)(!1),[v,ye]=(0,y.useState)(0),[D,Ee]=(0,y.useState)(!1),O=u===`auto`?he:u===`dark`,k=D||_,A=C[t]??C.gauge,De=w(Math.round(T(n,t===`chrono`?60:t===`meter`?51:101)),8,240),Oe=Math.max(1,Math.round(T(r,t===`chrono`?5:10))),ke=JSON.stringify(e.map(e=>[e.label,e.value,e.min??0,e.max??100,e.prefix??``,e.unit??``,e.decimals??null])),Ae=(0,y.useMemo)(()=>JSON.parse(ke).map(([e,t,n,r,i,a,o])=>{let s={label:e,value:t,min:n,max:r,prefix:i,unit:a,decimals:o??void 0},c=T(n,0),l=T(r,100)>c?T(r,100):c+1,u=Se(s);return{label:e,value:T(t,0),min:c,max:l,prefix:i,unit:a,fraction:w((T(t,0)-c)/(l-c),0,1),format:Ce(u)}}),[ke]),je=(0,y.useMemo)(()=>Array.from({length:De},(e,t)=>A.closed?t/De:t/(De-1)),[De,A.closed]);(0,y.useEffect)(()=>{me.current={duration:te,bounce:p,motion:ne,live:re,liveAmount:ie,trail:o,stagger:m}}),(0,y.useEffect)(()=>{let e=ce.current;if(!e)return;let t=e.ownerDocument,n=t.defaultView??window;if(u!==`auto`)return;let r=t.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),i=()=>{ge(be(e,r).dark)},a=[],o=[],s=()=>{a.push(n.requestAnimationFrame(i)),o.push(n.setTimeout(i,380))};s(),o.push(n.setTimeout(i,1200));let c=new MutationObserver(s),l=e=>{c.observe(e.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]}),e.body&&c.observe(e.body,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]})};l(t);let d=null;try{d=n.frameElement}catch{d=null}return d&&l(d.ownerDocument),()=>{c.disconnect(),a.forEach(e=>n.cancelAnimationFrame(e)),o.forEach(e=>n.clearTimeout(e))}},[u]);let Me=(0,y.useCallback)(()=>{let{motion:e,trail:t}=me.current,n=A.closed?1/De:1/(De-1);Ae.forEach((r,i)=>{let a=de.current[i];if(!a)return;let o=e===`tick`?Math.round(a.x/n)*n:a.x,s=w(o,0,1),c=g.current[i]??[],l=w(T(t,.55),0,1);for(let e=0;e<c.length;e+=1){let t=c[e];if(!t)continue;let r=je[e],i=w((s-r)/n+1,0,1),a=s>0?1-l*(1-w(r/s,0,1)):1;t.style.opacity=(i*a).toFixed(3)}let u=le.current[i];if(u){let e=A.start+A.sweep*w(o,-.02,1.02);u.setAttribute(`transform`,`rotate(${e.toFixed(3)} ${A.cx} ${A.cy})`)}let d=ue.current[i];if(d){let e=r.min+(r.max-r.min)*w(a.y,0,1),t=Math.abs(a.y-a.target)<1e-6&&!me.current.live;d.textContent=r.format.format(t&&Math.abs(a.target-r.fraction)<1e-6?r.value:e)}})},[De,je,A,Ae]);(0,y.useEffect)(()=>{de.current=Ae.map((e,t)=>{let n=de.current[t];return{x:_?e.fraction:n?.x??0,v:0,y:_?e.fraction:n?.y??0,from:n?.y??0,since:-1,lastAim:n?.lastAim??0,target:_||k?e.fraction:0,base:e.fraction,armedAt:n?.armedAt??-1,phase:t*1.7+.4}}),Me(),fe.current()},[k,Ae,Me,_]),(0,y.useEffect)(()=>{let e=ce.current;if(!e)return;let t=new ResizeObserver(()=>ye(e.clientWidth));return t.observe(e),()=>t.disconnect()},[]),(0,y.useEffect)(()=>{let e=ce.current;if(!e||_)return;let t=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(Ee(!0),t.disconnect())},{threshold:.3});return t.observe(e),()=>t.disconnect()},[_]),(0,y.useEffect)(()=>{let e=ce.current;if(!e||_)return;let t=e.ownerDocument,n=t.defaultView??window,r=!1,i=0,a=0,o=!0,s=e=>{i=0,r=!0;let c=Math.min(.05,a?(e-a)/1e3:1/60);a=e,pe.current+=c;let l=pe.current,{duration:u,bounce:d,live:f,liveAmount:ee,stagger:te}=me.current,p=w(1-T(d,.3),.18,1),m=4/(p*w(T(u,1600)/1e3,.2,8)),ne=!1;de.current.forEach((e,t)=>{k&&e.armedAt<0&&(e.armedAt=l+t*Math.max(0,T(te,140))/1e3);let n=k&&l>=e.armedAt,r=n?e.target:0;if(n&&f){let t=w(T(ee,.02),0,.3);r=w(r+t*(.62*Math.sin(l*.9+e.phase)+.38*Math.sin(l*2.3+e.phase*2.1)),0,1)}let i=c;for(;i>0;){let t=Math.min(i,1/240),n=-m*m*(e.x-r)-2*p*m*e.v;e.v+=n*t,e.x+=e.v*t,i-=t}let a=n?e.target:0;if(Math.abs(a-e.lastAim)>1e-6&&(e.from=e.y,e.since=l,e.lastAim=a),f&&n)e.y=e.x;else{let t=w(T(u,1600)/1e3,.2,8)*.8,n=e.since<0?1:w((l-e.since)/t,0,1);e.y=e.from+(a-e.from)*(1-(1-n)**3),n<1&&(ne=!0)}(Math.abs(e.x-r)>2e-4||Math.abs(e.v)>5e-4||k&&!n)&&(ne=!0)}),Me(),r=!1,(ne||f)&&o&&!t.hidden&&(i=n.requestAnimationFrame(s))},c=()=>{i||r||!o||t.hidden||(a=0,i=n.requestAnimationFrame(s))};fe.current=c;let l=new IntersectionObserver(e=>{o=e.some(e=>e.isIntersecting),o&&c()});l.observe(e);let u=()=>c();return t.addEventListener(`visibilitychange`,u),c(),()=>{fe.current=()=>{},l.disconnect(),t.removeEventListener(`visibilitychange`,u),n.cancelAnimationFrame(i)}},[k,Me,_]),(0,y.useEffect)(()=>{fe.current()},[re,ie,te,p,ne,o]);let Ne=(0,y.useCallback)(e=>{_||(de.current.forEach((t,n)=>{(e===void 0||n===e)&&(t.target=0,t.v-=.4)}),fe.current(),(ce.current?.ownerDocument.defaultView??window).setTimeout(()=>{de.current.forEach((t,n)=>{(e===void 0||n===e)&&(t.target=t.base)}),fe.current()},380))},[_]);(0,y.useImperativeHandle)(se,()=>({replay:()=>Ne()}),[Ne]);let j=xe(O,d,f,ee),Pe=w(T(s,240),96,640),Fe=w(T(l,32),0,160),Ie=v>0?Math.min(Ae.length,Math.max(1,Math.floor((v+Fe)/(Pe*.62+Fe)))):Ae.length,Le=v>0?Math.min(Pe,(v-(Ie-1)*Fe)/Ie):Pe,Re=i?18:0,M=Le/(A.width+Re*2),N=Math.max(10.5,11.5/M),ze=Math.max(7.5,8.5/M),Be=Math.max(A.valueSize,22/M);return(0,b.jsx)(`div`,{ref:ce,className:c(`relative flex w-full flex-wrap items-start justify-center`,ae),style:{gap:Fe,color:j.text,fontFamily:x,...oe},children:Ae.map((e,n)=>{let r=`${e.prefix}${e.format.format(e.value)}${e.unit}`;return(0,b.jsx)(`div`,{role:h?`button`:`img`,tabIndex:h?0:void 0,"aria-label":`${e.label}: ${r}`,onClick:h?()=>Ne(n):void 0,onKeyDown:e=>{h&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),Ne(n))},style:{flex:`none`,width:Le,minWidth:0,cursor:h?`pointer`:void 0,outlineOffset:4,borderRadius:12,WebkitTapHighlightColor:`transparent`},children:(0,b.jsxs)(`svg`,{viewBox:`${-Re} ${-Re} ${A.width+Re*2} ${A.height+Re}`,width:`100%`,style:{display:`block`,overflow:`visible`},"aria-hidden":`true`,children:[t===`chrono`?(0,b.jsx)(`circle`,{cx:A.cx,cy:A.cy,r:70,fill:`none`,stroke:j.track,strokeWidth:.75}):null,(0,b.jsx)(`g`,{children:je.map((e,t)=>{let n=t%Oe===0,r=A.start+A.sweep*e,[i,a]=we(A,r,S-(n?11:6)),[o,s]=we(A,r,S);return(0,b.jsx)(`line`,{x1:i.toFixed(2),y1:a.toFixed(2),x2:o.toFixed(2),y2:s.toFixed(2),stroke:j.track,strokeWidth:n?1.6:1.1,strokeLinecap:`round`,style:{opacity:+!!k,transition:_?`none`:`opacity 420ms ease ${Math.round(e*360)}ms`}},t)})}),(0,b.jsx)(`g`,{children:je.map((e,t)=>{let r=t%Oe===0,i=A.start+A.sweep*e,[a,o]=we(A,i,S-(r?11:6)),[s,c]=we(A,i,S);return(0,b.jsx)(`line`,{ref:e=>{g.current[n]||(g.current[n]=[]),g.current[n][t]=e},x1:a.toFixed(2),y1:o.toFixed(2),x2:s.toFixed(2),y2:c.toFixed(2),stroke:j.accent,strokeWidth:r?1.8:1.4,strokeLinecap:`round`,style:{opacity:0}},t)})}),i?je.map((t,n)=>{if(n%Oe!==0)return null;let r=A.start+A.sweep*t,i=Math.sin(r*Math.PI/180),[a,o]=we(A,r,98);return(0,b.jsx)(`text`,{x:a.toFixed(2),y:(o+ze*.34).toFixed(2),textAnchor:i>.5?`start`:i<-.5?`end`:`middle`,fontSize:ze,fontWeight:500,fill:j.muted,style:{fontVariantNumeric:`tabular-nums`},children:Te(e.min+(e.max-e.min)*t)},`n${n}`)}):null,a?(0,b.jsx)(`g`,{ref:e=>{le.current[n]=e},transform:`rotate(${A.start} ${A.cx} ${A.cy})`,children:(0,b.jsx)(`line`,{x1:A.cx,y1:A.cy-64,x2:A.cx,y2:A.cy-(S+(i?1:4)),stroke:j.text,strokeWidth:2,strokeLinecap:`round`})}):null,(0,b.jsxs)(`text`,{x:A.cx,y:A.valueY,textAnchor:`middle`,fill:j.text,fontSize:Be,fontWeight:600,letterSpacing:`-0.02em`,style:{fontVariantNumeric:`tabular-nums`},children:[e.prefix?(0,b.jsx)(`tspan`,{fontSize:Be*.62,fill:j.muted,dx:0,children:e.prefix}):null,(0,b.jsx)(`tspan`,{ref:e=>{ue.current[n]=e},children:e.format.format(_?e.value:e.min)}),e.unit?(0,b.jsx)(`tspan`,{fontSize:Be*.46,fontWeight:500,fill:j.muted,dx:2,children:e.unit}):null]}),(0,b.jsx)(`text`,{x:A.cx,y:A.labelY,textAnchor:`middle`,fill:j.muted,fontSize:N,fontWeight:500,children:e.label})]})},`${e.label}-${n}`)})})}),D.displayName=`InstrumentDial`,D.__docgenInfo={description:``,methods:[{name:`replay`,docblock:null,modifiers:[],params:[],returns:null}],displayName:`InstrumentDial`,props:{stats:{required:!1,tsType:{name:`Array`,elements:[{name:`DialStat`}],raw:`DialStat[]`},description:``,defaultValue:{value:`[
  { label: "Uptime", value: 99.98, max: 100, unit: "%" },
  { label: "P95 latency", value: 42, max: 120, unit: "ms" },
  { label: "Requests", value: 2.4, max: 4, unit: "M" },
]`,computed:!1}},variant:{required:!1,tsType:{name:`union`,raw:`"gauge" | "chrono" | "meter"`,elements:[{name:`literal`,value:`"gauge"`},{name:`literal`,value:`"chrono"`},{name:`literal`,value:`"meter"`}]},description:``,defaultValue:{value:`"gauge"`,computed:!1}},ticks:{required:!1,tsType:{name:`number`},description:``},majorEvery:{required:!1,tsType:{name:`number`},description:``},numerals:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},hand:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},trail:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.55`,computed:!1}},size:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`240`,computed:!1}},gap:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`32`,computed:!1}},theme:{required:!1,tsType:{name:`union`,raw:`"auto" | "light" | "dark"`,elements:[{name:`literal`,value:`"auto"`},{name:`literal`,value:`"light"`},{name:`literal`,value:`"dark"`}]},description:``,defaultValue:{value:`"auto"`,computed:!1}},accentColor:{required:!1,tsType:{name:`string`},description:``},trackColor:{required:!1,tsType:{name:`string`},description:``},textColor:{required:!1,tsType:{name:`string`},description:``},duration:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1600`,computed:!1}},bounce:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.3`,computed:!1}},stagger:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`140`,computed:!1}},motion:{required:!1,tsType:{name:`union`,raw:`"sweep" | "tick"`,elements:[{name:`literal`,value:`"sweep"`},{name:`literal`,value:`"tick"`}]},description:``,defaultValue:{value:`"sweep"`,computed:!1}},live:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},liveAmount:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.02`,computed:!1}},replayOnClick:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``}}}})))()}var O,k,A,De,Oe,ke,Ae,je,Me,Ne,j,Pe,Fe,Ie,Le,Re,M,N,ze,Be,Ve,He,P,Ue,We,Ge,F,Ke;function qe(){return(qe=e((()=>{O=i(),g(),s(),k=t(),A=.22,De=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Oe=`
uniform sampler2D uVelocity;
uniform vec2 uSize;
uniform vec4 uSegment;
uniform vec2 uTarget;
uniform float uRadius;
uniform float uMix;
uniform float uWake;
uniform vec4 uPuff;
uniform vec2 uPuffVelocity;
varying vec2 vUv;
void main() {
  vec4 state = texture2D(uVelocity, vUv);
  vec2 velocity = state.xy;
  vec2 q = vUv * uSize;
  vec2 a = uSegment.xy;
  vec2 ab = uSegment.zw - a;
  float h = clamp(dot(q - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0);
  vec2 d = q - a - ab * h;
  float g = exp(-dot(d, d) / (uRadius * uRadius));
  velocity += (uTarget - velocity) * g * uMix;
  vec2 e = q - uPuff.xy;
  float p = exp(-dot(e, e) / (uPuff.z * uPuff.z)) * uPuff.w;
  velocity += uPuffVelocity * p;
  gl_FragColor = vec4(velocity, max(state.z, max(g * uWake, p)), 1.0);
}
`,ke=`
uniform sampler2D uVelocity;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uVelocity, vUv - vec2(uTexel.x, 0.0)).y;
  float r = texture2D(uVelocity, vUv + vec2(uTexel.x, 0.0)).y;
  float b = texture2D(uVelocity, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture2D(uVelocity, vUv + vec2(0.0, uTexel.y)).x;
  gl_FragColor = vec4((r - l - t + b) / (2.0 * uCell), 0.0, 0.0, 1.0);
}
`,Ae=`
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform vec2 uTexel;
uniform vec2 uSize;
uniform float uCell;
uniform float uStrength;
uniform float uTurbulence;
uniform float uTime;
uniform float uDt;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float stream(vec2 p, float t) {
  return noise(p + vec2(t * 0.17, -t * 0.11)) + 0.5 * noise(p * 2.03 + vec2(-t * 0.23, t * 0.19) + 7.1);
}

vec2 swirl(vec2 p, float t) {
  float e = 0.05;
  float n = stream(p + vec2(0.0, e), t) - stream(p - vec2(0.0, e), t);
  float m = stream(p + vec2(e, 0.0), t) - stream(p - vec2(e, 0.0), t);
  return vec2(n, -m) / (2.0 * e);
}

void main() {
  float l = abs(texture2D(uCurl, vUv - vec2(uTexel.x, 0.0)).x);
  float r = abs(texture2D(uCurl, vUv + vec2(uTexel.x, 0.0)).x);
  float b = abs(texture2D(uCurl, vUv - vec2(0.0, uTexel.y)).x);
  float t = abs(texture2D(uCurl, vUv + vec2(0.0, uTexel.y)).x);
  float c = texture2D(uCurl, vUv).x;
  vec2 g = vec2(r - l, t - b);
  vec2 n = g / (length(g) + 0.00001);
  vec4 state = texture2D(uVelocity, vUv);
  vec2 velocity = state.xy + vec2(n.y, -n.x) * c * uStrength * uCell * uDt;
  velocity += swirl(vUv * uSize / 240.0, uTime) * uTurbulence * state.z * uDt;
  gl_FragColor = vec4(clamp(velocity, vec2(-8000.0), vec2(8000.0)), state.z, 1.0);
}
`,je=`
uniform sampler2D uVelocity;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uVelocity, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture2D(uVelocity, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uVelocity, vUv - vec2(0.0, uTexel.y)).y;
  float t = texture2D(uVelocity, vUv + vec2(0.0, uTexel.y)).y;
  gl_FragColor = vec4((r - l + t - b) / (2.0 * uCell), 0.0, 0.0, 1.0);
}
`,Me=`
uniform sampler2D uSource;
uniform float uScale;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(uSource, vUv) * uScale;
}
`,Ne=`
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture2D(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uPressure, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture2D(uPressure, vUv + vec2(0.0, uTexel.y)).x;
  float divergence = texture2D(uDivergence, vUv).x;
  gl_FragColor = vec4((l + r + b + t - divergence * uCell * uCell) * 0.25, 0.0, 0.0, 1.0);
}
`,j=`
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexel;
uniform float uCell;
varying vec2 vUv;
void main() {
  float l = texture2D(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture2D(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture2D(uPressure, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture2D(uPressure, vUv + vec2(0.0, uTexel.y)).x;
  vec4 state = texture2D(uVelocity, vUv);
  gl_FragColor = vec4(state.xy - vec2(r - l, t - b) / (2.0 * uCell), state.z, 1.0);
}
`,Pe=`
uniform sampler2D uVelocity;
uniform vec2 uSize;
uniform float uDt;
uniform float uDissipation;
uniform float uSettle;
varying vec2 vUv;
void main() {
  vec2 velocity = texture2D(uVelocity, vUv).xy;
  vec4 moved = texture2D(uVelocity, vUv - uDt * velocity / uSize);
  gl_FragColor = vec4(moved.xy / (1.0 + uDissipation * uDt), moved.z * exp(-uSettle * uDt), 1.0);
}
`,Fe=`
uniform sampler2D uDye;
uniform sampler2D uVelocity;
uniform vec2 uSize;
uniform vec2 uWind;
uniform float uDt;
uniform float uDecay;
uniform float uCool;
uniform vec4 uSegment;
uniform vec2 uDir;
uniform float uArc;
uniform float uGrain;
uniform float uTone;
uniform float uSpread;
uniform float uPaint;
uniform vec4 uPuff;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec2 velocity = texture2D(uVelocity, vUv).xy + uWind;
  vec4 dye = texture2D(uDye, vUv - uDt * velocity / uSize);
  float density = max(dye.x - uDt * uDecay, 0.0);
  float heat = dye.y * exp(-uDt * uCool);
  vec2 q = vUv * uSize;
  vec2 a = uSegment.xy;
  vec2 ab = uSegment.zw - a;
  float h = clamp(dot(q - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0);
  vec2 d = q - a - ab * h;
  vec2 rel = q - uSegment.zw;
  float along = uArc + dot(rel, uDir);
  float across = dot(rel, vec2(-uDir.y, uDir.x));
  float width = uSpread * (0.8 + 0.4 * noise(vec2(along / 64.0, 3.7)));
  float g = exp(-dot(d, d) / (width * width)) * uPaint;
  float streak = noise(vec2(along / 130.0, across / 7.0)) * 0.65 + noise(vec2(along / 55.0, across / 3.6) + 9.1) * 0.35;
  g *= mix(1.0 - uGrain, 1.0, smoothstep(0.32, 0.68, streak));
  vec2 e = q - uPuff.xy;
  float p = exp(-dot(e, e) / (uPuff.z * uPuff.z)) * uPuff.w;
  float add = min(1.0, 1.6 * max(g, p));
  float tone = mix(dye.z, uTone, clamp((add - density) / max(add, 0.001), 0.0, 1.0));
  density = max(density, add);
  heat = max(heat, add);
  gl_FragColor = vec4(density, heat, tone, 1.0);
}
`,Ie=`
uniform sampler2D uState;
uniform sampler2D uVelocity;
uniform sampler2D uDye;
uniform vec2 uSize;
uniform vec2 uWind;
uniform float uSpacing;
uniform float uDt;
uniform float uTime;
uniform float uDrift;
uniform float uLifespan;
varying vec2 vUv;

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec2 drift(vec2 q, float t) {
  vec2 k1 = vec2(0.0123, 0.0071);
  vec2 k2 = vec2(-0.0068, 0.0137);
  vec2 k3 = vec2(0.0191, -0.0153);
  vec2 grad = k1 * cos(dot(q, k1) + t * 0.31) + k2 * cos(dot(q, k2) - t * 0.23) * 0.8 + k3 * cos(dot(q, k3) + t * 0.41) * 0.45;
  return vec2(grad.y, -grad.x) * 50.0;
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 jitter = hash2(cell);
  vec2 home = (cell + 0.5 + (jitter - 0.5) * 0.72) * uSpacing / uSize;
  vec4 state = texture2D(uState, vUv);
  float lifespan = uLifespan * (0.7 + 0.6 * hash2(cell + 19.7).x);
  if (state.w < 0.5 || state.z > lifespan || texture2D(uDye, state.xy).x < 0.003) {
    gl_FragColor = vec4(home, 0.0, 1.0);
    return;
  }
  vec2 v1 = texture2D(uVelocity, state.xy).xy + uWind;
  vec2 mid = state.xy + 0.5 * uDt * v1 / uSize;
  vec2 v2 = texture2D(uVelocity, mid).xy + uWind;
  state.xy += uDt * (v2 + drift(state.xy * uSize, uTime) * uDrift) / uSize;
  state.z += uDt;
  gl_FragColor = state;
}
`,Le=`
uniform sampler2D uState;
uniform sampler2D uDye;
uniform float uColumns;
uniform float uLifespan;
uniform vec2 uOffset;
uniform float uSize;
uniform float uVariance;
uniform float uSoftness;
uniform float uHighlight;
uniform float uInk;
uniform float uOpacity;
uniform float uEcho;
uniform vec3 uHead;
uniform vec3 uTail;
varying vec4 vColor;
varying float vSize;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

vec3 labToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  int columns = int(uColumns);
  ivec2 cell = ivec2(gl_VertexID % columns, gl_VertexID / columns);
  vec4 state = texelFetch(uState, cell, 0);
  vec4 dye = texture2D(uDye, state.xy);
  vec2 seed = vec2(cell);
  float threshold = 0.02 + 0.9 * pow(hash(seed), 1.4);
  float lifespan = uLifespan * (0.7 + 0.6 * hash2(seed + 19.7).x);
  float visible = smoothstep(threshold, threshold + uSoftness, dye.x) * smoothstep(0.0, 0.2, state.z) * (1.0 - smoothstep(lifespan - 0.35, lifespan, state.z));
  if (state.w < 0.5 || visible < 0.004) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vColor = vec4(0.0);
    vSize = 0.0;
    return;
  }
  gl_Position = vec4(state.xy * 2.0 - 1.0 + uOffset, 0.0, 1.0);
  float size = uSize * (1.0 + uVariance * (hash(seed + 17.31) - 0.5)) * (0.55 + 0.45 * smoothstep(0.0, 0.85, dye.x));
  gl_PointSize = max(size, 1.0);
  vSize = size;
  vec3 lab = mix(uHead, uTail, clamp(dye.z, 0.0, 1.0));
  float fresh = clamp(dye.y, 0.0, 1.0) * uHighlight;
  float lift = uInk > 0.5 ? min(lab.x, 0.3) : max(lab.x, 0.92);
  lab = vec3(mix(lab.x, lift, fresh), lab.yz * (1.0 - fresh * 0.4));
  if (uEcho > 0.0) lab = vec3(uInk > 0.5 ? mix(lab.x, 1.0, 0.45) : lab.x * 0.62, lab.yz * (uInk > 0.5 ? 0.7 : 1.15));
  float shade = 0.78 + 0.22 * hash(seed + 41.7);
  vColor = vec4(encode(labToLinear(lab)), visible * shade * uOpacity * (uEcho > 0.0 ? uEcho : 1.0));
}
`,Re=`
uniform float uRound;
varying vec4 vColor;
varying float vSize;
void main() {
  float a = vColor.a;
  if (uRound > 0.5) {
    float r = length(gl_PointCoord * 2.0 - 1.0);
    a *= 1.0 - smoothstep(1.0 - min(2.0 / max(vSize, 1.0), 0.5), 1.0, r);
  }
  if (a <= 0.002) discard;
  gl_FragColor = vec4(vColor.rgb * a, a);
}
`,M=(e,t,n)=>Math.min(n,Math.max(t,e)),N=(e,t)=>Number.isFinite(e)?e:t,ze=e=>{let t=M(e,0,1);return t<.5?4*t*t*t:1-(2-2*t)**3/2},Be=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},Ve=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,He=(e,t,n)=>{let r=Ve(e),i=Ve(t),a=Ve(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return{l:.2104542553*o+.793617785*s-.0040720468*c,a:1.9779984951*o-2.428592205*s+.4505937099*c,b:.0259040371*o+.7827717662*s-.808675766*c}},P=null,Ue=(e,t)=>{if(typeof document>`u`||!e||typeof CSS<`u`&&typeof CSS.supports==`function`&&!CSS.supports(`color`,e))return t;if(!P){let e=document.createElement(`canvas`);e.width=1,e.height=1,P=e.getContext(`2d`,{willReadFrequently:!0})}if(!P)return t;P.clearRect(0,0,1,1),P.fillStyle=`#000`,P.fillStyle=e,P.fillRect(0,0,1,1);let n=P.getImageData(0,0,1,1).data;return He(n[0]/255,n[1]/255,n[2]/255)},We=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},Ge=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,F=(e,t)=>{let n=e.ownerDocument,r=n.defaultView??window,i=n.createElement(`canvas`);i.setAttribute(`aria-hidden`,`true`),i.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:20`,e.appendChild(i);let a;try{a=new le({canvas:i,alpha:!0,premultipliedAlpha:!0,antialias:!1})}catch{return i.remove(),null}a.setClearColor(0,0),a.autoClear=!1,a.sortObjects=!1;let o=a.extensions.has(`EXT_color_buffer_float`)?ae:ue,s=r.matchMedia(`(pointer: fine)`),c=()=>t.current,g=()=>performance.now()/1e3,pe=Be(5352253),me=new u(-1,1,1,-1,0,1),_=new ce(2,2),he=new ee,ge=new de(_);ge.frustumCulled=!1,he.add(ge);let v=(e,t,n,r)=>new d(e,t,{type:n,format:se,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:r,magFilter:r,wrapS:h,wrapT:h}),y=(e,t,n,r)=>({read:v(e,t,n,r),write:v(e,t,n,r)}),b=e=>{let t=e.read;e.read=e.write,e.write=t},x=y(16,16,ue,p),S=y(16,16,ue,m),C=y(16,16,ue,p),_e=v(16,16,ue,m),w=v(16,16,ue,m),T=y(1,1,o,m),E=(e,t)=>new te({vertexShader:De,fragmentShader:e,uniforms:t,blending:0,depthTest:!1,depthWrite:!1}),ve=new f(1/16,1/16),ye=new f(1,1),be=new f,xe={value:8},Se={value:1/60},Ce={value:0},we=E(Oe,{uVelocity:{value:null},uSize:{value:ye},uSegment:{value:new re},uTarget:{value:new f},uRadius:{value:80},uMix:{value:0},uWake:{value:0},uPuff:{value:new re(0,0,1,0)},uPuffVelocity:{value:new f}}),Te=E(ke,{uVelocity:{value:null},uTexel:{value:ve},uCell:xe}),D=E(Ae,{uVelocity:{value:null},uCurl:{value:w.texture},uTexel:{value:ve},uSize:{value:ye},uCell:xe,uStrength:{value:30},uTurbulence:{value:260},uTime:Ce,uDt:Se}),Ee=E(je,{uVelocity:{value:null},uTexel:{value:ve},uCell:xe}),O=E(Me,{uSource:{value:null},uScale:{value:.8}}),k=E(Ne,{uPressure:{value:null},uDivergence:{value:_e.texture},uTexel:{value:ve},uCell:xe}),Ve=E(j,{uPressure:{value:null},uVelocity:{value:null},uTexel:{value:ve},uCell:xe}),P=E(Pe,{uVelocity:{value:null},uSize:{value:ye},uDt:Se,uDissipation:{value:1.3},uSettle:{value:.7}}),We=E(Fe,{uDye:{value:null},uVelocity:{value:null},uSize:{value:ye},uWind:{value:be},uDt:Se,uDecay:{value:1.2},uCool:{value:1.6},uSegment:{value:new re},uDir:{value:new f(1,0)},uArc:{value:0},uGrain:{value:.7},uTone:{value:0},uSpread:{value:60},uPaint:{value:0},uPuff:{value:new re(0,0,1,0)}}),Ge=E(Ie,{uState:{value:null},uVelocity:{value:null},uDye:{value:null},uSize:{value:ye},uWind:{value:be},uSpacing:{value:4.6},uDt:Se,uTime:Ce,uDrift:{value:.1},uLifespan:{value:2}}),F=new te({vertexShader:Le,fragmentShader:Re,uniforms:{uState:{value:null},uDye:{value:null},uColumns:{value:1},uLifespan:{value:2.1},uOffset:{value:new f},uSize:{value:4},uVariance:{value:.4},uSoftness:{value:.16},uHighlight:{value:.3},uInk:{value:0},uOpacity:{value:1},uEcho:{value:0},uHead:{value:new ne(1,0,0)},uTail:{value:new ne(.5,.05,-.2)},uRound:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1}),Ke=new ie,qe=new l(Ke,F);qe.frustumCulled=!1;let I=new ee;I.add(qe);let L=0,R=0,z=4.6,B=0,Je=0,Ye=0,Xe=!1,Ze=!0,Qe=!1,V=1,H=1,$e=1,U=0,W=0,G=0,K=0,q=`none`,et=``,tt=``,nt=0,rt=0,it=0,at=!1,ot=[],st=null,J={x:0,y:0,inside:!1,seen:!1,leftAt:-1e9},Y={x:0,y:0,vx:0,vy:0,on:!1},ct={x:0,y:0,at:0,live:!1},X={clock:0,phase:pe()*40,ox:0,oy:0,nextPuff:0},Z={on:!1,t0:0,duration:1.9,ax:0,ay:0,bx:0,by:0,cx:0,cy:0,ex:0,ey:0},lt=()=>{let e=c();return e.interactive&&!e.disabled&&!e.reduced&&s.matches},ut=e=>{a.setRenderTarget(e),a.clear()},dt=()=>{for(let e of[x.read,x.write,S.read,S.write,C.read,C.write,_e,w,T.read,T.write])ut(e);a.setRenderTarget(null)},ft=()=>{a.setRenderTarget(null),a.clear(),at=!1},pt=()=>{let t=c(),n=e.getBoundingClientRect(),i=Math.max(1,n.width),s=Math.max(1,n.height),l=M(N(t.quality,1),.5,1),u=Math.min(r.devicePixelRatio||1,2)*l,d=9/l,f=M(Math.round(i/d),16,320),ee=M(Math.round(s/d),16,320),te=M(Math.round(i/(d/2)),16,640),p=M(Math.round(s/(d/2)),16,640),re=M(N(t.maxParticles,16e4),4e3,4e5),ie=Math.max(4.6/Math.sqrt(M(N(t.density,1.4),.1,4)),Math.sqrt(i*s/re)),h=Math.max(1,Math.ceil(i/ie)),ae=Math.max(1,Math.ceil(s/ie));if(!(Math.abs(i-V)<.5&&Math.abs(s-H)<.5&&u===$e&&f===U&&ee===W&&h===L&&ae===R&&Math.abs(ie-z)<.01)){if(V=i,H=s,$e=u,z=ie,a.setPixelRatio($e),a.setSize(V,H,!1),ye.set(V,H),f!==U||ee!==W){U=f,W=ee;for(let e of[x.read,x.write,S.read,S.write,_e,w])e.setSize(U,W);ve.set(1/U,1/W)}(te!==G||p!==K)&&(G=te,K=p,C.read.setSize(G,K),C.write.setSize(G,K)),(h!==L||ae!==R)&&(L=h,R=ae,T.read.dispose(),T.write.dispose(),T=y(L,R,o,m),Ke.dispose(),Ke.setAttribute(`position`,new oe(new Float32Array(L*R),1)),Ke.boundingSphere=new fe(new ne,2),F.uniforms.uColumns.value=L),Ge.uniforms.uSpacing.value=z,xe.value=(V/U+H/W)/2,dt(),ft()}},mt=()=>{let t=c(),n=``,i=t=>{let i=(t??``).trim();return i&&i.toLowerCase()!==`currentcolor`?i:(n||=r.getComputedStyle(e).color,n)},a=Array.isArray(t.colors)?t.colors:[],o=i(a[0]),s=i(a[1]??a[0]),l=`${o}|${s}`;if(l!==tt){tt=l;let e=Ue(o,He(1,.62,.99)),t=Ue(s,He(.32,.15,1));F.uniforms.uHead.value.set(e.l,e.a,e.b),F.uniforms.uTail.value.set(t.l,t.a,t.b)}let u=t.blend===`ink`?`ink`:`light`;u!==et&&(et=u,F.blending=5,F.blendEquation=u===`ink`?100:104,F.blendEquationAlpha=u===`ink`?100:104,F.blendSrc=201,F.blendSrcAlpha=201,F.blendDst=205,F.blendDstAlpha=205,F.needsUpdate=!0)},ht=e=>{let t=c(),n=V*.34,r=H*.28,i=Math.max(1,Math.hypot(n*1.24,r*.88)),a=e*1.5*M(640/i,.6,4)*M(N(t.autoplaySpeed,1),.1,4)+X.phase,o=Math.exp(-e/.8);return{x:V/2+n*(.62*Math.sin(.83*a+.3)+.38*Math.sin(1.97*a+1.7))+X.ox*o,y:H/2+r*(.58*Math.sin(1.13*a+2.1)+.42*Math.sin(.51*a+.4))+X.oy*o}},gt=e=>{let t=ze((e-Z.t0)/Z.duration),n=1-t;return{x:n*n*n*Z.ax+3*n*n*t*Z.bx+3*n*t*t*Z.cx+t*t*t*Z.ex,y:n*n*n*Z.ay+3*n*n*t*Z.by+3*n*t*t*Z.cy+t*t*t*Z.ey}},_t=e=>{let t=c();return t.disabled||t.reduced?`none`:lt()&&J.inside?`pointer`:Z.on?`script`:!t.autoplay||!Qe||lt()&&J.seen&&e-J.leftAt<Math.max(0,N(t.idleDelay,1.5))?`none`:`ghost`},vt=e=>{let t=q;if(q=e,e===`none`){Y.on=!1;return}if(e===`pointer`){Z.on=!1,t!==`none`&&Y.on||(Y.x=J.x,Y.y=J.y,Y.vx=0,Y.vy=0),Y.on=!0;return}if(e===`script`){Y.x=Z.ax,Y.y=Z.ay,Y.vx=0,Y.vy=0,Y.on=!0;return}X.clock=0,X.ox=0,X.oy=0;let n=ht(0),r=Y.on?Y.x:-40,i=Y.on?Y.y:n.y;X.ox=r-n.x,X.oy=i-n.y,X.nextPuff=3.4+pe()*1.4,Y.on||(Y.x=r,Y.y=i,Y.vx=0,Y.vy=0),Y.on=!0},yt=e=>q===`pointer`?{x:J.x,y:J.y}:q===`script`?gt(e):q===`ghost`?ht(X.clock):null,bt=(e,t)=>{let n=Math.hypot(Y.vx,Y.vy),r=n>90?Y.vx/n:0,i=n>90?Y.vy/n:-1;return(e<V*.22&&r<0||e>V*.78&&r>0)&&(r*=-.6),(t<H*.22&&i<0||t>H*.78&&i>0)&&(i*=-.6),Math.atan2(i,r)},xt=(e,t,n)=>{let r=c();!r.puff||r.disabled||r.reduced||(ot.length>3&&ot.shift(),ot.push({x:e,y:t,angle:n,age:0}))},Q=(e,t)=>{ge.material=e,a.setRenderTarget(t),a.render(he,me)},St=(e,t,n,r,i)=>{let a=c(),o=M(N(a.force,1),0,3),s=Math.hypot(Y.vx,Y.vy),l=Math.min(o,2600/Math.max(s,1)*o)*.3,u=we.uniforms;if(u.uVelocity.value=x.read.texture,u.uSegment.value.set(t,H-n,Y.x,H-Y.y),u.uTarget.value.set(Y.vx*l,-Y.vy*l),u.uRadius.value=Math.max(4,N(a.radius,80)),u.uMix.value=o>0?r*(1-Math.exp(-e*28)):0,u.uWake.value=r,i){let t=1500*M(N(a.puffForce,1),0,4),n=2*Math.min(1,e/A)*Math.max(0,1-i.age/A);u.uPuff.value.set(i.x,H-i.y,80*M(N(a.puffSize,1),.2,4),n),u.uPuffVelocity.value.set(Math.cos(i.angle)*t,-Math.sin(i.angle)*t)}else u.uPuff.value.set(0,0,1,0);Q(we,x.write),b(x),Te.uniforms.uVelocity.value=x.read.texture,Q(Te,w),D.uniforms.uVelocity.value=x.read.texture,D.uniforms.uStrength.value=30*M(N(a.swirl,.5),0,4),D.uniforms.uTurbulence.value=260*M(N(a.turbulence,.6),0,5),Q(D,x.write),b(x),Ee.uniforms.uVelocity.value=x.read.texture,Q(Ee,_e),O.uniforms.uSource.value=S.read.texture,Q(O,S.write),b(S);let d=a.quality<.75?14:22;for(let e=0;e<d;e++)k.uniforms.uPressure.value=S.read.texture,Q(k,S.write),b(S);Ve.uniforms.uPressure.value=S.read.texture,Ve.uniforms.uVelocity.value=x.read.texture,Q(Ve,x.write),b(x);let f=M(N(a.momentum,1),.1,5);P.uniforms.uVelocity.value=x.read.texture,P.uniforms.uDissipation.value=1.3/f,P.uniforms.uSettle.value=.7/f,Q(P,x.write),b(x)},Ct=(e,t,n,r,i)=>{let a=c(),o=M(N(a.life,2.4),.2,12),s=We.uniforms;s.uDye.value=C.read.texture,s.uVelocity.value=x.read.texture,s.uDecay.value=1/o,s.uCool.value=2.5/o,s.uSegment.value.set(t,H-n,Y.x,H-Y.y),s.uSpread.value=Math.max(2,N(a.spread,64));let l=Math.hypot(Y.vx,Y.vy);l>1&&s.uDir.value.set(Y.vx/l,-Y.vy/l),nt=(nt+Math.hypot(Y.x-t,Y.y-n))%2e4,s.uArc.value=nt,s.uGrain.value=M(N(a.grain,.7),0,1),s.uTone.value=.5-.5*Math.cos(nt/Math.max(40,N(a.cycle,900))*Math.PI),s.uPaint.value=r,i?s.uPuff.value.set(i.x,H-i.y,44*M(N(a.puffSize,1),.2,4),Math.max(0,1-i.age/A)):s.uPuff.value.set(0,0,1,0),Q(We,C.write),b(C)},wt=()=>{let e=c(),t=Ge.uniforms;t.uState.value=T.read.texture,t.uVelocity.value=x.read.texture,t.uDye.value=C.read.texture,t.uDrift.value=6*M(N(e.drift,1),0,6),t.uLifespan.value=2.1,Q(Ge,T.write),b(T)},Tt=()=>{let e=c();a.setRenderTarget(null),a.clear();let t=F.uniforms;t.uState.value=T.read.texture,t.uDye.value=C.read.texture,t.uSize.value=M(N(e.dotSize,2.4),.5,12)*$e,t.uVariance.value=M(N(e.sizeVariance,.4),0,1.6),t.uSoftness.value=M(N(e.softness,.16),.01,1),t.uHighlight.value=M(N(e.highlight,.3),0,1),t.uInk.value=+(e.blend===`ink`),t.uOpacity.value=M(N(e.opacity,1),0,1),t.uRound.value=e.shape===`square`?0:1;let n=M(N(e.echo,.45),0,1);if(n>0){let r=N(e.echoOffset,1.5);t.uOffset.value.set(-r*2/V,-r*2/H),t.uEcho.value=n,a.render(I,me)}t.uOffset.value.set(0,0),t.uEcho.value=0,a.render(I,me),at=!0},Et=(e,t)=>{let n=c(),r=yt(t),i=Y.x,a=Y.y,o=0;if(r&&Y.on){let t=q===`pointer`?1:1-Math.exp(-e*26);Y.x+=(r.x-Y.x)*t,Y.y+=(r.y-Y.y)*t;let n=1-Math.exp(-e/.05);Y.vx+=((Y.x-i)/e-Y.vx)*n,Y.vy+=((Y.y-a)/e-Y.vy)*n,o=M((Math.hypot(Y.vx,Y.vy)-10)/60,0,1)}!st&&ot.length>0&&(st=ot.shift()??null);let s=st;st&&(st.age+=e,st.age>=A&&(st=null));let l=M(N(n.life,2.4),.2,12);if((o>0||s)&&(rt=Math.max(rt,t+l*1.15+.3),it=rt),t>=rt&&t>=it)return!1;let u=N(n.wind,0)*40,d=N(n.windAngle,-90)*Math.PI/180;return be.set(Math.cos(d)*u,-Math.sin(d)*u),Ce.value=t%4096,St(e,i,a,o,s),Ct(e,i,a,o,s),wt(),Tt(),!0},Dt=e=>{Z.on=!0,Z.t0=e,Z.duration=1.9,Z.ax=-40,Z.ay=H*.7,Z.bx=V*.3,Z.by=H*.08,Z.cx=V*.56,Z.cy=H*.96,Z.ex=V*.8,Z.ey=H*.4},$=()=>{Xe||!Ze||B||(B=r.requestAnimationFrame(Ot))};function Ot(e){if(B=0,Xe)return;let t=c(),n=Ye?M((e-Ye)/1e3,1/240,1/24):1/60;Ye=e;let i=g(),a=_t(i);a!==q&&vt(a),q===`ghost`&&(X.clock+=n,t.puff&&X.clock>=X.nextPuff&&(X.nextPuff=X.clock+4.6+pe()*1.8,xt(Y.x,Y.y,bt(Y.x,Y.y)))),Se.value=n;let o=Et(n,i);if(q===`script`&&i-Z.t0>=Z.duration&&(Z.on=!1,xt(Y.x,Y.y,bt(Y.x,Y.y))),!o&&at&&(dt(),ft()),q!==`none`||o||ot.length>0||st){$();return}Ye=0;let s=J.leftAt+Math.max(0,N(t.idleDelay,1.5));t.autoplay&&!t.reduced&&!t.disabled&&Qe&&J.seen&&!J.inside&&s>i&&(Je&&r.clearTimeout(Je),Je=r.setTimeout(()=>{Je=0,$()},(s-i)*1e3+20))}let kt=(t,n)=>{let r=e.getBoundingClientRect();J.x=t-r.left,J.y=n-r.top},At=e=>{e.pointerType!==`touch`&&lt()&&(kt(e.clientX,e.clientY),J.inside=!0,J.seen=!0,$())},jt=e=>{e.pointerType!==`touch`&&J.inside&&(J.inside=!1,J.leftAt=g(),$())},Mt=e=>{let t=c();t.puff&&!t.disabled&&!t.reduced&&t.interactive&&(e.pointerType===`touch`?(ct.x=e.clientX,ct.y=e.clientY,ct.at=g(),ct.live=!0):lt()&&e.button===0&&(kt(e.clientX,e.clientY),xt(J.x,J.y,bt(J.x,J.y)),$()))},Nt=t=>{if(t.pointerType!==`touch`||!ct.live||(ct.live=!1,Math.hypot(t.clientX-ct.x,t.clientY-ct.y)>10||g()-ct.at>.35))return;let n=e.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;xt(r,i,i<H*.22?Math.PI/2:-Math.PI/2),$()},Pt=()=>{J.inside&&(J.inside=!1,J.leftAt=g()),ct.live=!1,$()},Ft=()=>{pt(),$()};e.addEventListener(`pointermove`,At,{passive:!0}),e.addEventListener(`pointerover`,At,{passive:!0}),e.addEventListener(`pointerleave`,jt),e.addEventListener(`pointercancel`,jt),e.addEventListener(`pointerdown`,Mt,{passive:!0}),r.addEventListener(`pointerup`,Nt,{passive:!0}),r.addEventListener(`blur`,Pt),s.addEventListener(`change`,Pt);let It=new ResizeObserver(Ft);It.observe(e);let Lt=new IntersectionObserver(([e])=>{if(Ze=e.isIntersecting,Ze){if(Ye=0,pt(),!Qe){Qe=!0;let e=c();e.intro&&!e.autoplay&&!e.reduced&&!e.disabled&&Dt(g())}$()}else B&&=(r.cancelAnimationFrame(B),0)});return Lt.observe(e),pt(),mt(),{sync:()=>{mt(),pt(),$()},puff:(e,t,n)=>{let r=typeof e==`number`&&Number.isFinite(e)?e:Y.on?Y.x:V/2,i=typeof t==`number`&&Number.isFinite(t)?t:Y.on?Y.y:H/2,a=typeof n==`number`&&Number.isFinite(n)?n*Math.PI/180:bt(r,i);xt(r,i,a),$()},clear:()=>{ot.length=0,st=null,rt=0,it=0,dt(),ft(),$()},destroy:()=>{Xe=!0,B&&r.cancelAnimationFrame(B),Je&&r.clearTimeout(Je),It.disconnect(),Lt.disconnect(),e.removeEventListener(`pointermove`,At),e.removeEventListener(`pointerover`,At),e.removeEventListener(`pointerleave`,jt),e.removeEventListener(`pointercancel`,jt),e.removeEventListener(`pointerdown`,Mt),r.removeEventListener(`pointerup`,Nt),r.removeEventListener(`blur`,Pt),s.removeEventListener(`change`,Pt);for(let e of[we,Te,D,Ee,O,k,Ve,P,We,Ge,F])e.dispose();for(let e of[x.read,x.write,S.read,S.write,C.read,C.write,_e,w,T.read,T.write])e.dispose();_.dispose(),Ke.dispose(),a.dispose(),a.forceContextLoss(),i.remove()}}},Ke=(0,O.forwardRef)(function({colors:e=[`#FF9FFC`,`#8B5CF6`],blend:t=`light`,shape:n=`round`,dotSize:r=2.4,sizeVariance:i=.4,density:a=1.4,spread:o=64,grain:s=.7,cycle:l=900,life:u=2.4,softness:d=.16,highlight:f=.3,echo:ee=.45,echoOffset:te=1.5,force:p=1,radius:m=80,swirl:ne=.5,turbulence:re=.6,momentum:ie=1,drift:h=1,wind:ae=0,windAngle:oe=-90,opacity:se=1,puff:ce=!0,puffSize:g=1,puffForce:le=1,maxParticles:ue=16e4,autoplay:de=!1,autoplaySpeed:fe=1,idleDelay:pe=1.5,intro:me=!0,interactive:_=!0,disabled:he=!1,quality:ge=1,className:v,style:y,children:b},x){let S=(0,O.useRef)(null),C=(0,O.useRef)(null),_e={colors:e,blend:t,shape:n,dotSize:r,sizeVariance:i,density:a,spread:o,grain:s,cycle:l,life:u,softness:d,highlight:f,echo:ee,echoOffset:te,force:p,radius:m,swirl:ne,turbulence:re,momentum:ie,drift:h,wind:ae,windAngle:oe,opacity:se,puff:ce,puffSize:g,puffForce:le,maxParticles:ue,autoplay:de,autoplaySpeed:fe,idleDelay:pe,intro:me,interactive:_,disabled:he,quality:ge,reduced:(0,O.useSyncExternalStore)(We,Ge,()=>!1)},w=(0,O.useRef)(_e);return(0,O.useEffect)(()=>{w.current=_e,C.current?.sync()}),(0,O.useEffect)(()=>{let e=S.current;if(!e)return;let t=F(e,w);return C.current=t,()=>{t?.destroy(),C.current=null}},[]),(0,O.useImperativeHandle)(x,()=>({puff:(e,t,n)=>C.current?.puff(e,t,n),clear:()=>C.current?.clear()}),[]),(0,k.jsx)(`div`,{ref:S,className:c(`relative isolate h-full min-h-[240px] w-full overflow-hidden`,v),style:y,children:b&&(0,k.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:b})})}),Ke.displayName=`StardustCursor`,Ke.__docgenInfo={description:``,methods:[{name:`puff`,docblock:null,modifiers:[],params:[{name:`x`,optional:!0,type:{name:`number`}},{name:`y`,optional:!0,type:{name:`number`}},{name:`angle`,optional:!0,type:{name:`number`}}],returns:null},{name:`clear`,docblock:null,modifiers:[],params:[],returns:null}],displayName:`StardustCursor`,props:{colors:{required:!1,tsType:{name:`tuple`,raw:`[string, string]`,elements:[{name:`string`},{name:`string`}]},description:``,defaultValue:{value:`["#FF9FFC", "#8B5CF6"]`,computed:!1}},blend:{required:!1,tsType:{name:`union`,raw:`"light" | "ink"`,elements:[{name:`literal`,value:`"light"`},{name:`literal`,value:`"ink"`}]},description:``,defaultValue:{value:`"light"`,computed:!1}},shape:{required:!1,tsType:{name:`union`,raw:`"round" | "square"`,elements:[{name:`literal`,value:`"round"`},{name:`literal`,value:`"square"`}]},description:``,defaultValue:{value:`"round"`,computed:!1}},dotSize:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`2.4`,computed:!1}},sizeVariance:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.4`,computed:!1}},density:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.4`,computed:!1}},spread:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`64`,computed:!1}},grain:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.7`,computed:!1}},cycle:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`900`,computed:!1}},life:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`2.4`,computed:!1}},softness:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.16`,computed:!1}},highlight:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.3`,computed:!1}},echo:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.45`,computed:!1}},echoOffset:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.5`,computed:!1}},force:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},radius:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`80`,computed:!1}},swirl:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.5`,computed:!1}},turbulence:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.6`,computed:!1}},momentum:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},drift:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},wind:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},windAngle:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`-90`,computed:!1}},opacity:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},puff:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},puffSize:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},puffForce:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},maxParticles:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`160000`,computed:!1}},autoplay:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},autoplaySpeed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},idleDelay:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.5`,computed:!1}},intro:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},interactive:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},disabled:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},quality:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}var I,L,R,z,B,Je,Ye,Xe,Ze,Qe,V,H,$e,U,W,G,K,q,et;function tt(){return(tt=e((()=>{n(),a(),pe(),Ee(),qe(),_(),ge(),I=t(),r(),{expect:L}=__STORYBOOK_MODULE_TEST__,R=o.meta({title:`Effects Lab/Stats & Cursor`,parameters:{layout:`fullscreen`}}),z=(e,t,n)=>({control:{type:`range`,min:e,max:t,step:n}}),B=e=>({control:{type:`inline-radio`},options:e}),Je={control:{type:`color`}},Ye=`font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase`,Xe=`#21bd78`,Ze=[{label:`DAS review rounds`,value:6,max:6},{label:`Screens in the prototype`,value:92,max:100},{label:`Components themed`,value:42,max:50}],Qe=[{label:`Presto components`,value:51,max:100},{label:`Admin components`,value:97,max:100},{label:`Fastest request to prototype`,value:43,max:60,unit:` min`}],V={accentColor:Xe,size:220,gap:32,numerals:!1,hand:!0,trail:.55,duration:1600,bounce:.3,stagger:140,motion:`sweep`,live:!1,replayOnClick:!0},H={variant:B([`gauge`,`chrono`,`meter`]),motion:B([`sweep`,`tick`]),accentColor:Je,size:z(120,360,10),gap:z(0,80,2),trail:z(0,1,.05),duration:z(200,4e3,100),bounce:z(0,1,.05),stagger:z(0,600,20)},$e=({label:e,children:t})=>(0,I.jsxs)(`div`,{className:`mx-auto flex w-full max-w-[1040px] flex-col gap-8 px-6 py-16`,children:[(0,I.jsxs)(`p`,{className:Ye,children:[e,` · click a dial to replay`]}),t]}),U=R.story({args:{...V,variant:`gauge`},argTypes:H,render:e=>(0,I.jsx)($e,{label:`Instrument Dial · gauge · Nimbus`,children:(0,I.jsx)(D,{...e,stats:Ze})}),play:async({canvas:e})=>{await L(e.getByText(/Nimbus/)).toBeVisible()}}),W=R.story({args:{...V,variant:`chrono`,motion:`tick`},argTypes:H,render:e=>(0,I.jsx)($e,{label:`Instrument Dial · chrono · EventPipe`,children:(0,I.jsx)(D,{...e,stats:Qe})}),play:async({canvas:e})=>{await L(e.getByText(/EventPipe/)).toBeVisible()}}),G=R.story({args:{...V,variant:`meter`,numerals:!0},argTypes:H,render:e=>(0,I.jsx)($e,{label:`Instrument Dial · meter · Nimbus`,children:(0,I.jsx)(D,{...e,stats:Ze})}),play:async({canvas:e})=>{await L(e.getByText(/Nimbus/)).toBeVisible()}}),K=R.story({args:{colors:[Xe,`#64748b`],dotSize:2.2,density:1.2,spread:56,life:2.2,force:1,swirl:.5,turbulence:.6,opacity:.9,puff:!0,autoplay:!0,autoplaySpeed:.7,intro:!0},argTypes:{blend:B([`ink`,`light`]),shape:B([`round`,`square`]),dotSize:z(.5,6,.1),density:z(.2,3,.1),spread:z(16,200,2),life:z(.5,6,.1),force:z(0,3,.05),swirl:z(0,2,.05),turbulence:z(0,2,.05),opacity:z(0,1,.05),autoplaySpeed:z(.1,3,.05)},render:function(e){let t=v();return(0,I.jsx)(`div`,{className:`h-[640px] w-full bg-background`,"data-testid":`stardust-hero`,children:(0,I.jsx)(Ke,{...e,blend:e.blend??(t?`light`:`ink`),className:`h-full w-full`,children:(0,I.jsxs)(`div`,{className:`pointer-events-none mx-auto flex h-full max-w-[1040px] flex-col justify-center px-6`,children:[(0,I.jsx)(`p`,{className:Ye,children:`Stardust Cursor · move the pointer, click for a puff`}),(0,I.jsx)(`p`,{className:`mt-4 max-w-[18ch] font-heading text-4xl leading-[1.12] tracking-tight text-foreground/90 sm:text-6xl`,children:he})]})})})},play:async({canvas:e})=>{await L(e.getByTestId(`stardust-hero`)).toBeVisible()}}),q=R.story({args:{theme:`light`,position:`bottom`,baseItemSize:52,magnification:80,running:!0,linkOut:!1},argTypes:{theme:B([`light`,`dark`]),position:B([`bottom`,`top`,`left`,`right`]),baseItemSize:z(32,96,2),magnification:z(32,140,2)},render:e=>(0,I.jsxs)(`div`,{className:`flex h-[460px] w-full flex-col bg-background`,children:[(0,I.jsx)(`div`,{className:`mx-auto w-full max-w-[1040px] px-6 pt-16`,children:(0,I.jsx)(`p`,{className:Ye,children:`Dock · the apps Justin works in · hover to magnify`})}),(0,I.jsx)(`div`,{className:`min-h-0 flex-1`,children:(0,I.jsx)(me,{...e})})]}),play:async({canvas:e})=>{await L(e.getByText(/Dock/)).toBeVisible()}}),et=[`NimbusGauge`,`EventPipeChrono`,`NimbusMeter`,`StardustCursorHero`,`Dock`],U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ...dialArgs, variant: 'gauge' },
  argTypes: dialArgTypes,
  render: (args) => (
    <DialFrame label="Instrument Dial · gauge · Nimbus">
      <InstrumentDial {...args} stats={NIMBUS_STATS} />
    </DialFrame>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Nimbus/)).toBeVisible();
  },
})`,...U.input.parameters?.docs?.source},description:{story:`Nimbus numbers on the 270° gauge.`,...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ...dialArgs, variant: 'chrono', motion: 'tick' },
  argTypes: dialArgTypes,
  render: (args) => (
    <DialFrame label="Instrument Dial · chrono · EventPipe">
      <InstrumentDial {...args} stats={EVENTPIPE_STATS} />
    </DialFrame>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/EventPipe/)).toBeVisible();
  },
})`,...W.input.parameters?.docs?.source},description:{story:`EventPipe numbers on the full-circle chrono dial, moving tick by tick.`,...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ...dialArgs, variant: 'meter', numerals: true },
  argTypes: dialArgTypes,
  render: (args) => (
    <DialFrame label="Instrument Dial · meter · Nimbus">
      <InstrumentDial {...args} stats={NIMBUS_STATS} />
    </DialFrame>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Nimbus/)).toBeVisible();
  },
})`,...G.input.parameters?.docs?.source},description:{story:`Nimbus numbers on the half-circle meter, with scale numerals.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    colors: [BRAND, '#64748b'],
    dotSize: 2.2,
    density: 1.2,
    spread: 56,
    life: 2.2,
    force: 1,
    swirl: 0.5,
    turbulence: 0.6,
    opacity: 0.9,
    puff: true,
    autoplay: true,
    autoplaySpeed: 0.7,
    intro: true,
  },
  argTypes: {
    blend: radio(['ink', 'light']),
    shape: radio(['round', 'square']),
    dotSize: range(0.5, 6, 0.1),
    density: range(0.2, 3, 0.1),
    spread: range(16, 200, 2),
    life: range(0.5, 6, 0.1),
    force: range(0, 3, 0.05),
    swirl: range(0, 2, 0.05),
    turbulence: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
    autoplaySpeed: range(0.1, 3, 0.05),
  },
  render: function Render(args) {
    const dark = useIsDark();
    return (
      <div className="h-[640px] w-full bg-background" data-testid="stardust-hero">
        <StardustCursor {...args} blend={args.blend ?? (dark ? 'light' : 'ink')} className="h-full w-full">
          <div className="pointer-events-none mx-auto flex h-full max-w-[1040px] flex-col justify-center px-6">
            <p className={LABEL}>Stardust Cursor · move the pointer, click for a puff</p>
            <p className="mt-4 max-w-[18ch] font-heading text-4xl leading-[1.12] tracking-tight text-foreground/90 sm:text-6xl">
              {HOME_STATEMENT}
            </p>
          </div>
        </StardustCursor>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('stardust-hero')).toBeVisible();
  },
})`,...K.input.parameters?.docs?.source},description:{story:`Stardust Cursor over a hero panel: dust follows the pointer and a click fires a puff.
Uses ink dust on white and light dust in dark theme. It autoplays a stroke while the pointer is away.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    theme: 'light',
    position: 'bottom',
    baseItemSize: 52,
    magnification: 80,
    running: true,
    linkOut: false,
  },
  argTypes: {
    theme: radio(['light', 'dark']),
    position: radio(['bottom', 'top', 'left', 'right']),
    baseItemSize: range(32, 96, 2),
    magnification: range(32, 140, 2),
  },
  render: (args) => (
    <div className="flex h-[460px] w-full flex-col bg-background">
      <div className="mx-auto w-full max-w-[1040px] px-6 pt-16">
        <p className={LABEL}>Dock · the apps Justin works in · hover to magnify</p>
      </div>
      <div className="min-h-0 flex-1">
        <AppDock {...args} />
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Dock/)).toBeVisible();
  },
})`,...q.input.parameters?.docs?.source},description:{story:`The app Dock (the existing AppDock wrapper over React Bits Dock) at the foot of a white panel.`,...q.input.parameters?.docs?.description}}}})))()}tt();export{q as Dock,W as EventPipeChrono,U as NimbusGauge,G as NimbusMeter,K as StardustCursorHero,et as __namedExportsOrder};