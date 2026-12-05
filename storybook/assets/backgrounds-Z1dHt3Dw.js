import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{E as n,W as r}from"./iframe-DVOkPUwT.js";import{n as i,t as a}from"./dist-B1ljAZPu.js";import{A as o,C as s,E as c,G as l,H as u,I as d,L as f,R as p,S as m,T as h,U as g,V as _,W as v,_ as y,a as b,b as x,c as S,f as C,g as w,h as ee,i as T,j as te,k as E,m as D,n as O,o as k,t as ne,u as A,v as j,w as M,y as N,z as P}from"./three.module-rR__3-Zs.js";import{i as F,n as I,o as L,r as R,s as z,t as re}from"./contour-tide-BOiyaDxH.js";var B,V,ie,ae,H,oe,se,ce,le,ue,de,fe;function pe(){return(pe=t((()=>{B=r(),F(),O(),i(),V=n(),ie=`
varying vec2 vPlane;

void main() {
  vPlane = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,ae=e=>`
precision highp float;

varying vec2 vPlane;

uniform vec2 uCanvas;
uniform float uClock;
uniform float uSpeed;
uniform float uAmplitude;
uniform float uFrequency;
uniform float uThickness;
uniform float uTail;
uniform float uSeat;
uniform float uSlant;
uniform float uSpread;
uniform float uRays;
uniform float uRayScale;
uniform float uRayDrift;
uniform float uReact;
uniform float uGain;
uniform float uExposure;
uniform float uContrast;
uniform float uHueDrift;
uniform float uGrain;
uniform float uGrainSize;
uniform float uGrainRate;
uniform vec3 uTintA;
uniform vec3 uTintB;
uniform vec3 uTintC;
uniform vec3 uBackdrop;
uniform float uBackdropAlpha;
uniform float uOpacity;
uniform vec2 uSway;

float scatter(vec3 seed) {
  vec3 wobble = fract(seed * vec3(0.1031, 0.1030, 0.0973));
  wobble += dot(wobble, wobble.yxz + 33.33);
  return fract((wobble.x + wobble.y) * wobble.z);
}

float silver(vec2 cell, float tick) {
  float a = scatter(vec3(cell, tick));
  float b = scatter(vec3(cell.yx + 41.7, tick + 19.3));
  return a + b - 1.0;
}

vec3 softClip(vec3 x) {
  vec3 fall = exp(-2.0 * max(x, 0.0));
  return (1.0 - fall) / (1.0 + fall);
}

vec4 envelopes(float t) {
  vec4 rate = vec4(1.73, 2.41, 3.07, 0.87);
  vec4 skew = vec4(0.0, 1.15, 2.4, 0.6);
  vec4 broad = 0.5 + 0.5 * sin(t * rate + skew);
  vec4 fine = 0.5 + 0.5 * sin(t * rate * 2.7 + skew * 1.9);
  return mix(broad, broad * fine, 0.35);
}

float bandGain(float x, float t) {
  float tilt = exp(-x * 1.9) + 0.22 * exp(-abs(x - 0.62) * 6.0);
  float comb = 0.62 + 0.38 * sin(x * 18.0 - t * 4.0 + sin(x * 7.0));
  return clamp(tilt * comb, 0.0, 1.6);
}

float ripple(float x, float t) {
  return sin(x * 21.0 + t * 5.4) * 0.42 + sin(x * 34.0 - t * 3.1) * 0.24;
}

vec3 palette(float h) {
  float w = fract(h) * 3.0;
  vec3 warm = mix(uTintA, uTintB, smoothstep(0.0, 1.0, clamp(w, 0.0, 1.0)));
  vec3 cool = mix(warm, uTintC, smoothstep(0.0, 1.0, clamp(w - 1.0, 0.0, 1.0)));
  return mix(cool, uTintA, smoothstep(0.0, 1.0, clamp(w - 2.0, 0.0, 1.0)));
}

void main() {
  vec2 pixel = vPlane * uCanvas;
  vec2 field = (pixel - 0.5 * uCanvas) / max(uCanvas.y, 1.0);

  float clock = uClock * uSpeed;
  vec4 env = mix(vec4(1.0), envelopes(clock), clamp(uReact, 0.0, 1.0));

  float lateral = field.x + uSway.x * 0.35;
  float span = clamp(lateral * 0.5 + 0.5, 0.0, 1.0);
  float tone = bandGain(span, clock);

  vec3 glow = vec3(0.0);

  for (int i = 0; i < ${e}; i++) {
    float lane = (float(i) + 0.5) / float(${e});
    float turn = lane * 6.2831853;

    float march = lateral * uFrequency + clock * 0.6 + turn * 1.7;
    float ridge =
      sin(march) * 0.55 +
      sin(march * 0.53 + turn) * 0.3 +
      sin(march * 2.17 - clock * 0.9) * 0.15;
    ridge += ripple(lateral, clock) * env.z * 0.22;

    float lift = mix(0.65, 1.25, lane) * (0.7 + 0.6 * env.y);
    float spine =
      uSeat +
      uSway.y * 0.25 +
      uSlant * lateral +
      ridge * uAmplitude * lift +
      (lane - 0.5) * uSpread;

    float gap = field.y - spine;
    float girth = max(uThickness * mix(0.55, 1.35, lane) * (0.75 + 0.5 * env.x) * tone, 1e-4);

    float core = girth * girth / (gap * gap + girth * girth);
    float above = max(gap, 0.0);
    float below = max(-gap, 0.0);
    float veil = exp(-above / max(uTail, 1e-3)) * exp(-below / (girth * 2.5));

    float streak =
      1.0 - uRays +
      uRays * (0.5 + 0.5 * sin(lateral * uRayScale + turn * 3.1 + clock * uRayDrift));

    float sheet = (core * 0.85 + veil * 0.55) * streak;
    sheet *= 0.6 + 0.7 * env.w;

    float hue = lane + span * 0.28 + clock * uHueDrift * 0.05;
    glow += palette(hue) * sheet;
  }

  vec3 raw = glow * uGain / max(uExposure, 0.05);
  vec3 col = softClip(raw);
  col = pow(clamp(col, 0.0, 1.0), vec3(max(uContrast, 0.05)));

  float cover = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0);

  vec2 cell = floor(pixel / max(uGrainSize, 1.0));
  float tick = floor(uClock * max(uGrainRate, 1.0));
  float speck = silver(cell, tick) + silver(cell * 0.5 + 7.0, tick) * 0.5;
  float response = cover * (1.0 - cover) * 4.0;
  float dust = 1.0 + speck * uGrain * response * 1.6;
  col = clamp(col * dust, 0.0, 1.0);
  cover = clamp(cover * dust, 0.0, 1.0);

  float rest = uBackdropAlpha * (1.0 - cover);
  gl_FragColor = vec4(col + uBackdrop * rest, cover + rest) * uOpacity;
}
`,H=(e,t)=>{let n=new A;try{n.setStyle(e,s)}catch{n.setStyle(t,s)}return n},oe=(e,t)=>{try{e.setStyle(t,s)}catch{return}},se=(e,t,n)=>Math.min(n,Math.max(t,e)),ce=e=>{if(typeof window>`u`)return()=>{};let t=window.matchMedia(`(min-resolution: 2dppx)`);return t.addEventListener(`change`,e),window.addEventListener(`resize`,e),()=>{t.removeEventListener(`change`,e),window.removeEventListener(`resize`,e)}},le=()=>typeof window>`u`?1:window.devicePixelRatio||1,ue=e=>e===`transparent`||e===`none`||e===``,de=({speed:e,sheets:t,amplitude:n,frequency:r,thickness:i,tail:a,position:o,slant:s,spread:c,rays:l,rayScale:d,rayDrift:f,reactivity:p,gain:m,exposure:h,contrast:g,color:_,midColor:v,deepColor:y,hueDrift:b,grain:x,grainSize:S,grainRate:C,backgroundColor:w,opacity:ee,cursorInteraction:T,cursorSway:te,paused:E,adaptiveQuality:D,targetFps:O,ceiling:k,readPointer:ne})=>{let A=(0,B.useRef)(null),j=(0,B.useRef)(0),M=(0,B.useRef)({x:.5,y:.5}),N=(0,B.useRef)({frames:0,span:0,wins:0,cap:4}),{gl:P,size:F}=z(),I=Math.round(se(t,1,16)),R=(0,B.useMemo)(()=>ae(I),[I]),re=(0,B.useMemo)(()=>({uCanvas:{value:new u(1,1)},uClock:{value:0},uSpeed:{value:1},uAmplitude:{value:.12},uFrequency:{value:3.2},uThickness:{value:.05},uTail:{value:.22},uSeat:{value:0},uSlant:{value:.1},uSpread:{value:.16},uRays:{value:.45},uRayScale:{value:26},uRayDrift:{value:.8},uReact:{value:.7},uGain:{value:1.5},uExposure:{value:2.4},uContrast:{value:1},uHueDrift:{value:1},uGrain:{value:.05},uGrainSize:{value:1},uGrainRate:{value:24},uTintA:{value:H(`#34d399`,`#34d399`)},uTintB:{value:H(`#22d3ee`,`#22d3ee`)},uTintC:{value:H(`#a78bfa`,`#a78bfa`)},uBackdrop:{value:H(`#0a0a0a`,`#0a0a0a`)},uBackdropAlpha:{value:1},uOpacity:{value:1},uSway:{value:new u(0,0)}}),[]);return(0,B.useEffect)(()=>{let e=A.current;e&&(e.fragmentShader=R,e.needsUpdate=!0)},[R]),(0,B.useEffect)(()=>{let e=A.current;if(!e)return;oe(e.uniforms.uTintA.value,_),oe(e.uniforms.uTintB.value,v),oe(e.uniforms.uTintC.value,y);let t=ue(w);e.uniforms.uBackdropAlpha.value=+!t,t||oe(e.uniforms.uBackdrop.value,w)},[_,v,y,w]),L((t,u)=>{let _=A.current;if(!_)return;let v=Math.min(u,.05);E||(j.current+=v);let y=P.getPixelRatio(),w=_.uniforms;if(w.uCanvas.value.set(F.width*y,F.height*y),w.uClock.value=j.current,w.uSpeed.value=e,w.uAmplitude.value=n,w.uFrequency.value=r,w.uThickness.value=Math.max(i,.002),w.uTail.value=Math.max(a,.01),w.uSeat.value=o,w.uSlant.value=s,w.uSpread.value=c,w.uRays.value=l,w.uRayScale.value=d,w.uRayDrift.value=f,w.uReact.value=p,w.uGain.value=m,w.uExposure.value=h,w.uContrast.value=g,w.uHueDrift.value=b,w.uGrain.value=x,w.uGrainSize.value=Math.max(S,1)*y,w.uGrainRate.value=C,w.uOpacity.value=ee,T){let e=ne(),t=1-Math.exp(-v*4);M.current.x+=(e.x-M.current.x)*t,M.current.y+=(e.y-M.current.y)*t,w.uSway.value.set((M.current.x-.5)*te,(M.current.y-.5)*te)}else w.uSway.value.set(0,0);if(!D)return;let I=N.current;if(I.frames+=1,I.span+=u,I.span<.75)return;let L=I.frames/I.span;I.frames=0,I.span=0;let R=Math.min(k,I.cap);L<O*.85&&y>.6?(I.wins=0,I.cap=Math.max(.6,y*.9),P.setPixelRatio(Math.max(.6,y*.75))):L>O*.98&&y<R-.01?(I.wins+=1,I.wins>=3&&(I.wins=0,P.setPixelRatio(Math.min(R,y*1.25)))):I.wins=0}),(0,V.jsxs)(`mesh`,{frustumCulled:!1,children:[(0,V.jsx)(`planeGeometry`,{args:[1,1]}),(0,V.jsx)(`shaderMaterial`,{ref:A,vertexShader:ie,fragmentShader:R,uniforms:re,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0})]})},fe=({speed:e=1,sheets:t=5,amplitude:n=.12,frequency:r=3.2,thickness:i=.05,tail:o=.22,position:s=0,slant:c=.1,spread:l=.16,rays:u=.45,rayScale:d=26,rayDrift:f=.8,reactivity:p=.7,gain:m=1.5,exposure:h=2.4,contrast:g=1,color:_=`#34d399`,midColor:v=`#22d3ee`,deepColor:y=`#a78bfa`,hueDrift:b=1,grain:x=.05,grainSize:S=1,grainRate:C=24,backgroundColor:w=`#0a0a0a`,opacity:ee=1,cursorInteraction:T=!0,cursorSway:te=.5,paused:E=!1,adaptiveQuality:D=!0,targetFps:O=60,dpr:k=1.75,className:ne,children:A})=>{let j=(0,B.useRef)(null),M=(0,B.useRef)({x:.5,y:.5}),[N,P]=(0,B.useState)(!0),F=(0,B.useSyncExternalStore)(ce,le,()=>1),I=Math.min(F,Math.max(k,.5)),L=(0,B.useCallback)(()=>M.current,[]);return(0,B.useEffect)(()=>{let e=j.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(([e])=>P(e.isIntersecting),{threshold:0});return t.observe(e),()=>t.disconnect()},[]),(0,B.useEffect)(()=>{let e=j.current;if(!e||!T)return;let t=t=>{let n=e.getBoundingClientRect();n.width&&n.height&&(M.current.x=se((t.clientX-n.left)/n.width,0,1),M.current.y=se(1-(t.clientY-n.top)/n.height,0,1))},n=()=>{M.current.x=.5,M.current.y=.5};return e.addEventListener(`pointermove`,t),e.addEventListener(`pointerleave`,n),()=>{e.removeEventListener(`pointermove`,t),e.removeEventListener(`pointerleave`,n)}},[T]),(0,V.jsxs)(`div`,{ref:j,className:a(`relative overflow-hidden`,ne),children:[(0,V.jsx)(`div`,{className:`absolute inset-0`,children:(0,V.jsx)(R,{orthographic:!0,dpr:I,frameloop:N?`always`:`demand`,gl:{antialias:!1,alpha:!0,powerPreference:`high-performance`},children:(0,V.jsx)(de,{speed:e,sheets:t,amplitude:n,frequency:r,thickness:i,tail:o,position:s,slant:c,spread:l,rays:u,rayScale:d,rayDrift:f,reactivity:p,gain:m,exposure:h,contrast:g,color:_,midColor:v,deepColor:y,hueDrift:b,grain:x,grainSize:S,grainRate:C,backgroundColor:w,opacity:ee,cursorInteraction:T,cursorSway:te,paused:E,adaptiveQuality:D,targetFps:O,ceiling:I,readPointer:L})})}),A?(0,V.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:A}):null]})},fe.__docgenInfo={description:``,methods:[],displayName:`AuroraBeam`,props:{speed:{required:!1,tsType:{name:`number`},description:`How fast the curtains travel`,defaultValue:{value:`1`,computed:!1}},sheets:{required:!1,tsType:{name:`number`},description:`Number of stacked light sheets`,defaultValue:{value:`5`,computed:!1}},amplitude:{required:!1,tsType:{name:`number`},description:`Height of the travelling wave that shapes each sheet`,defaultValue:{value:`0.12`,computed:!1}},frequency:{required:!1,tsType:{name:`number`},description:`Spatial frequency of that wave`,defaultValue:{value:`3.2`,computed:!1}},thickness:{required:!1,tsType:{name:`number`},description:`Half height of a sheet at full brightness`,defaultValue:{value:`0.05`,computed:!1}},tail:{required:!1,tsType:{name:`number`},description:`Vertical softness of the upward streak`,defaultValue:{value:`0.22`,computed:!1}},position:{required:!1,tsType:{name:`number`},description:`Vertical centre of the beam, -0.5 to 0.5`,defaultValue:{value:`0`,computed:!1}},slant:{required:!1,tsType:{name:`number`},description:`Diagonal lean applied across the beam`,defaultValue:{value:`0.1`,computed:!1}},spread:{required:!1,tsType:{name:`number`},description:`Vertical separation between consecutive sheets`,defaultValue:{value:`0.16`,computed:!1}},rays:{required:!1,tsType:{name:`number`},description:`Strength of the vertical striations, 0 to 1`,defaultValue:{value:`0.45`,computed:!1}},rayScale:{required:!1,tsType:{name:`number`},description:`Spatial frequency of the striations`,defaultValue:{value:`26`,computed:!1}},rayDrift:{required:!1,tsType:{name:`number`},description:`How fast the striations drift sideways`,defaultValue:{value:`0.8`,computed:!1}},reactivity:{required:!1,tsType:{name:`number`},description:`How strongly the envelope model modulates the beam, 0 to 1`,defaultValue:{value:`0.7`,computed:!1}},gain:{required:!1,tsType:{name:`number`},description:`Overall brightness before tone mapping`,defaultValue:{value:`1.5`,computed:!1}},exposure:{required:!1,tsType:{name:`number`},description:`Tone mapping headroom, higher keeps more of the falloff`,defaultValue:{value:`2.4`,computed:!1}},contrast:{required:!1,tsType:{name:`number`},description:`Tone response curve, above 1 deepens the shadows`,defaultValue:{value:`1`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`First palette colour`,defaultValue:{value:`"#34d399"`,computed:!1}},midColor:{required:!1,tsType:{name:`string`},description:`Second palette colour`,defaultValue:{value:`"#22d3ee"`,computed:!1}},deepColor:{required:!1,tsType:{name:`string`},description:`Third palette colour`,defaultValue:{value:`"#a78bfa"`,computed:!1}},hueDrift:{required:!1,tsType:{name:`number`},description:`How fast the palette travels through the sheets`,defaultValue:{value:`1`,computed:!1}},grain:{required:!1,tsType:{name:`number`},description:`Film grain strength, 0 to 1`,defaultValue:{value:`0.05`,computed:!1}},grainSize:{required:!1,tsType:{name:`number`},description:`Grain cell size in CSS pixels`,defaultValue:{value:`1`,computed:!1}},grainRate:{required:!1,tsType:{name:`number`},description:`Grain refreshes per second`,defaultValue:{value:`24`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:`Panel backdrop, or "transparent" to show the page through`,defaultValue:{value:`"#0a0a0a"`,computed:!1}},opacity:{required:!1,tsType:{name:`number`},description:`Master alpha`,defaultValue:{value:`1`,computed:!1}},cursorInteraction:{required:!1,tsType:{name:`boolean`},description:`Let the pointer sway the curtains`,defaultValue:{value:`true`,computed:!1}},cursorSway:{required:!1,tsType:{name:`number`},description:`How far the pointer sways the curtains, 0 to 1`,defaultValue:{value:`0.5`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:`Freeze the animation`,defaultValue:{value:`false`,computed:!1}},adaptiveQuality:{required:!1,tsType:{name:`boolean`},description:`Scale back resolution when the frame budget slips`,defaultValue:{value:`true`,computed:!1}},targetFps:{required:!1,tsType:{name:`number`},description:`Frame rate the quality meter aims to hold`,defaultValue:{value:`60`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:`Upper device pixel ratio bound`,defaultValue:{value:`1.75`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}var U,W,G,K,q,me,J,he,ge,_e;function ve(){return(ve=t((()=>{F(),U=r(),O(),i(),W=n(),G=`
varying vec2 vSpot;

void main() {
  vSpot = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,K=`
precision highp float;

varying vec2 vSpot;

uniform vec2 uCanvas;
uniform float uClock;
uniform float uDensity;
uniform float uCoverage;
uniform float uJitter;
uniform float uDotScale;
uniform float uSpread;
uniform float uFalloff;
uniform float uTiers;
uniform float uTierStep;
uniform float uTierFade;
uniform vec3 uInkLow;
uniform vec3 uInkHigh;
uniform vec3 uBackdrop;
uniform float uBackdropAlpha;
uniform float uFlicker;
uniform float uFlickerRate;
uniform vec2 uPan;
uniform vec2 uNudge;
uniform float uVignette;
uniform float uGain;
uniform float uOpacity;

vec3 scatter(vec2 seat) {
  vec3 h = fract(vec3(seat.xyx) * vec3(0.1031, 0.1030, 0.0973));
  h += dot(h, h.yzx + 33.33);
  return fract((h.xxy + h.yzz) * h.zyx);
}

void main() {
  float shortest = max(min(uCanvas.x, uCanvas.y), 1.0);
  vec2 plane = (vSpot - 0.5) * uCanvas / shortest;

  vec3 glow = vec3(0.0);
  float veil = 0.0;

  for (int tier = 0; tier < 4; tier++) {
    float rank = float(tier);
    if (rank >= uTiers) break;

    float far = rank / max(uTiers - 1.0, 1.0);
    float cells = uDensity * pow(uTierStep, rank);
    float dim = mix(1.0, uTierFade, far);
    float sway = mix(1.0, 0.3, far);

    vec2 lattice = plane * cells - (uPan + uNudge) * sway * cells + rank * 23.71;
    vec2 seat = floor(lattice);
    vec2 local = fract(lattice) - 0.5;

    vec3 roll = scatter(seat + rank * 7.31);
    vec2 slide = scatter(seat + rank * 7.31 + 41.7).xy;

    float lives = step(roll.z, uCoverage);
    float reach = (0.01 + 0.09 * mix(0.5, roll.x, uSpread)) * uDotScale;
    reach = clamp(reach, 0.002, 0.46);

    float grain = shortest / max(cells, 1.0);
    float floorReach = 0.6 / max(grain, 1.0);
    float grown = max(reach, floorReach);
    float energy = (reach * reach) / (grown * grown);

    vec2 wander = (slide - 0.5) * 2.0 * uJitter * max(0.5 - grown, 0.0);
    float gap = length(local - wander);

    float orb = 1.0 - smoothstep(0.0, grown, gap);
    orb = pow(max(orb, 0.0), uFalloff);

    float beat = sin(uClock * uFlickerRate + roll.y * 10.0);
    float lift = 1.0 - uFlicker * 0.5 + uFlicker * 0.5 * beat;

    float amp = lives * orb * energy * lift * dim;
    glow += mix(uInkLow, uInkHigh, roll.x) * amp;
    veil += amp;
  }

  glow *= uGain;
  veil = clamp(veil * uGain, 0.0, 1.0);

  float shade = 1.0 - uVignette * smoothstep(0.25, 0.95, length(plane));
  glow *= shade;
  veil *= shade;

  float rest = uBackdropAlpha * (1.0 - veil);
  vec3 rgb = glow + uBackdrop * rest;
  float alpha = veil + rest;

  gl_FragColor = vec4(rgb, alpha) * uOpacity;
}
`,q=(e,t,n)=>Math.min(Math.max(e,t),n),me=()=>()=>{},J=()=>window.devicePixelRatio||1,he=e=>{let t=e.trim().toLowerCase();return t===`transparent`||t===`none`||t===``},ge=({awake:e,ceiling:t,readNudge:n,density:r,coverage:i,jitter:a,dotSize:o,sizeVariation:s,falloff:c,layers:l,layerScale:d,layerFade:f,colorFrom:p,colorTo:m,backgroundColor:h,twinkle:g,twinkleSpeed:_,driftSpeed:v,driftAngle:y,vignette:b,brightness:x,opacity:S,cursorInteraction:C,cursorParallax:w,adaptiveQuality:ee,targetFps:T,paused:te})=>{let{gl:E,invalidate:D,setDpr:O}=z(),k=(0,U.useRef)(null),ne=(0,U.useRef)(0),j=(0,U.useRef)(new u(0,0)),M=(0,U.useRef)({scale:t,frames:0,span:0,wins:0,roof:1/0}),[N,P]=(0,U.useState)(!1);(0,U.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>P(e.matches);return t(),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,U.useEffect)(()=>{let e=M.current;e.scale=t,e.roof=1/0,e.wins=0,O(t)},[t,O]);let F=(0,U.useMemo)(()=>({uCanvas:{value:new u(1,1)},uClock:{value:0},uDensity:{value:20},uCoverage:{value:.8},uJitter:{value:.6},uDotScale:{value:1},uSpread:{value:1},uFalloff:{value:1},uTiers:{value:2},uTierStep:{value:1.9},uTierFade:{value:.5},uInkLow:{value:new A(`#cc0080`)},uInkHigh:{value:new A(`#ffccff`)},uBackdrop:{value:new A(`#0a0a0a`)},uBackdropAlpha:{value:1},uFlicker:{value:.4},uFlickerRate:{value:5},uPan:{value:new u(0,0)},uNudge:{value:new u(0,0)},uVignette:{value:0},uGain:{value:1},uOpacity:{value:1}}),[]);return L((A,P)=>{let F=k.current;if(!F||!e)return;let I=Math.min(P,.05),L=te||N;L||(ne.current+=I);let R=F.uniforms,z=E.getDrawingBufferSize(new u);if(R.uCanvas.value.set(Math.max(z.x,1),Math.max(z.y,1)),R.uClock.value=ne.current,R.uDensity.value=q(r,2,400),R.uCoverage.value=q(i,0,1),R.uJitter.value=q(a,0,1),R.uDotScale.value=q(o,.05,6),R.uSpread.value=q(s,0,1),R.uFalloff.value=q(c,.25,8),R.uTiers.value=q(Math.round(l),1,4),R.uTierStep.value=q(d,1,4),R.uTierFade.value=q(f,0,1),R.uInkLow.value.set(p),R.uInkHigh.value.set(m),R.uFlicker.value=q(g,0,1),R.uFlickerRate.value=Math.max(_,0)*5,R.uVignette.value=q(b,0,1),R.uGain.value=Math.max(x,0),R.uOpacity.value=q(S,0,1),he(h)?R.uBackdropAlpha.value=0:(R.uBackdropAlpha.value=1,R.uBackdrop.value.set(h)),!L){let e=y*Math.PI/180;j.current.x+=Math.cos(e)*v*I,j.current.y+=Math.sin(e)*v*I}R.uPan.value.copy(j.current);let re=n();re.x+=(re.toX-re.x)*Math.min(I*4,1),re.y+=(re.toY-re.y)*Math.min(I*4,1),C?R.uNudge.value.set(re.x*w,re.y*w):R.uNudge.value.set(0,0);let B=M.current;if(B.frames+=1,B.span+=P,B.span>=.75){let e=B.frames/B.span;if(B.frames=0,B.span=0,ee&&ne.current>.5){if(e<T*.85&&B.scale>.5)B.roof=B.scale,B.scale=Math.max(.5,B.scale*.75),B.wins=0,O(B.scale);else if(e>=T*.95&&B.scale<t){B.wins+=1;let e=Math.min(t,B.scale*1.25);B.wins>=3&&e<B.roof*.98&&(B.scale=e,B.wins=0,O(e))}else B.wins=0}}D()}),(0,W.jsxs)(`mesh`,{frustumCulled:!1,children:[(0,W.jsx)(`planeGeometry`,{args:[2,2]}),(0,W.jsx)(`shaderMaterial`,{ref:k,uniforms:F,vertexShader:G,fragmentShader:K,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1})]})},_e=({width:e=`100%`,height:t=`100%`,className:n,children:r,density:i=20,coverage:o=.8,jitter:s=.6,dotSize:c=1,sizeVariation:l=1,falloff:u=1,layers:d=2,layerScale:f=1.9,layerFade:p=.5,colorFrom:m=`#cc0080`,colorTo:h=`#ffccff`,backgroundColor:g=`#0a0a0a`,twinkle:_=.4,twinkleSpeed:v=1,driftSpeed:y=.012,driftAngle:b=90,vignette:x=0,brightness:S=1,opacity:C=1,cursorInteraction:w=!0,cursorParallax:ee=.06,adaptiveQuality:T=!0,targetFps:te=60,dpr:E=2,paused:D=!1})=>{let O=(0,U.useRef)(null),k=(0,U.useRef)({x:0,y:0,toX:0,toY:0}),[ne,A]=(0,U.useState)(!1),j=(0,U.useSyncExternalStore)(me,J,()=>1);(0,U.useEffect)(()=>{let e=O.current;if(!e)return;let t=new IntersectionObserver(([e])=>A(e.isIntersecting),{rootMargin:`120px`});return t.observe(e),()=>t.disconnect()},[]);let M=(0,U.useCallback)(()=>k.current,[]),N=(0,U.useCallback)(e=>{let t=O.current;if(!t)return;let n=t.getBoundingClientRect();n.width&&n.height&&(k.current.toX=(e.clientX-n.left)/n.width-.5,k.current.toY=.5-(e.clientY-n.top)/n.height)},[]),P=(0,U.useCallback)(()=>{k.current.toX=0,k.current.toY=0},[]),F=(0,U.useMemo)(()=>q(Math.min(j,E),.5,2),[j,E]);return(0,W.jsxs)(`div`,{ref:O,className:a(`relative overflow-hidden`,n),style:{width:e,height:t,backgroundColor:he(g)?void 0:g},onPointerMove:w?N:void 0,onPointerLeave:w?P:void 0,children:[(0,W.jsx)(R,{className:`absolute inset-0`,dpr:F,frameloop:ne?`always`:`demand`,gl:{antialias:!1,alpha:!0,powerPreference:`high-performance`},orthographic:!0,children:(0,W.jsx)(ge,{awake:ne,ceiling:F,readNudge:M,density:i,coverage:o,jitter:s,dotSize:c,sizeVariation:l,falloff:u,layers:d,layerScale:f,layerFade:p,colorFrom:m,colorTo:h,backgroundColor:g,twinkle:_,twinkleSpeed:v,driftSpeed:y,driftAngle:b,vignette:x,brightness:S,opacity:C,cursorInteraction:w,cursorParallax:ee,adaptiveQuality:T,targetFps:te,paused:D})}),r?(0,W.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:r}):null]})},_e.__docgenInfo={description:``,methods:[],displayName:`BlinkingDots`,props:{width:{required:!1,tsType:{name:`union`,raw:`string | number`,elements:[{name:`string`},{name:`number`}]},description:`Width of the container`,defaultValue:{value:`"100%"`,computed:!1}},height:{required:!1,tsType:{name:`union`,raw:`string | number`,elements:[{name:`string`},{name:`number`}]},description:`Height of the container`,defaultValue:{value:`"100%"`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:`Extra classes for the container`},children:{required:!1,tsType:{name:`ReactNode`},description:`Content stacked above the dot field`},density:{required:!1,tsType:{name:`number`},description:`Cells along the shortest side of the canvas`,defaultValue:{value:`20`,computed:!1}},coverage:{required:!1,tsType:{name:`number`},description:`Fraction of cells that hold a dot`,defaultValue:{value:`0.8`,computed:!1}},jitter:{required:!1,tsType:{name:`number`},description:`How far a dot may wander from its cell center`,defaultValue:{value:`0.6`,computed:!1}},dotSize:{required:!1,tsType:{name:`number`},description:`Multiplier applied to every dot radius`,defaultValue:{value:`1`,computed:!1}},sizeVariation:{required:!1,tsType:{name:`number`},description:`Spread between the smallest and largest dot`,defaultValue:{value:`1`,computed:!1}},falloff:{required:!1,tsType:{name:`number`},description:`Shapes the glow profile, higher values tighten the core`,defaultValue:{value:`1`,computed:!1}},layers:{required:!1,tsType:{name:`number`},description:`Number of parallax depth layers`,defaultValue:{value:`2`,computed:!1}},layerScale:{required:!1,tsType:{name:`number`},description:`Cell density multiplier applied per extra layer`,defaultValue:{value:`1.9`,computed:!1}},layerFade:{required:!1,tsType:{name:`number`},description:`Brightness of the furthest layer`,defaultValue:{value:`0.5`,computed:!1}},colorFrom:{required:!1,tsType:{name:`string`},description:`Color of the smallest dots`,defaultValue:{value:`"#cc0080"`,computed:!1}},colorTo:{required:!1,tsType:{name:`string`},description:`Color of the largest dots`,defaultValue:{value:`"#ffccff"`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:`Fill behind the dot field, accepts "transparent"`,defaultValue:{value:`"#0a0a0a"`,computed:!1}},twinkle:{required:!1,tsType:{name:`number`},description:`Depth of the brightness flicker`,defaultValue:{value:`0.4`,computed:!1}},twinkleSpeed:{required:!1,tsType:{name:`number`},description:`Rate of the brightness flicker`,defaultValue:{value:`1`,computed:!1}},driftSpeed:{required:!1,tsType:{name:`number`},description:`Field pan speed in screen widths per second`,defaultValue:{value:`0.012`,computed:!1}},driftAngle:{required:!1,tsType:{name:`number`},description:`Direction of the pan in degrees`,defaultValue:{value:`90`,computed:!1}},vignette:{required:!1,tsType:{name:`number`},description:`Strength of the radial darkening toward the edges`,defaultValue:{value:`0`,computed:!1}},brightness:{required:!1,tsType:{name:`number`},description:`Overall gain applied to the dots`,defaultValue:{value:`1`,computed:!1}},opacity:{required:!1,tsType:{name:`number`},description:`Master alpha of the canvas`,defaultValue:{value:`1`,computed:!1}},cursorInteraction:{required:!1,tsType:{name:`boolean`},description:`Let the pointer shift the layers`,defaultValue:{value:`true`,computed:!1}},cursorParallax:{required:!1,tsType:{name:`number`},description:`How far the pointer displaces the nearest layer`,defaultValue:{value:`0.06`,computed:!1}},adaptiveQuality:{required:!1,tsType:{name:`boolean`},description:`Drop resolution when the frame rate falls short`,defaultValue:{value:`true`,computed:!1}},targetFps:{required:!1,tsType:{name:`number`},description:`Frame rate the adaptive pass aims for`,defaultValue:{value:`60`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:`Upper bound on device pixel ratio`,defaultValue:{value:`2`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:`Hold the animation still`,defaultValue:{value:`false`,computed:!1}}}}})))()}var ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Y,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,X,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft;function pt(){return(pt=t((()=>{ye=r(),O(),i(),be=n(),xe=[`#96E4CB`,`#88E7EA`],Se=[.62,.44],Ce=8192,we=640,Te=64,Ee=46,De=230,Oe=.045,ke=Math.exp(-3.2),Ae=2.4,je=9e6,Me=Math.PI*2/16777216,Ne=`ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`,Pe=`
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Fe=`
uniform vec2 uOriginCss;
uniform vec2 uPitchCss;
uniform float uFreq;
uniform float uTime;
uniform float uThreshold;
uniform float uSeed;

out vec4 fragColor;

uint scramble(uint x) {
  x ^= x >> 16u;
  x *= 0x7feb352du;
  x ^= x >> 15u;
  x *= 0x846ca68bu;
  x ^= x >> 16u;
  return x;
}

float slopeDot(uvec2 c, uint seed, vec2 d) {
  uint h = scramble(c.x * 0x9e3779b1u ^ scramble(c.y ^ seed));
  float a = float(h >> 8u) * ${Me.toExponential(10)};
  return cos(a) * d.x + sin(a) * d.y;
}

float wave(vec2 p, uint seed) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  uvec2 c = uvec2(ivec2(i) + 32768);
  float a = slopeDot(c, seed, f);
  float b = slopeDot(c + uvec2(1u, 0u), seed, f - vec2(1.0, 0.0));
  float d = slopeDot(c + uvec2(0u, 1u), seed, f - vec2(0.0, 1.0));
  float e = slopeDot(c + uvec2(1u, 1u), seed, f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(d, e, u.x), u.y) * 1.41421356;
}

float terrain(vec2 q, float t, uint seed) {
  vec2 bend = vec2(wave(q * 0.6 + vec2(t * 0.031, 4.7), seed), wave(q * 0.6 + vec2(9.2, -t * 0.027), seed));
  q += 0.7 * bend;
  return 0.6 * wave(q + vec2(t * 0.045, -t * 0.018), seed) + 0.28 * wave(q * 2.07 + vec2(13.1 - t * 0.07, t * 0.05), seed) + 0.12 * wave(q * 4.23 + vec2(t * 0.11, 27.3 + t * 0.09), seed);
}

float speck(uvec2 cell, uint lane) {
  return float(scramble(cell.x * 0x85ebca6bu ^ scramble(cell.y * 0xc2b2ae35u ^ lane)) >> 8u) / 16777216.0;
}

void main() {
  uvec2 cell = uvec2(gl_FragCoord.xy);
  uint seed = uint(uSeed);
  vec2 q = (uOriginCss + (vec2(cell) + 0.5) * uPitchCss) * uFreq;
  float f = terrain(q, uTime, seed);
  float fine = wave(q * 5.3 + vec2(31.7, -uTime * 0.05), seed) * 0.5 + 0.5;
  float density = smoothstep(uThreshold - 0.08, uThreshold + 0.14, f) * (0.8 + 0.2 * fine) * 1.12;
  float pick = speck(cell, seed + 101u);
  float presence = smoothstep(pick - 0.06, pick + 0.06, density);
  float heat = smoothstep(uThreshold, uThreshold + 0.35, f);
  float bright = (0.45 + 0.55 * heat) * (0.55 + 0.8 * speck(cell, seed + 202u)) * (0.76 + 0.48 * fine);
  fragColor = vec4(presence, clamp(bright / 1.8, 0.0, 1.0), heat, 1.0);
}
`,Ie=`
uniform vec2 uSize;
uniform vec2 uPitch;
uniform vec2 uOrigin;
uniform ivec2 uCells;
uniform ivec2 uGridStep;
uniform ivec2 uGridShift;
uniform sampler2D uField;
uniform sampler2D uSpark;
uniform vec3 uBase;
uniform vec3 uTint;
uniform vec3 uSparkA;
uniform vec3 uSparkB;
uniform vec3 uHot;
uniform vec3 uLine;
uniform float uLevel;
uniform vec2 uCellExtent;
uniform vec2 uBarExtent;
uniform float uBarWiden;
uniform int uShape;
uniform float uGlow;
uniform float uInk;
uniform float uGridAlpha;
uniform vec3 uScan;
uniform float uScanBand;
uniform float uGrain;
uniform float uTick;

out vec4 fragColor;

const mat3 LAB_TO_CONE = mat3(1.0, 1.0, 1.0, 0.3963377774, -0.1055613458, -0.0894841775, 0.2158037573, -0.0638541728, -1.291485548);
const mat3 CONE_TO_RGB = mat3(4.0767416621, -1.2684380046, -0.0041960863, -3.3077115913, 2.6097574011, -0.7034186147, 0.2309699292, -0.3413193965, 1.707614701);

vec3 toLight(vec3 lab) {
  vec3 cone = LAB_TO_CONE * lab;
  return CONE_TO_RGB * (cone * cone * cone);
}

vec3 toDisplay(vec3 v) {
  return mix(v * 12.92, 1.055 * pow(max(v, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, v));
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float diamond(vec2 p, vec2 extent) {
  vec2 e = max(extent, vec2(0.001));
  vec2 q = abs(p) / e;
  return (q.x + q.y - 1.0) / length(1.0 / e);
}

float box(vec2 p, vec2 extent, float radius) {
  vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

float rest(vec2 p, vec2 extent) {
  if (uShape == 2) return length(p) - extent.x;
  if (uShape == 3) {
    float bevel = 0.24 * min(extent.x, extent.y);
    return diamond(p, extent - bevel) - bevel;
  }
  return box(p, extent, 0.0);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 rel = p - uOrigin;
  vec2 slot = floor(rel / uPitch);
  ivec2 cell = clamp(ivec2(slot), ivec2(0), uCells - 1);
  vec2 centre = uOrigin + (slot + 0.5) * uPitch;
  vec2 local = p - centre;
  vec4 field = texelFetch(uField, cell, 0);
  vec4 spark = texelFetch(uSpark, cell, 0);

  float shown = 1.0;
  float front = 0.0;
  if (uScan.z < 100000.0) {
    float d = distance(centre, uScan.xy);
    shown = smoothstep(uScan.z, uScan.z - uScanBand, d);
    float x = (d - uScan.z + uScanBand * 0.6) / (uScanBand * 0.45);
    front = exp(-x * x);
  }
  float presence = field.r * shown;
  float bright = field.g * 1.8;
  float level = spark.r;
  float hue = clamp(spark.g / max(level, 0.004), 0.0, 1.0);
  float hot = clamp(spark.b / max(level, 0.004), 0.0, 1.0);
  float boot = front * presence * 0.42;
  float booting = step(level, boot);
  level = max(level, boot);
  hue *= 1.0 - booting;
  hot *= 1.0 - booting;

  ivec2 lane = (ivec2(slot) + uGridStep - uGridShift) % uGridStep;
  float edgeX = float(lane.x == 0) * step(local.x, 1.0 - 0.5 * uPitch.x);
  float edgeY = float(lane.y == 0) * step(local.y, 1.0 - 0.5 * uPitch.y);
  vec3 lab = mix(uBase, uLine, uGridAlpha * max(edgeX, edgeY) * shown);

  float grow = mix(0.4, 1.0, smoothstep(0.0, 1.0, presence));
  float morph = smoothstep(0.05, 0.2, level);
  float dist = mix(rest(local, uCellExtent * grow), box(local, vec2(uBarExtent.x + uBarWiden * hot, uBarExtent.y), 0.0), morph);
  float cover = clamp(0.5 - dist, 0.0, 1.0) * max(step(0.002, presence), morph);

  vec3 still = mix(uBase, uTint, clamp(uLevel * presence * bright, 0.0, 1.0));
  vec3 sparkColor = mix(mix(uSparkA, uSparkB, hue), uHot, hot * smoothstep(0.5, 1.0, level));
  lab = mix(lab, mix(still, sparkColor, smoothstep(0.0, 0.8, level)), cover);

  vec2 texel = 1.0 / vec2(uCells);
  vec4 halo = texture(uSpark, rel / uPitch * texel);
  float glow = halo.r * halo.r * uGlow * (1.0 - 0.7 * cover);
  vec3 glowColor = mix(uSparkA, uSparkB, clamp(halo.g / max(halo.r, 0.004), 0.0, 1.0));
  lab = mix(lab, glowColor, glow * 0.16 * uInk);

  vec3 light = max(toLight(lab), 0.0) + max(toLight(glowColor), 0.0) * glow * 0.2 * (1.0 - uInk);
  light /= max(max(light.r, max(light.g, light.b)), 1.0);
  vec3 color = toDisplay(light);
  float mask = clamp(distance(lab, uBase) * 6.0 + glow * 4.0, 0.0, 1.0);
  color += (hash12(gl_FragCoord.xy + fract(uTick * 13.0) * 911.0) - 0.5) * uGrain * 0.1 * mask;
  color += (hash12(gl_FragCoord.xy * 1.7 + 3.1) - 0.5) / 255.0 * mask;
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`,Y=(e,t,n)=>Math.min(n,Math.max(t,e)),Le=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,Re=(e,t,n)=>{let r=Y((n-e)/(t-e),0,1);return r*r*(3-2*r)},ze=e=>{let t=Y(e,0,1);return t*t*t*(t*(t*6-15)+10)},Be=(e,t,n,r,i)=>{let a=e-n,o=t+r*a,s=Math.exp(-r*i);return[n+(a+o*i)*s,(t-r*o*i)*s]},Ve=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},He=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,Ue=e=>{let t=Math.floor(e*0x9e3779b1)>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e5/1e5)},We=e=>{let t=e>>>0;return t=(t^t>>>16)>>>0,t=Math.imul(t,0x7feb352d)>>>0,t=(t^t>>>15)>>>0,t=Math.imul(t,0x846ca68b)>>>0,(t^t>>>16)>>>0},Ge=(e,t,n,r,i)=>{let a=(We(Math.imul(e,0x9e3779b1)^We(t^n))>>>8)*Me;return Math.cos(a)*r+Math.sin(a)*i},Ke=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=r+32768>>>0,u=i+32768>>>0,d=Ge(l,u,n,a,o),f=Ge(l+1,u,n,a-1,o),p=Ge(l,u+1,n,a,o-1),m=Ge(l+1,u+1,n,a-1,o-1),h=d+(f-d)*s;return(h+(p+(m-p)*s-h)*c)*1.41421356},qe=(e,t,n,r)=>{let i=e+.7*Ke(e*.6+n*.031,t*.6+4.7,r),a=t+.7*Ke(e*.6+9.2,t*.6-n*.027,r);return .6*Ke(i+n*.045,a-n*.018,r)+.28*Ke(i*2.07+13.1-n*.07,a*2.07+n*.05,r)+.12*Ke(i*4.23+n*.11,a*4.23+27.3+n*.09,r)},Je=(e,t,n)=>(We(Math.imul(e,0x85ebca6b)^We(Math.imul(t,0xc2b2ae35)^n))>>>8)/16777216,X=null,Ye=()=>{if(X)return X;let e=Ue(7),t=4e3,n=new Float32Array(t);for(let r=0;r<t;r+=1)n[r]=qe(e()*300+40,e()*300+40,e()*200,0);n.sort();let r=new Float32Array(101);for(let e=0;e<=100;e+=1)r[e]=n[Math.min(3999,Math.round(e/100*3999))];return X=r,r},Xe=e=>{let t=Ye(),n=Y(1-e,0,1)*100,r=Math.min(99,Math.floor(n));return t[r]+(t[r+1]-t[r])*(n-r)},Ze=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Qe=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055,$e=(e,t)=>{let n=new A(t);try{n.set(e)}catch{n.set(t)}let r=n.getRGB({r:0,g:0,b:0},d),i=Ze(r.r),a=Ze(r.g),o=Ze(r.b),s=Math.cbrt(.4122214708*i+.5363325363*a+.0514459929*o),c=Math.cbrt(.2119034982*i+.6806995451*a+.1073969566*o),l=Math.cbrt(.0883024619*i+.2817188376*a+.6299787005*o);return[.2104542553*s+.793617785*c-.0040720468*l,1.9779984951*s-2.428592205*c+.4505937099*l,.0259040371*s+.7827717662*c-.808675766*l]},et=([e,t,n])=>{let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[4.0767416621*r-3.3077115913*i+.2309699292*a,-1.2684380046*r+2.6097574011*i-.3413193965*a,-.0041960863*r-.7034186147*i+1.707614701*a]},tt=e=>{let[t,n,r]=et(e);return Math.min(t,n,r)>-5e-4&&Math.max(t,n,r)<1.0005},nt=([e,t,n])=>({L:e,C:Math.hypot(t,n),h:Math.atan2(n,t)*180/Math.PI}),rt=(e,t,n)=>[e,t*Math.cos(n*Math.PI/180),t*Math.sin(n*Math.PI/180)],it=(e,t,n)=>{let r=Y(e,0,1),i=0,a=Math.max(0,t);if(tt(rt(r,a,n)))return rt(r,a,n);for(let e=0;e<20;e+=1){let e=(i+a)/2;tt(rt(r,e,n))?i=e:a=e}return rt(r,i,n)},at=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ot=e=>et(e).map(e=>Math.round(Y(Qe(Y(e,0,1)),0,1)*255)),st=(e,t,n)=>{let r=$e(n,`#0A0A0A`),i=nt($e(e,xe[0])),a=nt($e(t,xe[1])),o=Re(.5,.72,r[0]),s={tint:it(i.L,i.C,i.h),sparkA:it(Math.max(i.L,.8),i.C,i.h),sparkB:it(Math.max(a.L,.78),a.C,a.h),hot:it(.97,Math.min(i.C,.12)*.3,i.h),line:it(.9,.012,i.h),mark:it(.86,Math.min(i.C,.1)*.55,i.h),aim:it(Math.max(i.L,.82),i.C,i.h),focus:it(Math.max(a.L,.84),a.C,a.h)},c={tint:it(Math.min(i.L,.56),i.C*1.05,i.h),sparkA:it(Y(i.L,.46,.6),i.C*1.25,i.h),sparkB:it(Y(a.L,.44,.58),a.C*1.25,a.h),hot:it(.32,i.C*.85,i.h),line:it(.26,.012,i.h),mark:it(.36,Math.min(i.C,.1)*.7,i.h),aim:it(.48,i.C*1.2,i.h),focus:it(.5,a.C*1.2,a.h)};return{base:r,ink:o,tint:at(s.tint,c.tint,o),sparkA:at(s.sparkA,c.sparkA,o),sparkB:at(s.sparkB,c.sparkB,o),hot:at(s.hot,c.hot,o),line:at(s.line,c.line,o),mark:at(s.mark,c.mark,o),aim:at(s.aim,c.aim,o),focus:at(s.focus,c.focus,o)}},ct=(e,t)=>{let n=t%2,r=Math.round((e-n)/2)*2+n;return Math.max(n||2,r)},lt=e=>String(Math.max(0,Math.round(e))).padStart(3,`0`),ut=()=>({mode:0,wait:0,x:0,y:0,vx:0,vy:0,life:0,check:0,alpha:0,scale:1,spin:0,focus:0,focusGoal:0,focusUntil:0,glint:0,filled:!1,group:-1,labelled:!1,labelAt:0,labelOut:-1,corner:0}),dt=()=>({l:0,t:0,r:0,b:0,vl:0,vt:0,vr:0,vb:0,alpha:0}),ft=(0,ye.forwardRef)(function({colors:e=xe,backgroundColor:t=`#0A0A0A`,cellSize:n=9,cellAspect:r=1.33,shape:i=`rect`,coverage:o=.66,scale:c=1,drift:d=1,brightness:v=1,twinkle:x=1,signals:S=1,traceLength:w=7,points:T=24,labels:E=6,rays:D=1,target:O=Se,focus:A=1,regions:j=!0,status:N=!0,grid:P=1,glow:F=1,grain:I=0,speed:L=1,seed:R=0,interactive:z=!0,intro:re=!0,paused:B=!1,className:V,style:ie,children:ae},H){let oe=(0,ye.useRef)(null),se=(0,ye.useRef)(null),ce=(0,ye.useRef)(null),le=(0,ye.useRef)(()=>{}),ue=(0,ye.useRef)(()=>{}),de=(0,ye.useRef)(()=>{}),fe=(0,ye.useRef)(!1),pe=(0,ye.useSyncExternalStore)(Ve,He,()=>!1),U=Array.isArray(e)&&typeof e[0]==`string`?e[0]:xe[0],W=Array.isArray(e)&&typeof e[1]==`string`?e[1]:xe[1],G=Array.isArray(O)?Le(O[0],Se[0]):Se[0],K=Array.isArray(O)?Le(O[1],Se[1]):Se[1],q=(0,ye.useRef)({first:U,second:W,backgroundColor:t,cellSize:n,cellAspect:r,shape:i,coverage:o,scale:c,drift:d,brightness:v,twinkle:x,signals:S,traceLength:w,points:T,labels:E,rays:D,targetX:G,targetY:K,focus:A,regions:j,status:N,grid:P,glow:F,grain:I,speed:L,seed:R,interactive:z,paused:B});return(0,ye.useEffect)(()=>{q.current={first:U,second:W,backgroundColor:t,cellSize:n,cellAspect:r,shape:i,coverage:o,scale:c,drift:d,brightness:v,twinkle:x,signals:S,traceLength:w,points:T,labels:E,rays:D,targetX:G,targetY:K,focus:A,regions:j,status:N,grid:P,glow:F,grain:I,speed:L,seed:R,interactive:z,paused:B}}),(0,ye.useImperativeHandle)(H,()=>({replay:()=>le.current(),flash:(e,t)=>ue.current(e,t)}),[]),(0,ye.useEffect)(()=>{let e=oe.current,t=se.current,n=ce.current;if(!e||!t||!n)return;let r=n.getContext(`2d`);if(!r)return;let i=e.ownerDocument,a=i.defaultView??window,o;try{o=new ne({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch{return}o.outputColorSpace=s,o.setPixelRatio(1);let c=new l(1,1,{type:_,format:te,minFilter:h,magFilter:h,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1}),d=new Uint8Array(4),v=new C(d,1,1,te,_),x={uOriginCss:{value:new u},uPitchCss:{value:new u(9,12)},uFreq:{value:1/De},uTime:{value:0},uThreshold:{value:0},uSeed:{value:0}},S={uSize:{value:new u(1,1)},uPitch:{value:new u(18,24)},uOrigin:{value:new u},uCells:{value:new u(1,1)},uGridStep:{value:new u(10,8)},uGridShift:{value:new u},uField:{value:c.texture},uSpark:{value:v},uBase:{value:new g},uTint:{value:new g},uSparkA:{value:new g},uSparkB:{value:new g},uHot:{value:new g},uLine:{value:new g},uLevel:{value:.3},uCellExtent:{value:new u(6,9)},uBarExtent:{value:new u(3,9)},uBarWiden:{value:2},uShape:{value:0},uGlow:{value:1},uInk:{value:0},uGridAlpha:{value:.06},uScan:{value:new g(0,0,1e6)},uScanBand:{value:60},uGrain:{value:0},uTick:{value:0}},w=new p({glslVersion:y,vertexShader:Pe,fragmentShader:Fe,uniforms:x,depthTest:!1,depthWrite:!1}),T=new p({glslVersion:y,vertexShader:Pe,fragmentShader:Ie,uniforms:S,depthTest:!1,depthWrite:!1}),E=new b;E.setAttribute(`position`,new ee([-1,-1,0,3,-1,0,-1,3,0],3));let D=new M(E,T);D.frustumCulled=!1;let O=new f;O.add(D);let A=new k,j=Ue(Le(q.current.seed,0)+3.7),N=[],P=[],F=[dt(),dt()],I={x:0,y:0,inside:!1,tapUntil:-1},L={x:0,y:0,vx:0,vy:0,gx:0,gy:0,gliding:!1,fromX:0,fromY:0,toX:0,toY:0,at:0,dur:1,dwellUntil:0,still:0,locked:!1,alpha:0,scale:1,spin:0,tagAt:0,placed:!1},R=[j()*6.28,j()*6.28,j()*6.28,j()*6.28],z=1,B=1,V=1,ie=1,ae=1,H=18,U=24,W=0,G=0,K=0,me=0,J=0,he=0,ge=0,_e=0,ve=new Int32Array(1).fill(-1),ye=new Int32Array(Ce),be=new Float32Array(Ce),xe=new Float32Array(Ce),Se=new Float32Array(Ce),Me=new Float32Array(Ce),Ve=new Float32Array(Ce),He=new Float32Array(Ce),We=0,Ge=!0,X=0,Ye=j()*400,Ze=0,Qe=0,$e=1.2,et=0,tt=1/De,nt=0,rt=9,it=1,at=19,ft=[10,10,10],pt=[226,230,229],mt=[180,220,205],ht=[150,228,203],gt=[136,231,234],_t=re&&!pe&&!fe.current,vt=0,Z=0,yt=0,bt=0,xt=1,St=1e6,Ct=60,wt=20,Tt=12,Et=3,Dt=0,Ot=!1,kt=0,At=!0,jt=!1,Mt={value:0,heat:0},Nt={r:0,b:0},Pt=(e,t)=>e-at<Nt.r&&t-at<Nt.b,Ft=(e,t)=>{let n=(K+(e+.5)*H)/V*tt,r=(me+(t+.5)*U)/V*tt,i=qe(n,r,Ye,nt),a=Ke(n*5.3+31.7,r*5.3-Ye*.05,nt)*.5+.5,o=Re(et-.08,et+.14,i)*(.8+.2*a)*1.12,s=Je(e,t,nt+101>>>0);return Mt.value=Re(s-.06,s+.06,o),Mt.heat=Re(et,et+.35,i),Mt},It=e=>Y(Math.round((e*V-K)/H-.5),J,he),Lt=e=>Y(Math.round((e*V-me)/U-.5),ge,_e),Rt=e=>(K+(e%W+.5)*H)/V,zt=e=>(me+(Math.floor(e/W)+.5)*U)/V,Bt=(e,t)=>Math.hypot(e*V-Z,t*V-yt),Vt=e=>!_t||Bt(Rt(e),zt(e))<St-Ct,Ht=()=>{for(let e=0;e<We;e+=1)ve[ye[e]]=-1;We=0,d.fill(0),Ge=!0,N.length=0},Ut=e=>{let t=X-be[e];if(t<Oe)return xe[e]+(Se[e]-xe[e])*ze(t/Oe);let n=(t-Oe)/He[e];return n>=1?-1:Se[e]*(Math.exp(-3.2*n)-ke)/(1-ke)},Wt=(e,t,n,r,i)=>{if(e<0||e>=ve.length)return;let a=ve[e];if(a<0){if(We>=Ce)return;a=We,We+=1,ve[e]=a,ye[a]=e,xe[a]=0}else xe[a]=Math.max(0,Ut(a));be[a]=X,Se[a]=Math.max(t,xe[a]),Me[a]=n,Ve[a]=r,He[a]=i},Gt=e=>{for(let t=0;t<10;t+=1){let t=J+Math.floor(j()*(he-J+1)),n=ge+Math.floor(j()*(_e-ge+1)),r=n*W+t;if(!Vt(r))continue;let i=Ft(t,n);if(i.value>e&&j()<.35+.65*i.heat)return r}return-1},Kt=(e,t,n,r,i,a)=>{if(N.length>=we||e.length===0)return;let o=[],s=[],c=[];for(let r=0;r<e.length;r+=1){let e=+(j()<t);o.push(e?1:a+j()*(1-a)),s.push(+(j()<n)),c.push(e)}N.push({cells:e,peaks:o,hues:s,hots:c,start:X,rate:r,decay:i,head:0})},qt=()=>{let e=Gt(.3);if(e<0)return;let t=e%W,n=Math.floor(e/W),r=j(),i=r<.42?1:r<.84?2:3,a=j()<.18,o=j()<.5?-1:1,s=[e];for(let e=1;e<i&&(a?n+=1:t+=o,!(t<J||t>he||n>_e));e+=1)s.push(n*W+t);Kt(s,.1,.06,140,.32+j()*.3,.5)},Jt=(e,t,n,r)=>{let i=e>=0?e:Gt(.5);if(i<0)return;let a=Y(Math.round(Y(Le(q.current.traceLength,7),1,40)*n*(.55+j()*.9)),2,64),o=t||(j()<.5?-1:1),s=i%W,c=Math.floor(i/W),l=!0,u=[i];for(let e=1;e<a;e+=1){if(!l&&j()<.16){let e=c+(j()<.5?-1:1);if(e<ge||e>_e)break;c=e,l=!0}else s+=o,l=!1;if(s<J||s>he)break;let e=c*W+s;if(!r&&(!Vt(e)||Ft(s,c).value<.15))break;u.push(e)}u.length<2&&!r||Kt(u,r?.3:.15,r?.35:.12,Ee*(.8+j()*.4),.75,.55)},Yt=e=>z*(e===0?.24+.05*Math.sin(X*.07+R[0]):.77+.05*Math.sin(X*.06+R[2])),Xt=e=>B*(e===0?.66+.06*Math.cos(X*.05+R[1]):.3+.06*Math.cos(X*.08+R[3])),Zt=()=>{let e=0;for(let t of P)t.labelled&&t.labelOut<0&&(e+=1);return e},Qt=e=>{let t=q.current,n=j(),r=t.regions?n<.32?0:n<.64?1:-1:-1,i=.085*Math.min(z,B),a=Math.max(at,.03*Math.min(z,B)),o=(2.3*at)**2;for(let n=0;n<14;n+=1){let n,s;if(r>=0){let e=j()*Math.PI*2,t=i*Math.sqrt(-2*Math.log(1-j()*.98))*.75;n=Yt(r)+Math.cos(e)*t,s=Xt(r)+Math.sin(e)*t}else n=a+j()*(z-2*a),s=a+j()*(B-2*a);if(n<a||n>z-a||s<a||s>B-a)continue;let c=It(n),l=Lt(s),u=l*W+c,d=Rt(u),f=zt(u);if(_t){let e=Bt(d,f);if(e>St-Ct||e<St-3.2*Ct)continue}if(Ft(c,l).value<.55||Pt(d,f)||Math.abs(d-L.x)<4*at&&Math.abs(f-L.y)<3*at)continue;let p=!1;for(let t of P)if(t!==e&&t.mode===1&&(t.x-d)**2+(t.y-f)**2<o){p=!0;break}if(p)continue;e.mode=1,e.x=d,e.y=f,e.vx=0,e.vy=0,e.life=8+j()*12,e.check=.3,e.alpha=0,e.scale=2,e.spin=0,e.focus=0,e.focusGoal=0,e.filled=j()<.38,e.group=r;let m=Math.round(Y(Le(t.labels,6),0,16));return e.labelled=Zt()<m,e.labelAt=X+.16,e.labelOut=-1,Wt(u,.95,0,.5,.5),!0}return!1},$t=e=>{e.mode=2,e.focusGoal=0,e.labelled&&e.labelOut<0&&(e.labelOut=X)},en=(e,t)=>{e.focusGoal=1,e.focusUntil=X+t,e.glint=X},tn=(e,t,n)=>{let r=null,i=n;for(let n of P){if(n.mode!==1||n.alpha<.8)continue;let a=Math.hypot(n.x-e,n.y-t);a<i&&(i=a,r=n)}r&&en(r,1.6+j()*.6)},nn=e=>{let t=at*(1+e.focus)/2-2,n=It(e.x-t),r=It(e.x+t),i=Lt(e.y-t),a=Lt(e.y+t);for(let o=i;o<=a;o+=1)for(let i=n;i<=r;i+=1){let n=o*W+i,r=Rt(n),a=zt(n);Math.abs(r-e.x)>t||Math.abs(a-e.y)>t||j()<.18||Wt(n,.8+j()*.2,1,+(j()<.14),.42)}},rn=()=>{let e=q.current,t=Y(e.targetX,.1,.9)*z,n=Y(e.targetY,.1,.9)*B,r=j()*Math.PI*2,i=.35+.65*j();return{x:Y(t+Math.cos(r)*i*.2*z,.12*z,.88*z),y:Y(n+Math.sin(r)*i*.18*B,.14*B,.86*B)}},an=()=>{let e=q.current;L.x=L.gx=L.fromX=L.toX=Y(e.targetX,.05,.95)*z,L.y=L.gy=L.fromY=L.toY=Y(e.targetY,.05,.95)*B,L.vx=0,L.vy=0,L.gliding=!1,L.dwellUntil=X+2.6,L.placed=!0},on=e=>{let t=e%W,n=Math.floor(e/W);Wt(e,1,1,1,.8),Jt(e,1,1.35,!0),Jt(e,-1,1.35,!0),n-1>=ge&&Jt((n-1)*W+t,1,.8,!0),n+1<=_e&&Jt((n+1)*W+t,-1,.8,!0)},sn=()=>{let e=q.current,t=st(e.first,e.second,e.backgroundColor);S.uBase.value.set(...t.base),S.uTint.value.set(...t.tint),S.uSparkA.value.set(...t.sparkA),S.uSparkB.value.set(...t.sparkB),S.uHot.value.set(...t.hot),S.uLine.value.set(...t.line),S.uInk.value=t.ink,S.uLevel.value=(.34+.03*t.ink)*Y(Le(e.brightness,1),0,3),S.uGlow.value=Y(Le(e.glow,1),0,3),S.uGridAlpha.value=(.07+.02*t.ink)*Y(Le(e.grid,1),0,4),S.uGrain.value=Y(Le(e.grain,0),0,1),S.uShape.value=Math.max(0,[`rect`,`square`,`dot`,`diamond`].indexOf(e.shape)),ft=ot(t.base),pt=ot(t.line),mt=ot(t.mark),ht=ot(t.aim),gt=ot(t.focus),et=Xe(Y(Le(e.coverage,.66),0,1)),x.uThreshold.value=et,tt=1/(De*Y(Le(e.scale,1),.2,6)),x.uFreq.value=tt,nt=Math.floor(Math.abs(Le(e.seed,0)))*7919%16777216,x.uSeed.value=nt;let n=Math.round(Y(Le(e.points,24),0,Te)*Y(Math.sqrt(z*B/921600),.5,1.5));for(;P.length<n;){let e=ut();e.wait=_t?.25+P.length/Math.max(1,n)*Ae*.8:.1+j()*1.2,P.push(e)}P.length>n&&(P=P.slice(0,n))},cn=()=>{let t=q.current;z=Math.max(1,e.clientWidth),B=Math.max(1,e.clientHeight);let i=a.devicePixelRatio||1;V=Y(Math.min(i,3,Math.sqrt(je/(z*B))),.75,3),ie=Math.max(1,Math.round(z*V)),ae=Math.max(1,Math.round(B*V)),o.setSize(ie,ae,!1),n.width!==ie&&(n.width=ie),n.height!==ae&&(n.height=ae);let s=Y(Le(t.cellSize,9),4,48),l=Y(Le(t.cellAspect,1.33),.6,2.5);rt=s;let u=Math.max(3,Math.round(s*V)),f=Math.max(3,Math.round(s*l*V)),p=Math.ceil(ie/u)+1,h=Math.ceil(ae/f)+1,g=Math.floor((ie-p*u)/2),y=Math.floor((ae-h*f)/2),b=u!==H||f!==U||p!==W||h!==G||g!==K||y!==me;H=u,U=f,K=g,me=y,p!==W||h!==G?(W=p,G=h,c.setSize(W,G),v.dispose(),d=new Uint8Array(W*G*4),v=new C(d,W,G,te,_),v.minFilter=m,v.magFilter=m,v.generateMipmaps=!1,v.needsUpdate=!0,S.uSpark.value=v,ve=new Int32Array(W*G).fill(-1),We=0,N.length=0):b&&Ht(),J=Math.max(0,Math.ceil(-K/H-.5)),he=Math.min(W-1,Math.floor((ie-K)/H-.5)),ge=Math.max(0,Math.ceil(-me/U-.5)),_e=Math.min(G-1,Math.floor((ae-me)/U-.5)),S.uSize.value.set(ie,ae),S.uPitch.value.set(H,U),S.uOrigin.value.set(K,me),S.uCells.value.set(W,G);let w=Math.max(2,Math.round(96/s)),ee=Math.max(2,Math.round(96/(s*l)));S.uGridStep.value.set(w,ee),S.uGridShift.value.set(Math.floor(W/2)%w,Math.floor(G/2)%ee),x.uOriginCss.value.set(K/V,me/V),x.uPitchCss.value.set(H/V,U/V);let T=Math.max(0,[`rect`,`square`,`dot`,`diamond`].indexOf(t.shape));if(T===1){let e=ct(.56*Math.min(H,U),H);S.uCellExtent.value.set(e/2,e/2)}else if(T===2){let e=.3*Math.min(H,U);S.uCellExtent.value.set(e,e)}else T===3?S.uCellExtent.value.set(.4*H,.42*U):S.uCellExtent.value.set(ct(.56*H,H)/2,ct(.64*U,U)/2);let E=ct(.34*H,H),D=ct(.76*U,U),O=ct(.52*H,H);S.uBarExtent.value.set(E/2,D/2),S.uBarWiden.value=Math.max(0,(O-E)/2),it=Y(s/9,.8,1.6),at=Y(2.1*s,14,44),wt=Math.max(8,Math.round(12*it*Y(z/720,.84,1)*V)),r.font=`${wt}px ${Ne}`,Tt=r.measureText(`0`).width,Et=Math.round(wt*.16),L.placed||an(),Z=L.x*V,yt=L.y*V;let k=Y(Z,0,ie),ne=Y(yt,0,ae);bt=Math.hypot(Z-k,yt-ne),xt=Math.max(Math.hypot(Z,yt),Math.hypot(Z-ie,yt),Math.hypot(Z,yt-ae),Math.hypot(Z-ie,yt-ae)),Ct=3.2*Math.max(H,U)},ln=()=>{for(let e=N.length-1;e>=0;--e){let t=N[e],n=Math.min(t.cells.length,Math.floor((X-t.start)*t.rate)+1);for(;t.head<n;){let e=t.head;Wt(t.cells[e],t.peaks[e],t.hues[e],t.hots[e],t.decay),t.head+=1}t.head>=t.cells.length&&N.splice(e,1)}for(let e=We-1;e>=0;--e){let t=ye[e],n=Ut(e),r=t*4;if(n<0)d[r]=0,d[r+1]=0,d[r+2]=0,ve[t]=-1,--We,e!==We&&(ye[e]=ye[We],be[e]=be[We],xe[e]=xe[We],Se[e]=Se[We],Me[e]=Me[We],Ve[e]=Ve[We],He[e]=He[We],ve[ye[e]]=e);else{let t=Y(n,0,1)*255;d[r]=t,d[r+1]=t*Me[e],d[r+2]=t*Ve[e],d[r+3]=255}Ge=!0}},Q=e=>{let t=Math.max(at,.03*Math.min(z,B));for(let n of P){if(n.mode===0)n.wait-=e,n.wait<=0&&!Qt(n)&&(n.wait=_t?.05:.25);else if(n.mode===1){n.life-=e;let r=4.2*Math.sqrt(e);n.vx+=-n.vx/2.4*e+(j()+j()+j()-1.5)*2*r,n.vy+=-n.vy/2.4*e+(j()+j()+j()-1.5)*2*r,n.x+=n.vx*e,n.y+=n.vy*e,(n.x<t&&n.vx<0||n.x>z-t&&n.vx>0)&&(n.vx*=-1),(n.y<t&&n.vy<0||n.y>B-t&&n.vy>0)&&(n.vy*=-1),n.check-=e,n.check<=0&&(n.check=.3,(Ft(It(n.x),Lt(n.y)).value<.1||Pt(n.x,n.y))&&(n.life=Math.min(n.life,.4))),n.focusGoal>0&&X>n.focusUntil&&(n.focusGoal=0),n.focus>.3&&X>=n.glint&&(nn(n),n.glint=X+.11+j()*.07),n.life<=0&&$t(n)}else n.alpha<.01&&(n.mode=0,n.alpha=0,n.labelled=!1,n.wait=.3+j()*1.4);[n.scale,n.spin]=Be(n.scale,n.spin,n.mode===2?1.35:1,14,e),n.alpha+=(+(n.mode===1)-n.alpha)*(1-Math.exp(-e/(n.mode===1?.12:.22))),n.focus+=(n.focusGoal-n.focus)*(1-Math.exp(-e/.16)),n.labelled&&n.labelOut>=0&&X-n.labelOut>.2&&(n.labelled=!1,n.labelOut=-1)}let n=Y(Le(q.current.focus,1),0,4);if(n>0&&!_t&&($e-=e,$e<=0)){$e=(1.3+j()*1.5)/n;let e=P.filter(e=>e.mode===1&&e.alpha>.9&&e.focus<.1);e.length>0&&en(e[Math.floor(j()*e.length)],1.1+j()*.8)}},$=(e,t)=>{let n=q.current,r=n.interactive&&!n.paused&&!pe&&(I.inside||I.tapUntil>X);if(r)L.gx=I.x,L.gy=I.y,L.gliding=!1,L.dwellUntil=X+2.4;else if(t>0){if(L.gliding){let e=(X-L.at)/L.dur,t=ze(e);L.gx=L.fromX+(L.toX-L.fromX)*t,L.gy=L.fromY+(L.toY-L.fromY)*t,e>=1&&(L.gliding=!1,L.dwellUntil=X+3+j()*2.6)}else if(X>L.dwellUntil&&!_t){let e=rn();L.fromX=L.gx,L.fromY=L.gy,L.toX=e.x,L.toY=e.y,L.at=X,L.dur=1.5+j()*.9,L.gliding=!0}}let i=Math.min(e,.05),a=r?11:20;[L.x,L.vx]=Be(L.x,L.vx,L.gx,a,i),[L.y,L.vy]=Be(L.y,L.vy,L.gy,a,i);let o=Math.hypot(L.vx,L.vy);L.still=o<14?L.still+i:0,!L.locked&&L.still>.45?(L.locked=!0,L.tagAt=X,L.scale=Math.max(L.scale,1.18),t>0&&tn(L.x,L.y,6*at)):L.locked&&o>60&&(L.locked=!1,L.tagAt=X),[L.scale,L.spin]=Be(L.scale,L.spin,1,15,i),L.alpha+=(1-L.alpha)*(1-Math.exp(-i/.2))},un=e=>{let t=q.current,n=at/2,r=1.5*rt;F.forEach((i,a)=>{let o=0,s=1/0,c=1/0,l=-1/0,u=-1/0;for(let e of P)e.mode!==1||e.group!==a||e.alpha<.6||(o+=1,s=Math.min(s,e.x-n),c=Math.min(c,e.y-n),l=Math.max(l,e.x+n),u=Math.max(u,e.y+n));let d=t.regions&&o>=2?1:0;d>0&&(s-=r,c-=r,l+=r,u+=r,i.alpha<.02&&(i.l=s-2*r,i.t=c-2*r,i.r=l+2*r,i.b=u+2*r,i.vl=i.vt=i.vr=i.vb=0),[i.l,i.vl]=Be(i.l,i.vl,s,3.2,e),[i.t,i.vt]=Be(i.t,i.vt,c,3.2,e),[i.r,i.vr]=Be(i.r,i.vr,l,3.2,e),[i.b,i.vb]=Be(i.b,i.vb,u,3.2,e)),i.alpha+=(d-i.alpha)*(1-Math.exp(-e/.35))})},dn=e=>{let t=Math.max(1,(he-J+1)*(_e-ge+1));return e*Y(Le(q.current.coverage,.66),.05,1)*.75*t},fn=e=>{let t=q.current;if(X+=e,Ye+=e*Y(Le(t.drift,1),0,6),_t){vt+=e;let t=Y(vt/Ae,0,1);St=bt-Ct+(xt-bt+2*Ct)*(1-(1-t)**3),t>=1&&(_t=!1,St=1e6)}let n=dn(.13*Y(Le(t.twinkle,1),0,4));if(n>0){Ze-=e;let t=0;for(;Ze<=0&&t<40;)qt(),Ze+=-Math.log(1-j()*.999)/n,t+=1;Ze<0&&(Ze=0)}let r=dn(Y(Le(t.signals,1),0,4)/1100);if(r>0){Qe-=e;let t=0;for(;Qe<=0&&t<8;)Jt(-1,0,1,!1),Qe+=-Math.log(1-j()*.999)/r,t+=1;Qe<0&&(Qe=0)}ln(),Q(e),un(e)},pn=e=>{let t=q.current,n=!pe&&!t.paused,r=n?e*Y(Le(t.speed,1),0,4):0;return r>0&&fn(r),$(e,r),x.uTime.value=Ye,S.uScan.value.set(Z,yt,_t?St:1e6),S.uScanBand.value=Ct,S.uTick.value=X*24%1e3,Ge&&=(v.needsUpdate=!0,!1),n},mn=(e,t)=>`rgba(${e[0]},${e[1]},${e[2]},${Y(t,0,1).toFixed(3)})`,hn=e=>e.length*(Tt+Et)-Et,gn=(e,t,n,i,a)=>{let o=Tt+Et;for(let s=0;s<i;s+=1){let c=e[s];a&&s>=i-2&&c>=`0`&&c<=`9`&&(c=String(Math.floor(j()*10))),r.fillText(c,t+s*o,n)}},_n=(e,t)=>Y(Math.floor((X-t)/.026),0,e.length),vn=(e,t,n,i,a,o)=>{let s=_n(e,i),c=Math.round(wt*.55),l=Math.round(wt*1.75),u=Math.round(hn(e)+2*c),d=Math.max(1,Math.round(V)),f=Math.round(t),p=Math.round(n);return r.fillStyle=mn(ft,.82*a),r.fillRect(f,p,u,l),r.strokeStyle=mn(pt,.5*a),r.lineWidth=d,r.strokeRect(f+d/2,p+d/2,u-d,l-d),r.fillStyle=mn(o,.92*a),gn(e,f+c,p+l/2,s,s<e.length),{w:u,h:l}},yn=(e,t,n,i,a)=>{let o=L.x*V,s=L.y*V,{left:c,top:l,size:u}=bn(e),d=c+u/2-o,f=l+u/2-s,p=Math.abs(d),m=Math.abs(f);if(p+m<1)return;let h=Math.min(p>1e-6?i/2/p:1/0,m>1e-6?a/2/m:1/0),g=1-u/2/Math.max(p,m);if(g-h<=.02)return;let _=o+d*h,v=s+f*h,y=o+d*g,b=s+f*g,x=r.createLinearGradient(_,v,y,b);x.addColorStop(0,mn(pt,t*.3)),x.addColorStop(1,mn(pt,t)),r.strokeStyle=x,r.lineWidth=n,r.beginPath(),r.moveTo(_,v),r.lineTo(y,b),r.stroke()},bn=e=>{let t=at*e.scale*(1+e.focus)*V;return{left:Math.round(e.x*V-t/2),top:Math.round(e.y*V-t/2),size:Math.round(t)}},xn=()=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,ie,ae);let e=q.current;r.font=`${wt}px ${Ne}`,r.textBaseline=`middle`,r.textAlign=`left`;let t=Math.max(1,Math.round(V)),n=6*V,i=.42*Y(Le(e.rays,1),0,3),a=Math.max(1,Math.round(V*.5)),o=Math.round(5*rt*V*L.scale),s=Math.round(3.2*rt*V*L.scale),c=Y(Le(e.labels,6),0,16),l=Math.round(wt*1.75),u=[],d=(e,t,n,r)=>{u.push(e,t,n,r)},f=(e,t,r,i)=>{if(e<n||t<n||r>ie-n||i>ae-n)return!1;for(let n=0;n<u.length;n+=4)if(e<u[n+2]&&r>u[n]&&t<u[n+3]&&i>u[n+1])return!1;return!0};for(let e of P){if(e.alpha<.01||!e.filled)continue;let{left:t,top:n,size:i}=bn(e);r.fillStyle=mn(ft,.62*e.alpha*(1-e.focus)),r.fillRect(t,n,i,i)}if(i>0)for(let e of P)e.alpha>.01&&yn(e,i*e.alpha*L.alpha,a,o,s);let p=[];if(e.regions){let e=F[0].alpha>.01&&F[1].alpha>.01,n=t=>{let n=(F[t].l+F[t].r)/2;return e?n<=(F[1-t].l+F[1-t].r)/2?`L`:`R`:n<z/2?`L`:`R`};F.forEach((e,i)=>{if(e.alpha<.01)return;let a=Math.round(e.l*V),o=Math.round(e.t*V),s=Math.round(e.r*V),u=Math.round(e.b*V);r.strokeStyle=mn(pt,.38*e.alpha),r.lineWidth=t,r.strokeRect(a+t/2,o+t/2,s-a-t,u-o-t),c>0&&p.push({text:`SECTOR ${n(i)}`,x:a,y:o-l-Math.round(4*V),alpha:e.alpha})})}for(let e of P){if(e.alpha<.01)continue;let{left:n,top:i,size:a}=bn(e),o=e.focus>.5?gt:mt;r.strokeStyle=mn(o,(.82+.18*e.focus)*e.alpha),r.lineWidth=t,r.strokeRect(n+t/2,i+t/2,a-t,a-t),d(n-t,i-t,n+a+t,i+a+t)}for(let e of p){let t=vn(e.text,e.x,e.y,-10,e.alpha,pt);d(e.x,e.y,e.x+t.w,e.y+t.h)}if(L.alpha>.01){let e=o,i=s,a=Math.round(L.x*V-e/2),u=Math.round(L.y*V-i/2),f=t;r.strokeStyle=mn(ht,.82*L.alpha),r.lineWidth=f,r.strokeRect(a+f/2,u+f/2,e-f,i-f);let p=Math.round(i*.24),m=u+Math.round(i/2)+f%2/2;if(r.beginPath(),r.moveTo(a-p,m),r.lineTo(a,m),r.moveTo(a+e,m),r.lineTo(a+e+p,m),r.stroke(),d(a-p,u,a+e+p,u+i),c>0){let t=L.locked?`LOCK`:`TARGET`,r=hn(t)+2*Math.round(wt*.55),i=a+e+Math.round(wt*.8);i+r>ie-n&&(i=a-Math.round(wt*.8)-r);let o=Math.max(n,u-Math.round(l*.75)),s=vn(t,i,o,L.tagAt,L.alpha,pt);d(i,o,i+s.w,o+s.h)}}if(e.status){let e=0;for(let t of P)t.mode===1&&t.alpha>.5&&(e+=1);let t=Math.round(Math.max(16,.028*Math.min(z,B))*V),n=vn(`TRACKING ${e} POINTS`,t,t,-10,1,pt);d(t,t,t+n.w,t+n.h),Nt.r=(t+n.w)/V,Nt.b=(t+n.h)/V}else Nt.r=0,Nt.b=0;if(c>0){let e=Math.round(wt*.45),t=Math.round(wt*.62);for(let n of P){if(!n.labelled||n.alpha<.01)continue;let i=`X ${lt(n.x)} Y ${lt(n.y)}`,a=_n(i,n.labelAt);if(a<=0)continue;let o=n.labelOut>=0?1-Y((X-n.labelOut)/.2,0,1):1,{left:s,top:c,size:l}=bn(n),u=hn(i),p=-1,m=0,h=0;for(let r=0;r<4&&p<0;r+=1){let i=(n.corner+r)%4,a=i===0||i===1?s+l+e:s-e-u,o=i===0||i===2?c-t:c+l+t;f(a-2,o-t,a+u+2,o+t)&&(p=i,m=a,h=o)}p<0||(n.corner=p,d(m-2,h-t,m+u+2,h+t),r.fillStyle=mn(pt,.86*n.alpha*o),gn(i,Math.round(m),Math.round(h),a,a<i.length))}}},Sn=()=>{D.material=w,o.setRenderTarget(c),o.render(O,A),o.setRenderTarget(null),D.material=T,S.uField.value=c.texture,o.render(O,A),xn()},Cn=e=>{Dt=0,Ot=!0;let t=kt?e-kt:0,n=Math.min(.05,kt?t/1e3:1/60);kt=e;let r=pn(n);Sn(),Ot=!1;let o=I.inside||Math.hypot(L.vx,L.vy)>.5;(r||o)&&At&&!i.hidden&&!jt?Dt=a.requestAnimationFrame(Cn):kt=0},wn=()=>{Dt||Ot||jt||At&&!i.hidden&&(Dt=a.requestAnimationFrame(Cn))},Tn=(t,n)=>{let r=e.getBoundingClientRect();if(t<r.left||t>r.right||n<r.top||n>r.bottom||r.width<=0)return null;let i=r.width/Math.max(1,e.clientWidth);return{x:(t-r.left)/i,y:(n-r.top)/i}},En=e=>{if(e.pointerType===`touch`)return;let t=Tn(e.clientX,e.clientY);t?(I.x=t.x,I.y=t.y,I.inside||(I.inside=!0,wn())):I.inside=!1},Dn=()=>{I.inside=!1},On=(e,t)=>{let n=q.current;pe||n.paused||W<=0||(on(Lt(t)*W+It(e)),L.scale=Math.max(L.scale,1.3),tn(e,t,8*at),wn())},kn=e=>{if(!q.current.interactive||pe)return;let t=Tn(e.clientX,e.clientY);t&&(I.inside||(I.x=t.x,I.y=t.y,I.tapUntil=X+3.2),On(t.x,t.y))};le.current=()=>{pe||(Ht(),_t=!0,vt=0,L.alpha=0,L.scale=1.6,L.locked=!1,L.tagAt=X,an(),Z=L.x*V,yt=L.y*V,St=bt-Ct,P.forEach((e,t)=>{e.mode=0,e.alpha=0,e.focus=0,e.focusGoal=0,e.labelled=!1,e.wait=.25+t/Math.max(1,P.length)*Ae*.8}),F.forEach(e=>{e.alpha=0}),wn())},ue.current=(e=.5,t=.5)=>{On(Y(e,0,1)*z,Y(t,0,1)*B)},de.current=()=>{cn(),sn(),pn(0),Sn(),wn()},cn(),sn(),_t?(St=bt-Ct,L.alpha=0,L.scale=1.6,L.tagAt=.3):L.alpha=1,pe&&(()=>{_t=!1,St=1e6;for(let e=0;e<300;e+=1)fn(1/60);for(let e of P)e.labelAt=-10,e.alpha=+(e.mode===1),e.scale=1;L.alpha=1,L.locked=!0,L.tagAt=-10,v.needsUpdate=!0})(),pn(0),Sn();let An=new ResizeObserver(()=>{let e=z,t=B;if(cn(),e>1&&t>1&&(e!==z||t!==B)){let n=z/e,r=B/t;L.x*=n,L.gx*=n,L.toX*=n,L.fromX*=n,L.y*=r,L.gy*=r,L.toY*=r,L.fromY*=r;for(let e of P)e.x*=n,e.y*=r}sn(),pn(0),Sn()});An.observe(e);let jn=new IntersectionObserver(e=>{At=e.some(e=>e.isIntersecting),At&&(_t&&(fe.current=!0),wn())});jn.observe(e);let Mn=()=>wn();return i.addEventListener(`visibilitychange`,Mn),i.addEventListener(`pointermove`,En,{passive:!0}),i.addEventListener(`click`,kn,{passive:!0}),i.documentElement.addEventListener(`pointerleave`,Dn),wn(),()=>{jt=!0,a.cancelAnimationFrame(Dt),An.disconnect(),jn.disconnect(),i.removeEventListener(`visibilitychange`,Mn),i.removeEventListener(`pointermove`,En),i.removeEventListener(`click`,kn),i.documentElement.removeEventListener(`pointerleave`,Dn),le.current=()=>{},ue.current=()=>{},de.current=()=>{},E.dispose(),T.dispose(),w.dispose(),c.dispose(),v.dispose(),o.dispose()}},[re,pe]),(0,ye.useEffect)(()=>{de.current()},[U,W,t,n,r,i,o,c,d,v,x,S,w,T,E,D,G,K,A,j,N,P,F,I,L,R,z,B]),(0,be.jsxs)(`div`,{ref:oe,className:a(`relative isolate h-full min-h-[240px] w-full overflow-hidden`,V),style:{background:t,...ie},children:[(0,be.jsx)(`canvas`,{ref:se,"aria-hidden":`true`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`}}),(0,be.jsx)(`canvas`,{ref:ce,"aria-hidden":`true`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`,pointerEvents:`none`}}),ae&&(0,be.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:ae})]})}),ft.displayName=`CircuitFlash`,ft.__docgenInfo={description:``,methods:[{name:`replay`,docblock:null,modifiers:[],params:[],returns:null},{name:`flash`,docblock:null,modifiers:[],params:[{name:`x`,optional:!0,type:{name:`number`}},{name:`y`,optional:!0,type:{name:`number`}}],returns:null}],displayName:`CircuitFlash`,props:{colors:{required:!1,tsType:{name:`tuple`,raw:`[string, string]`,elements:[{name:`string`},{name:`string`}]},description:``,defaultValue:{value:`["#96E4CB", "#88E7EA"]`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"#0A0A0A"`,computed:!1}},cellSize:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`9`,computed:!1}},cellAspect:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.33`,computed:!1}},shape:{required:!1,tsType:{name:`union`,raw:`"rect" | "square" | "dot" | "diamond"`,elements:[{name:`literal`,value:`"rect"`},{name:`literal`,value:`"square"`},{name:`literal`,value:`"dot"`},{name:`literal`,value:`"diamond"`}]},description:``,defaultValue:{value:`"rect"`,computed:!1}},coverage:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.66`,computed:!1}},scale:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},drift:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},brightness:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},twinkle:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},signals:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},traceLength:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`7`,computed:!1}},points:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`24`,computed:!1}},labels:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`6`,computed:!1}},rays:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},target:{required:!1,tsType:{name:`tuple`,raw:`[number, number]`,elements:[{name:`number`},{name:`number`}]},description:``,defaultValue:{value:`[0.62, 0.44]`,computed:!1}},focus:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},regions:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},status:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},grid:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},glow:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},grain:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},speed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},seed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},interactive:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},intro:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}var mt,ht,gt,_t,vt,Z,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt;function Gt(){return(Gt=t((()=>{mt=r(),O(),i(),ht=n(),gt=192,_t=96,vt=Math.PI*2,Z=(e,t,n)=>Math.min(n,Math.max(t,e)),yt=e=>{let t=Z(e,0,1);return t*t*t*(t*(t*6-15)+10)},bt=e=>{let t=(e+Math.PI)%vt;return t<0&&(t+=vt),t-Math.PI},xt=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},St=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,Ct=new A,wt=e=>{let t=e.trim().toLowerCase();if(!t||t===`transparent`||t===`none`||t===`auto`)return null;try{Ct.setStyle(t,``)}catch{return null}return[Ct.r,Ct.g,Ct.b]},Tt=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Et=e=>{let t=Math.floor(Math.abs(e))%0x7ffffffe+1;return()=>(t=t*16807%0x7fffffff,(t-1)/0x7ffffffe)},Dt={ficus:[{offset:0,length:.95,segments:6,curl:.16,droop:.05,depth:.12,spread:0},{offset:-.44,length:.74,segments:5,curl:-.1,droop:.06,depth:.55,spread:-.12},{offset:.42,length:.66,segments:5,curl:.2,droop:.04,depth:.95,spread:.1},{offset:.88,length:.52,segments:4,curl:-.14,droop:.07,depth:.35,spread:.2}],olive:[{offset:.02,length:1.15,segments:10,curl:.1,droop:.035,depth:.18,spread:0},{offset:-.36,length:.92,segments:8,curl:-.07,droop:.04,depth:.6,spread:-.1},{offset:.4,length:.86,segments:8,curl:.14,droop:.03,depth:1,spread:.12}],palm:[{offset:.04,length:1.28,segments:14,curl:.02,droop:.05,depth:.14,spread:0},{offset:-.5,length:1.05,segments:12,curl:-.02,droop:.06,depth:.6,spread:-.08},{offset:.56,length:1,segments:12,curl:.03,droop:.065,depth:.95,spread:.1}],fern:[{offset:0,length:1.1,segments:18,curl:.22,droop:.06,depth:.15,spread:0},{offset:-.42,length:.88,segments:15,curl:.12,droop:.07,depth:.55,spread:-.1},{offset:.45,length:.82,segments:14,curl:.3,droop:.06,depth:.95,spread:.12},{offset:.9,length:.62,segments:11,curl:.18,droop:.08,depth:.4,spread:.2}]},Ot={"top-right":{x:1,y:1,angle:-2.42},"top-left":{x:-1,y:1,angle:-.72},right:{x:1,y:.18,angle:Math.PI-.18},left:{x:-1,y:.18,angle:.18},"bottom-right":{x:1,y:-1,angle:2.42},"bottom-left":{x:-1,y:-1,angle:.72}},kt=(e,t,n,r,i,a)=>{let o=Et(a*7919+e.length*131+t.length*17),s=Ot[t]??Ot[`top-right`],c=s.x<0?-1:1,l=s.y<0?-1:1,u=Z(.5+.5*i,.25,1),d=.82+.18*Z(i,.3,1.6),f=s.x*(n/2+.05),p=s.y===1||s.y===-1?s.y*.56:s.y;return(Dt[e]??Dt.ficus).map((t,n)=>{let i=s.angle+Math.PI/2,a=t.spread*r,m={base:[f+Math.cos(i)*a*.6,p+Math.sin(i)*a*.6*(Math.abs(s.y)<1?1:.4)],angle:s.angle+t.offset*c*l,length:t.length*r*(.92+o()*.16),segments:t.segments,curl:t.curl*c*l,droop:t.droop,depth:t.depth,phase:o()*vt+n,thickness:e===`palm`?.0036:e===`fern`?.0028:.0042,leaves:[],bend:0,velocity:0,kick:0,kickAt:0},h=t.segments;for(let t=1;t<=h;t++){let n=t/h,i=t===h?[0]:[-1,1];for(let a of i)if(!(a!==0&&o()>u)){if(e===`ficus`){if(a!==0&&(t+ +(a>0))%2==0&&o()<.35)continue;m.leaves.push({at:t,side:a,length:(.13+o()*.08)*r*d*(a===0?1.12:1),width:.4+o()*.14,tilt:a===0?0:.62+o()*.45,droop:.22,flutter:o()*vt,rate:1.1+o()*1.1,kind:0})}else if(e===`olive`)m.leaves.push({at:t,side:a,length:(.095+o()*.05)*r*d,width:.15+o()*.06,tilt:a===0?0:.42+o()*.32,droop:.12,flutter:o()*vt,rate:1.6+o()*1.4,kind:0});else if(e===`fern`){let e=Math.sin(Math.PI*Z(n*.9+.08,0,1))**.85*(1-.35*n);m.leaves.push({at:t,side:a,length:(.03+.11*e)*r*d*(.92+o()*.16),width:.3+o()*.08,tilt:a===0?0:1.05+o()*.12,droop:.18,flutter:o()*vt,rate:1.6+o()*1.4,kind:0})}else{let e=Math.sin(Math.PI*Z(n*.94+.04,0,1))**.7;m.leaves.push({at:t,side:a,length:(.06+.2*e)*r*d*(.92+o()*.16),width:.11+o()*.04,tilt:a===0?0:.92+o()*.18,droop:.38,flutter:o()*vt,rate:1.8+o()*1.6,kind:0})}}}return m})},At=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,jt=`
attribute vec4 iLeaf;
attribute vec4 iShape;
uniform vec2 uHalf;
varying vec2 vLocal;
varying vec4 vShape;
varying float vLength;
void main() {
  float r = iLeaf.w * 0.5;
  float halfWidth = r * iShape.x;
  vec2 extent = vec2(r, halfWidth) + iShape.y * 2.4 + 0.003;
  vec2 local = position.xy * extent;
  float c = cos(iLeaf.z);
  float s = sin(iLeaf.z);
  vec2 world = iLeaf.xy + vec2(c * local.x - s * local.y, s * local.x + c * local.y);
  gl_Position = vec4(world / uHalf, 0.0, 1.0);
  vLocal = local;
  vShape = iShape;
  vLength = iLeaf.w;
}
`,Mt=`
varying vec2 vLocal;
varying vec4 vShape;
varying float vLength;

float sdLeaf(vec2 p, float len, float ratio) {
  float r = len * 0.5;
  float w = max(r * ratio, 1e-4);
  float R = (r * r + w * w) / (2.0 * w);
  float d = R - w;
  vec2 q = abs(p);
  return max(length(vec2(q.x, q.y + d)) - R, q.x - r);
}

void main() {
  float sd = sdLeaf(vLocal, vLength, vShape.x);
  float occ = 1.0 - smoothstep(-vShape.y, vShape.y, sd);
  gl_FragColor = vec4(occ * vShape.z);
}
`,Nt=`
attribute vec4 iStem;
attribute vec4 iStemShape;
uniform vec2 uHalf;
varying vec2 vWorld;
varying vec4 vSegment;
varying vec4 vShape;
void main() {
  vec2 a = iStem.xy;
  vec2 b = iStem.zw;
  vec2 axis = b - a;
  float len = max(length(axis), 1e-5);
  vec2 dir = axis / len;
  vec2 perp = vec2(-dir.y, dir.x);
  float pad = iStemShape.x + iStemShape.y * 2.4 + 0.003;
  vec2 center = (a + b) * 0.5;
  vec2 world = center + dir * position.x * (len * 0.5 + pad) + perp * position.y * pad;
  gl_Position = vec4(world / uHalf, 0.0, 1.0);
  vWorld = world;
  vSegment = iStem;
  vShape = iStemShape;
}
`,Pt=`
varying vec2 vWorld;
varying vec4 vSegment;
varying vec4 vShape;
void main() {
  vec2 pa = vWorld - vSegment.xy;
  vec2 ba = vSegment.zw - vSegment.xy;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
  float sd = length(pa - ba * h) - vShape.x;
  float occ = 1.0 - smoothstep(-vShape.y, vShape.y, sd);
  gl_FragColor = vec4(occ * vShape.z);
}
`,Ft=`
uniform vec2 uHalf;
uniform vec4 uWindow;
uniform float uWindowAngle;
uniform float uWindowOn;

float windowMask(vec2 p, out float falloff) {
  falloff = 1.0;
  if (uWindowOn < 0.5) return 1.0;
  vec2 d = p - uWindow.xy;
  if (uWindowOn > 1.5) {
    vec2 e = d / vec2(uWindow.z * 1.35, uWindow.z);
    float r = length(e);
    falloff = mix(0.55, 1.0, 1.0 - smoothstep(0.0, 1.0, r));
    return 1.0 - smoothstep(0.35, 1.0, r);
  }
  float c = cos(uWindowAngle);
  float s = sin(uWindowAngle);
  vec2 r = vec2(c * d.x + s * d.y, -s * d.x + c * d.y);
  float size = uWindow.z;
  float soft = uWindow.w;
  float halfLen = size * 1.3;
  float persp = 1.0 + 0.3 * clamp(r.x / halfLen, -1.0, 1.0);
  float y = r.y / persp;
  float halfW = size * 0.5;
  float across = smoothstep(-halfW - soft, -halfW + soft, y) * (1.0 - smoothstep(halfW - soft, halfW + soft, y));
  float along = smoothstep(-halfLen - soft * 2.0, -halfLen + soft * 2.0, r.x) * (1.0 - smoothstep(halfLen - soft * 2.0, halfLen + soft * 2.0, r.x));
  float bar = size * 0.016;
  float mullion = 1.0 - (1.0 - smoothstep(bar, bar + soft * 0.8, abs(y))) * 0.94;
  float transom = 1.0 - (1.0 - smoothstep(bar, bar + soft * 0.8, abs(r.x + halfLen * 0.28))) * 0.9;
  falloff = mix(0.5, 1.0, 1.0 - smoothstep(-halfLen, halfLen, r.x)) * mix(0.8, 1.0, 1.0 - smoothstep(0.0, halfW, abs(y)));
  return across * along * mullion * transom;
}
`,It=`
uniform sampler2D uMask;
uniform vec3 uBackground;
uniform vec3 uShadowTint;
uniform float uSun;
uniform float uStrength;
uniform float uGrain;
uniform float uTime;
varying vec2 vUv;
${Ft}
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec2 p = (vUv * 2.0 - 1.0) * uHalf;
  float shade = texture2D(uMask, vUv).r;
  float falloff;
  float win = windowMask(p, falloff);
  float lit = win * (1.0 - shade);
  float amount = clamp((1.0 - lit) * uSun * uStrength, 0.0, 1.0);
  vec3 color = uBackground * (1.0 - amount * (1.0 - uShadowTint));
  float n = hash(gl_FragCoord.xy + fract(uTime * 17.0) * 911.0) - 0.5;
  float mask = smoothstep(0.0, 0.05, amount);
  color += n * uGrain * 0.09 * mask;
  color += (hash(gl_FragCoord.xy * 1.7) - 0.5) / 255.0 * mask;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`,Lt=`
uniform sampler2D uMask;
uniform vec3 uLightColor;
uniform vec3 uShadowColor;
uniform float uSun;
uniform float uIntensity;
varying vec2 vUv;
${Ft}
void main() {
  vec2 p = (vUv * 2.0 - 1.0) * uHalf;
  float shade = texture2D(uMask, vUv).r;
  float falloff;
  float win = windowMask(p, falloff);
  vec3 light = uLightColor * (1.0 - shade) + uShadowColor * shade * 0.08;
  vec3 emission = light * win * falloff * uSun * uIntensity;
  gl_FragColor = vec4(emission, 1.0);
}
`,Rt=`
uniform sampler2D uSource;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 tap(vec2 d) { return texture2D(uSource, vUv + d * uTexel).rgb; }
void main() {
  vec3 a = tap(vec2(-2.0, 2.0));
  vec3 b = tap(vec2(0.0, 2.0));
  vec3 c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0));
  vec3 e = tap(vec2(0.0, 0.0));
  vec3 f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0));
  vec3 h = tap(vec2(0.0, -2.0));
  vec3 i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0));
  vec3 k = tap(vec2(1.0, 1.0));
  vec3 l = tap(vec2(-1.0, -1.0));
  vec3 m = tap(vec2(1.0, -1.0));
  vec3 color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(color, 1.0);
}
`,zt=`
uniform sampler2D uSource;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 tap(vec2 d) { return texture2D(uSource, vUv + d * uTexel).rgb; }
void main() {
  vec3 color = tap(vec2(0.0)) * 4.0
    + (tap(vec2(-1.0, 0.0)) + tap(vec2(1.0, 0.0)) + tap(vec2(0.0, -1.0)) + tap(vec2(0.0, 1.0))) * 2.0
    + tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
  gl_FragColor = vec4(color / 16.0, 1.0);
}
`,Bt=`
uniform sampler2D uEmission;
uniform sampler2D uBloom;
uniform vec3 uBackground;
uniform vec2 uResolution;
uniform float uBloomStrength;
uniform float uGrain;
uniform float uTime;
varying vec2 vUv;
vec3 neutral(vec3 color) {
  const float start = 0.76;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < start) return color;
  const float d = 1.0 - start;
  float next = 1.0 - d * d / (peak + d - start);
  color *= next / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - next) + 1.0);
  return mix(color, vec3(next), g);
}
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  vec2 c = vUv - 0.5;
  vec2 shift = c * 1.4 / uResolution.y;
  vec3 emission;
  emission.r = texture2D(uEmission, vUv + shift).r;
  emission.g = texture2D(uEmission, vUv).g;
  emission.b = texture2D(uEmission, vUv - shift).b;
  emission += texture2D(uBloom, vUv).rgb * uBloomStrength;
  vec3 light = neutral(max(emission, 0.0));
  light = pow(light, vec3(1.0 / 2.2));
  vec3 color = 1.0 - (1.0 - uBackground) * (1.0 - light);
  float l = max(light.r, max(light.g, light.b));
  float mask = smoothstep(0.0, 0.04, l);
  float n = hash(gl_FragCoord.xy + fract(uTime * 17.0) * 911.0) - 0.5;
  color += n * uGrain * 0.1 * mask;
  color += (hash(gl_FragCoord.xy * 1.7) - 0.5) / 255.0 * mask;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`,Vt=null,Ht=e=>{if(!e||/^rgba?\(/i.test(e)||(Vt||=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),!Vt)||(Vt.fillStyle=`#010203`,Vt.fillStyle=e,String(Vt.fillStyle)===`#010203`&&e.trim().toLowerCase()!==`#010203`))return e;Vt.clearRect(0,0,1,1),Vt.fillRect(0,0,1,1);let t=Vt.getImageData(0,0,1,1).data;return t[3]===255?`rgb(${t[0]}, ${t[1]}, ${t[2]})`:`rgba(${t[0]}, ${t[1]}, ${t[2]}, ${Math.round(t[3]/255*1e3)/1e3})`},Ut=(e,t,n)=>{let r=e.ownerDocument,i=r.defaultView??window,a=r.createElement(`canvas`);a.setAttribute(`aria-hidden`,`true`),a.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block`;let o;try{o=new ne({canvas:a,alpha:!1,antialias:!1,powerPreference:`high-performance`})}catch{return null}t.appendChild(a),o.autoClear=!1;let s=new c(-1,1,1,-1,-1,1),d=new E(2,2),h=new f,y=new M(d);y.frustumCulled=!1,h.add(y);let b=new u(1,.5),S=new x;S.index=d.index,S.setAttribute(`position`,d.getAttribute(`position`));let C=new Float32Array(768),w=new Float32Array(768),ee=new N(C,4),T=new N(w,4);ee.setUsage(D),T.setUsage(D),S.setAttribute(`iLeaf`,ee),S.setAttribute(`iShape`,T),S.instanceCount=0;let O=new x;O.index=d.index,O.setAttribute(`position`,d.getAttribute(`position`));let k=new Float32Array(384),A=new Float32Array(384),P=new N(k,4),F=new N(A,4);P.setUsage(D),F.setUsage(D),O.setAttribute(`iStem`,P),O.setAttribute(`iStemShape`,F),O.instanceCount=0;let I={transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,depthTest:!1,depthWrite:!1},L=new p({uniforms:{uHalf:{value:b}},vertexShader:jt,fragmentShader:Mt,...I}),R=new p({uniforms:{uHalf:{value:b}},vertexShader:Nt,fragmentShader:Pt,...I}),z=new f,re=new M(S,L),B=new M(O,R);re.frustumCulled=!1,B.frustumCulled=!1,z.add(B),z.add(re);let V={uHalf:{value:b},uWindow:{value:new v(0,0,.6,.03)},uWindowAngle:{value:0},uWindowOn:{value:0}},ie=new g(1,1,1),ae=new g(.8,.78,.88),H=new g(.6,.5,1.2),oe=new g(.2,.15,.45),se=e=>new l(1,1,{type:e?j:_,format:te,depthBuffer:!1,stencilBuffer:!1,minFilter:m,magFilter:m,generateMipmaps:!1}),ce=se(!1),le=se(!0),ue=Array.from({length:5},()=>se(!0)),de=new p({uniforms:{...V,uMask:{value:ce.texture},uBackground:{value:ie},uShadowTint:{value:ae},uSun:{value:1},uStrength:{value:1},uGrain:{value:0},uTime:{value:0}},vertexShader:At,fragmentShader:It,depthTest:!1,depthWrite:!1}),fe=new p({uniforms:{...V,uMask:{value:ce.texture},uLightColor:{value:H},uShadowColor:{value:oe},uSun:{value:1},uIntensity:{value:1}},vertexShader:At,fragmentShader:Lt,depthTest:!1,depthWrite:!1}),pe=new p({uniforms:{uSource:{value:null},uTexel:{value:new u}},vertexShader:At,fragmentShader:Rt,depthTest:!1,depthWrite:!1}),U=new p({uniforms:{uSource:{value:null},uTexel:{value:new u}},vertexShader:At,fragmentShader:zt,blending:2,transparent:!0,depthTest:!1,depthWrite:!1}),W=new p({uniforms:{uEmission:{value:le.texture},uBloom:{value:ue[0].texture},uBackground:{value:ie},uResolution:{value:new u(1,1)},uBloomStrength:{value:.5},uGrain:{value:0},uTime:{value:0}},vertexShader:At,fragmentShader:Bt,depthTest:!1,depthWrite:!1}),G=0,K=0,q=1,me=!1,J=[],he=``,ge={x:0,y:0},_e=!0,ve=[1,1,1],ye=``,be=-10,xe=0,Se=0,Ce=0,we={x:0,y:0},Te=null,Ee=-1,De=!1,Oe=0,ke=0,Ae=!1,je=!1,Me=!1,Ne=()=>performance.now()/1e3,Pe=()=>{let t=n.current,r=Math.round(e.clientWidth),a=Math.round(e.clientHeight);if(r<2||a<2)return me=!1,!1;let s=Math.min(i.devicePixelRatio||1,Math.max(t.dpr,.5));if(me&&r===G&&a===K&&s===q)return!1;me=!0,G=r,K=a,q=s,o.setPixelRatio(q),o.setSize(G,K,!1),ce.setSize(G,K),le.setSize(G,K);let c=G,l=K;for(let e of ue)c=Math.max(1,Math.round(c/2)),l=Math.max(1,Math.round(l/2)),e.setSize(c,l);return b.set(G/K/2,.5),W.uniforms.uResolution.value.set(G,K),he=``,!0},Fe=()=>{let t=e.parentElement;for(;t;){let e=Ht(i.getComputedStyle(t).backgroundColor).match(/rgba?\(([^)]+)\)/);if(e){let t=e[1].split(`,`).map(e=>Number.parseFloat(e));if(t.length<4||t[3]>.05)return[t[0]/255,t[1]/255,t[2]/255]}t=t.parentElement}let n=Ht(i.getComputedStyle(e).color).match(/rgba?\(([^)]+)\)/);if(n){let e=n[1].split(`,`).map(e=>Number.parseFloat(e));return e[0]+e[1]+e[2]>382?[.04,.04,.04]:[1,1,1]}return[1,1,1]},Ie=()=>{ve=wt(n.current.backgroundColor)??Fe()},Y=()=>{let e=n.current,t=[ve.join(`,`),e.lightColor,e.shadowColor].join(`|`);if(t===ye)return;ye=t,_e=.2126*ve[0]+.7152*ve[1]+.0722*ve[2]>.5,ie.set(ve[0],ve[1],ve[2]);let r=wt(e.shadowColor)??(_e?[.71,.69,.82]:[.24,.18,.5]),i=wt(e.lightColor)??(_e?[1,.96,.9]:[.56,.49,1]);ae.set(r[0],r[1],r[2]),H.set(Tt(i[0]),Tt(i[1]),Tt(i[2])),oe.set(Tt(r[0]),Tt(r[1]),Tt(r[2]))},Le=()=>Z(G/K/1.5,.48,1),Re=()=>{let e=n.current,t=G/K,r=[e.plant,e.placement,e.scale,e.density,e.seed,t.toFixed(3)].join(`|`);if(r===he)return;he=r,J=kt(e.plant,e.placement,t,Z(e.scale,.3,2.5)*Le(),Z(e.density,.2,1.6),Math.round(e.seed));let i=0;ge.x=0,ge.y=0;for(let e of J){let t=e.length;ge.x+=(e.base[0]+Math.cos(e.angle)*e.length*.55)*t,ge.y+=(e.base[1]+Math.sin(e.angle)*e.length*.55)*t,i+=t}i>0&&(ge.x/=i,ge.y/=i)},ze=()=>{je||Me||!Ae||Oe||(Oe=requestAnimationFrame(Ke))},Be=(e=1)=>{if(n.current.reduced)return;let t=Z(e,0,3),r=Ne();J.forEach((e,n)=>{e.kick=Math.min(e.kick+t*(.75+.2*Math.sin(n*2.3)),2.2),e.kickAt=r+.05+.09*n+e.depth*.08}),Ce=Math.min(Ce+.6*t,1.5),ze()},Ve=()=>{Ee=-1,De=!1,ze()},He=(e,t)=>.55*Math.sin(.71*e+t)+.3*Math.sin(1.37*e+t*2.1)+.15*Math.sin(2.93*e+t*.7),Ue=(e,t,r)=>{let i=n.current,a=t?0:Z(i.wind,0,2),o=Z(i.softness,0,3),s=Z(i.depth,0,1.5),c=.55+.45*Math.sin(Se*.21)*Math.sin(Se*.13+1.1),l=0,u=0;for(let n of J){let d=-Math.sin(n.angle),f=Math.cos(n.angle),p=we.x*d+we.y*f,m=a*He(Se,n.phase)*c*.16+p*.3;n.kick>0&&Ne()>=n.kickAt&&!t&&(n.velocity+=n.kick*(n.angle>-Math.PI/2&&n.angle<Math.PI/2?1:-1)*.55,n.kick=0);let h=vt/(1.5+n.depth*.9+n.length*.4);if(t)n.bend=0,n.velocity=0;else{let t=Math.max(1,Math.ceil(e*120)),r=e/t;for(let e=0;e<t;e++)n.velocity+=(h*h*(m-n.bend)-.6*h*n.velocity)*r,n.bend+=n.velocity*r}let g=n.depth*s,_=(.0016+.028*g*g+.004*g)*(.3+o*.7)*r,v=Z(.98-.36*g,.3,1),y=n.length/n.segments,b=n.base[0],x=n.base[1],S=n.angle,ee=[[b,x,S]];for(let e=1;e<=n.segments;e++){let r=e/n.segments,o=r**1.4;S+=n.curl/n.segments*2,S+=bt(-Math.PI/2-S)*n.droop*.5;let s=S+n.bend*o*.9+(t?0:.012*a*Math.sin(3.1*Se+e+n.phase)),c=b+Math.cos(s)*y,l=x+Math.sin(s)*y;u<_t&&(k.set([b,x,c,l],u*4),A.set([n.thickness*(1.25-r*.8)*Z(i.scale,.3,2.5)*Le(),_,v,0],u*4),u++),b=c,x=l,ee.push([b,x,s])}for(let e of n.leaves){if(l>=gt)break;let n=ee[Math.min(e.at,ee.length-1)],r=t?0:Math.sin(Se*e.rate+e.flutter)*(.05+.22*Math.abs(m)*6)*a,i=n[2]+(e.side===0?e.tilt+r*.6:e.side*(e.tilt+r));i+=bt(-Math.PI/2-i)*e.droop*.35;let o=e.length*.55,s=n[0]+Math.cos(i)*o,c=n[1]+Math.sin(i)*o;C.set([s,c,i,e.length],l*4),w.set([e.width,_,v,e.kind],l*4),l++}}S.instanceCount=l,O.instanceCount=u,ee.needsUpdate=!0,T.needsUpdate=!0,P.needsUpdate=!0,F.needsUpdate=!0},We=e=>{let t=n.current,r=t.window,i=r===`on`||r===`auto`&&!_e;V.uWindowOn.value=i?1:_e?0:2;let a=Ot[t.placement]??Ot[`top-right`],o=G/K,s=Z(t.windowSize,.2,2)*Le()*(i?1:1.25),c=o*.5-s*.35;V.uWindow.value.set(Z(ge.x*.68,-Math.max(c,0),Math.max(c,0)),Z(ge.y*.62,-.32,.32),s,(.018+.03*Z(t.softness,0,3))*e),V.uWindowAngle.value=Z(t.windowAngle,-90,90)*Math.PI*a.x*(a.y<0?-1:1)/180},Ge=e=>{let t=n.current;if(o.setRenderTarget(ce),o.setClearColor(0,0),o.clear(),o.render(z,s),_e){de.uniforms.uSun.value=e,de.uniforms.uStrength.value=Z(t.shadowStrength,0,1.5),de.uniforms.uGrain.value=Z(t.grain,0,1),de.uniforms.uTime.value=xe,y.material=de,o.setRenderTarget(null),o.render(h,s);return}fe.uniforms.uSun.value=e,fe.uniforms.uIntensity.value=Z(t.intensity,0,4),y.material=fe,o.setRenderTarget(le),o.render(h,s);let r=Z(t.bloom,0,2);if(r>0){y.material=pe;let e=le;for(let t of ue)pe.uniforms.uSource.value=e.texture,pe.uniforms.uTexel.value.set(1/e.width,1/e.height),o.setRenderTarget(t),o.render(h,s),e=t;y.material=U;for(let e=ue.length-1;e>0;e--){let t=ue[e];U.uniforms.uSource.value=t.texture,U.uniforms.uTexel.value.set(1/t.width,1/t.height),o.setRenderTarget(ue[e-1]),o.render(h,s)}}W.uniforms.uBloomStrength.value=r*.6,W.uniforms.uGrain.value=Z(t.grain,0,1),W.uniforms.uTime.value=xe,y.material=W,o.setRenderTarget(null),o.render(h,s)};function Ke(e){if(Oe=0,je||Me||!me&&(Pe(),!me))return;let t=n.current,r=ke&&e-ke<100?Math.min(Math.max((e-ke)/1e3,0),.05):1/60;ke=e;let i=Ne(),a=t.reduced;Pe(),i-be>1.2&&(be=i,Ie()),Y(),Re();let o=!t.paused&&!a;o&&(xe+=r,Se+=r*Z(t.windSpeed,0,4)*(1+.8*Math.min(Math.hypot(we.x,we.y),1.5)+Ce));let s=Math.exp(-r/1.3);we.x*=s,we.y*=s,Ce*=Math.exp(-r/1.6),Ce<.001&&(Ce=0),Ee<0&&(Ee=i,De=a||!t.intro);let c=1;De||(c=yt((i-Ee)/2.4),c>=1&&(De=!0));let l=a?0:Z(t.clouds,0,1),u=l>0?yt((Math.sin(xe*.037+1.3)*Math.sin(xe*.023)-.25)/.45):0,d=c*(1-.6*l*u),f=(1+1.6*l*u)*(1+2.6*(1-c));Ue(r,a,f),We(1+.8*l*u+1.5*(1-c)),Ge(d);let p=Math.abs(we.x)+Math.abs(we.y)>.001||Ce>0||J.some(e=>Math.abs(e.velocity)>1e-4||Math.abs(e.bend)>1e-4||e.kick>0);(o||!De||p)&&ze()}let qe=t=>{let r=n.current;if(!r.breeze||r.reduced)return;let i=e.getBoundingClientRect(),a=t.clientX-i.left,o=t.clientY-i.top,s=performance.now();if(Te){let e=Math.max((s-Te.t)/1e3,1/240),t=1/Math.max(K,1),n=(a-Te.x)*t/e,r=-(o-Te.y)*t/e,i=Z(e/.12,0,1)*.35;we.x+=(Z(n,-4,4)-we.x)*i,we.y+=(Z(r,-4,4)-we.y)*i;let c=Math.hypot(we.x,we.y);c>2&&(we.x*=2/c,we.y*=2/c)}Te={x:a,y:o,t:s},ze()},Je=()=>{Te=null},X=e=>{if(!n.current.breeze||!e.isPrimary||e.button>0)return;let t=e.target;t instanceof Element&&t.closest(`a,button,input,textarea,select,label,[role=button]`)||Be(.9)};e.addEventListener(`pointermove`,qe),e.addEventListener(`pointerleave`,Je),e.addEventListener(`pointerdown`,X);let Ye=new ResizeObserver(()=>{Pe()&&ze()});Ye.observe(e);let Xe=typeof IntersectionObserver>`u`?null:new IntersectionObserver(([e])=>{Ae=e.isIntersecting,Ae?(ke=0,ze()):(Oe&&cancelAnimationFrame(Oe),Oe=0)},{rootMargin:`80px`});Xe?Xe.observe(e):Ae=!0;let Ze=e=>{e.preventDefault(),Me=!0,Oe&&cancelAnimationFrame(Oe),Oe=0},Qe=()=>{Me=!1,ye=``,ze()};return a.addEventListener(`webglcontextlost`,Ze),a.addEventListener(`webglcontextrestored`,Qe),Pe(),Ie(),Y(),ze(),{sync:()=>{Pe(),Ie(),ze()},gust:Be,replay:Ve,destroy:()=>{je=!0,Oe&&cancelAnimationFrame(Oe),Xe?.disconnect(),Ye.disconnect(),e.removeEventListener(`pointermove`,qe),e.removeEventListener(`pointerleave`,Je),e.removeEventListener(`pointerdown`,X),a.removeEventListener(`webglcontextlost`,Ze),a.removeEventListener(`webglcontextrestored`,Qe),ce.dispose(),le.dispose(),ue.forEach(e=>e.dispose()),[L,R,de,fe,pe,U,W].forEach(e=>e.dispose()),S.dispose(),O.dispose(),d.dispose(),o.dispose(),o.getContext().isContextLost()||o.forceContextLoss(),a.remove()}}},Wt=(0,mt.forwardRef)(function({plant:e=`ficus`,placement:t=`top-right`,scale:n=1,density:r=1,depth:i=.7,softness:o=1,shadowStrength:s=1,lightColor:c=`auto`,shadowColor:l=`auto`,backgroundColor:u=`transparent`,window:d=`auto`,windowAngle:f=28,windowSize:p=.52,intensity:m=.9,bloom:h=.6,wind:g=.6,windSpeed:_=1,clouds:v=.25,breeze:y=!0,grain:b=.25,seed:x=1,intro:S=!0,paused:C=!1,dpr:w=2,children:ee,className:T,style:te},E){let D=(0,mt.useRef)(null),O=(0,mt.useRef)(null),k=(0,mt.useRef)(null),ne={plant:e,placement:t,scale:n,density:r,depth:i,softness:o,shadowStrength:s,lightColor:c,shadowColor:l,backgroundColor:u,window:d,windowAngle:f,windowSize:p,intensity:m,bloom:h,wind:g,windSpeed:_,clouds:v,breeze:y,grain:b,seed:x,intro:S,paused:C,dpr:w,reduced:(0,mt.useSyncExternalStore)(xt,St,()=>!1)},A=(0,mt.useRef)(ne);(0,mt.useEffect)(()=>{A.current=ne,k.current?.sync()}),(0,mt.useEffect)(()=>{let e=D.current,t=O.current;if(!e||!t)return;let n=Ut(e,t,A);return k.current=n,()=>{n?.destroy(),k.current=null}},[]),(0,mt.useImperativeHandle)(E,()=>({gust:e=>k.current?.gust(e),replay:()=>k.current?.replay()}),[]);let j=u.trim().toLowerCase(),M=j===`transparent`||j===``;return(0,ht.jsxs)(`div`,{ref:D,className:a(`relative isolate h-full min-h-[320px] w-full overflow-hidden`,T),style:{backgroundColor:M?void 0:u,...te},children:[(0,ht.jsx)(`div`,{ref:O,"aria-hidden":`true`,style:{position:`absolute`,inset:0,zIndex:0}}),ee?(0,ht.jsx)(`div`,{style:{position:`relative`,zIndex:1,height:`100%`},children:ee}):null]})}),Wt.displayName=`DappledLight`,Wt.__docgenInfo={description:``,methods:[{name:`gust`,docblock:null,modifiers:[],params:[{name:`strength`,optional:!0,type:{name:`number`}}],returns:null},{name:`replay`,docblock:null,modifiers:[],params:[],returns:null}],displayName:`DappledLight`,props:{plant:{required:!1,tsType:{name:`union`,raw:`"ficus" | "olive" | "palm" | "fern"`,elements:[{name:`literal`,value:`"ficus"`},{name:`literal`,value:`"olive"`},{name:`literal`,value:`"palm"`},{name:`literal`,value:`"fern"`}]},description:``,defaultValue:{value:`"ficus"`,computed:!1}},placement:{required:!1,tsType:{name:`union`,raw:`"top-right" | "top-left" | "right" | "left" | "bottom-right" | "bottom-left"`,elements:[{name:`literal`,value:`"top-right"`},{name:`literal`,value:`"top-left"`},{name:`literal`,value:`"right"`},{name:`literal`,value:`"left"`},{name:`literal`,value:`"bottom-right"`},{name:`literal`,value:`"bottom-left"`}]},description:``,defaultValue:{value:`"top-right"`,computed:!1}},scale:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},density:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},depth:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.7`,computed:!1}},softness:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},shadowStrength:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},lightColor:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"auto"`,computed:!1}},shadowColor:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"auto"`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"transparent"`,computed:!1}},window:{required:!1,tsType:{name:`union`,raw:`"auto" | "on" | "off"`,elements:[{name:`literal`,value:`"auto"`},{name:`literal`,value:`"on"`},{name:`literal`,value:`"off"`}]},description:``,defaultValue:{value:`"auto"`,computed:!1}},windowAngle:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`28`,computed:!1}},windowSize:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.52`,computed:!1}},intensity:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.9`,computed:!1}},bloom:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.6`,computed:!1}},wind:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.6`,computed:!1}},windSpeed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},clouds:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.25`,computed:!1}},breeze:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},grain:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.25`,computed:!1}},seed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},intro:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`2`,computed:!1}},children:{required:!1,tsType:{name:`ReactNode`},description:``},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``}}}})))()}var Kt,qt,Jt,Yt,Xt,Zt,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,Q,$,un,dn,fn,pn,mn,hn,gn,_n;function vn(){return(vn=t((()=>{Kt=r(),O(),i(),qt=n(),Jt=[`#5227FF`,`#B19EEF`],Yt=16e4,Xt=3.2,Zt=12,Qt=1.25,$t=256,en=7,tn=.14,nn={noise:0,wave:1,rings:2,spiral:3},rn={circle:0,ring:1,square:2,diamond:3},an={depth:0,height:1,position:2,random:3},on=`
precision highp float;
precision highp int;

uniform vec2 uResolution;
uniform vec2 uView;
uniform vec2 uBleed;
uniform vec2 uOrigin;
uniform int uCol0;
uniform int uRow0;
uniform int uCols;
uniform float uSpacing;
uniform float uSize;
uniform float uJump;
uniform float uPhase;
uniform float uDrift;
uniform int uPattern;
uniform float uFrequency;
uniform float uTurbulence;
uniform vec2 uDirection;
uniform float uArms;
uniform float uShrink;
uniform float uDepth;
uniform float uStagger;
uniform vec2 uRot;
uniform vec2 uTilt;
uniform float uDistance;
uniform float uFar;
uniform int uColorBy;
uniform vec3 uLabA;
uniform vec3 uLabB;
uniform float uGlow;
uniform float uSoftness;
uniform float uOpacity;
uniform float uFade;
uniform float uMaxPoint;
uniform sampler2D uField;
uniform vec4 uFieldRect;
uniform float uFieldOn;

out vec3 vColor;
out float vAlpha;
out float vRadius;
out float vSpan;
out float vSoft;
out float vHalo;

const float TAU = 6.28318530718;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float ga = hash(i) * TAU;
  float gb = hash(i + vec2(1.0, 0.0)) * TAU;
  float gc = hash(i + vec2(0.0, 1.0)) * TAU;
  float gd = hash(i + vec2(1.0, 1.0)) * TAU;
  float a = dot(vec2(cos(ga), sin(ga)), f);
  float b = dot(vec2(cos(gb), sin(gb)), f - vec2(1.0, 0.0));
  float c = dot(vec2(cos(gc), sin(gc)), f - vec2(0.0, 1.0));
  float d = dot(vec2(cos(gd), sin(gd)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 labToLinear(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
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
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}

float field(vec2 q) {
  if (uPattern == 0) {
    vec2 p = q * uFrequency - uDirection * uDrift;
    vec2 r = mat2(0.8, -0.6, 0.6, 0.8) * p * 2.31 + vec2(17.3, 5.1);
    return 0.5 + 0.95 * noise(p) + uTurbulence * 0.6 * noise(r);
  }
  float base;
  if (uPattern == 1) {
    base = -dot(q, uDirection) * uFrequency;
  } else if (uPattern == 2) {
    base = -length(q) * uFrequency;
  } else {
    base = -length(q) * uFrequency + uArms * atan(q.y, q.x + 1e-4) / TAU;
  }
  return base + uTurbulence * 0.8 * noise(q * 0.09 - uDirection * uDrift);
}

void cull() {
  vColor = vec3(0.0);
  vAlpha = 0.0;
  vRadius = 0.0;
  vSpan = 1.0;
  vSoft = 1.0;
  vHalo = 0.0;
  gl_PointSize = 1.0;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}

void main() {
  int id = gl_InstanceID;
  vec2 cell = vec2(float(uCol0 + id % uCols), float(uRow0 + id / uCols));
  cell.x += uStagger * 0.5 * mod(cell.y, 2.0);
  vec2 lattice = cell * uSpacing;
  vec2 plane = vec2(uRot.x * lattice.x - uRot.y * lattice.y, uRot.y * lattice.x + uRot.x * lattice.y);
  float depth = uDistance + plane.y * uTilt.y;
  if (depth < uDistance * 0.12 || depth > uFar) {
    cull();
    return;
  }
  float scale = uDistance / depth;
  vec2 base = uOrigin + vec2(plane.x, -plane.y * uTilt.x) * scale;
  float reach = ((uJump * 0.95 + 1.2) * uSpacing + uSize * (2.0 + 4.0 * uGlow + 2.0 * uSoftness)) * scale + 4.0;
  if (base.x < -reach || base.x > uResolution.x + reach || base.y < -reach || base.y > uResolution.y + reach) {
    cull();
    return;
  }

  float wave = 0.0;
  if (uFieldOn > 0.001) {
    vec2 at = (plane - uFieldRect.xy) * uFieldRect.zw;
    if (at.x > 0.0 && at.y > 0.0 && at.x < 1.0 && at.y < 1.0) wave = clamp(texture(uField, at).r * uFieldOn, -2.0, 2.0);
  }
  float e = 1.0 - exp(-2.6 * max(wave, 0.0));
  float dip = 1.0 - exp(-2.2 * max(-wave, 0.0));

  vec2 q = plane / uSpacing;
  float turn = (uPhase + field(q) + 0.05 * wave) * TAU;
  float s = sin(turn);
  float c = cos(turn);
  float lift = (uJump * 0.5 * s + 0.85 * wave) * uSpacing;
  vec2 screen = base - vec2(0.0, lift * scale);
  float front = 0.5 + 0.5 * c;
  float radius = uSize * scale * mix(mix(1.0, front, uShrink), 1.2, e) * (1.0 - 0.55 * dip);
  float alpha = mix(mix(1.0 - uDepth, 1.0, front), 1.0, e) * (1.0 - 0.45 * dip) * uOpacity;
  float gap = uSpacing * scale;
  alpha *= smoothstep(3.2, 14.0, gap) * (1.0 - smoothstep(uFar * 0.6, uFar, depth));

  vec2 uv = (screen - uBleed) / uView;
  float edge = length((uv - 0.5) * 2.0);
  alpha *= mix(1.0, 1.0 - smoothstep(0.3, 1.32, edge), uFade);

  float tone;
  if (uColorBy == 0) {
    tone = front;
  } else if (uColorBy == 1) {
    tone = 0.5 + 0.5 * s;
  } else if (uColorBy == 2) {
    tone = clamp(0.5 + dot(uv - 0.5, vec2(0.86, -0.5)), 0.0, 1.0);
  } else {
    tone = hash(cell * 1.37 + 11.0);
  }
  tone = mix(tone, 1.0, 0.85 * e);

  float halo = uGlow * radius * 2.2;
  float soft = 1.0 + uSoftness * radius * 1.2;
  if (radius < 0.6) {
    alpha *= (radius / 0.6) * (radius / 0.6);
    radius = 0.6;
  }
  float span = 2.0 * (radius + max(halo, soft)) + 2.0;
  if (span > uMaxPoint) {
    float k = uMaxPoint / span;
    radius *= k;
    halo *= k;
    soft = max(soft * k, 1.0);
    span = uMaxPoint;
  }
  if (alpha < 0.003) {
    cull();
    return;
  }

  vColor = encode(labToLinear(mix(uLabA, uLabB, tone)));
  vAlpha = min(alpha, 1.0);
  vRadius = radius;
  vSpan = span;
  vSoft = soft;
  vHalo = halo;
  gl_PointSize = span;
  gl_Position = vec4(screen.x / uResolution.x * 2.0 - 1.0, 1.0 - screen.y / uResolution.y * 2.0, 0.0, 1.0);
}
`,sn=`
precision highp float;
precision highp int;

uniform int uShape;
uniform vec2 uRot;
uniform float uGlow;

in vec3 vColor;
in float vAlpha;
in float vRadius;
in float vSpan;
in float vSoft;
in float vHalo;

out vec4 fragColor;

void main() {
  vec2 p = (gl_PointCoord - 0.5) * vSpan;
  vec2 l = vec2(uRot.x * p.x - uRot.y * p.y, uRot.y * p.x + uRot.x * p.y);
  float r = vRadius;
  float d;
  if (uShape == 1) {
    d = abs(length(p) - r * 0.8) - max(r * 0.2, 0.6);
  } else if (uShape == 2) {
    vec2 b = abs(l) - vec2(r * 0.84);
    d = length(max(b, 0.0)) + min(max(b.x, b.y), 0.0) - r * 0.06;
  } else if (uShape == 3) {
    d = (abs(l.x) + abs(l.y)) * 0.70710678 - r * 0.9;
  } else {
    d = length(p) - r;
  }
  float core = clamp(0.5 - d / vSoft, 0.0, 1.0);
  float halo = 0.0;
  if (vHalo > 0.0) {
    float o = max(d, 0.0) / vHalo;
    halo = exp(-o * o * 3.0) * uGlow * 0.45;
  }
  float a = max(core, halo) * vAlpha;
  if (a < 0.002) discard;
  fragColor = vec4(vColor * a, a);
}
`,cn=`
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ln=`
precision highp float;
precision highp int;

uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uCells;
uniform float uDt;
uniform float uSpeed2;
uniform float uDamp;
uniform float uRelax;
uniform int uCount;
uniform vec4 uStrokeA[${Zt}];
uniform vec4 uStrokeB[${Zt}];

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec4 here = texture(uState, vUv);
  float left = texture(uState, vUv - vec2(uTexel.x, 0.0)).r;
  float right = texture(uState, vUv + vec2(uTexel.x, 0.0)).r;
  float down = texture(uState, vUv - vec2(0.0, uTexel.y)).r;
  float up = texture(uState, vUv + vec2(0.0, uTexel.y)).r;
  float laplace = left + right + down + up - 4.0 * here.r;
  float velocity = here.g + (uSpeed2 * laplace - uDamp * here.g) * uDt;
  vec2 cell = vUv * uCells;
  float kick = 0.0;
  for (int i = 0; i < ${Zt}; i++) {
    if (i >= uCount) break;
    vec4 a = uStrokeA[i];
    vec4 b = uStrokeB[i];
    vec2 offset = cell - a.xy;
    vec2 path = a.zw - a.xy;
    float t = clamp(dot(offset, path) / max(dot(path, path), 1e-4), 0.0, 1.0);
    vec2 apart = offset - path * t;
    kick += b.x * exp(-dot(apart, apart) / (b.y * b.y));
  }
  float height = (here.r + velocity * uDt) * exp(-uRelax * uDt) + kick;
  vec2 edge = min(vUv, 1.0 - vUv) * uCells;
  float keep = smoothstep(0.0, 5.0, min(edge.x, edge.y));
  fragColor = vec4(height * keep, velocity * keep, 0.0, 1.0);
}
`,Q=(e,t,n)=>Math.min(n,Math.max(t,e)),$=(e,t)=>Number.isFinite(e)?e:t,un=e=>{let t=Q(e,0,1);return t*t*(3-2*t)},dn=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,fn=([e,t,n])=>{let r=dn(e),i=dn(t),a=dn(n),o=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),s=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*o+.793617785*s-.0040720468*c,1.9779984951*o-2.428592205*s+.4505937099*c,.0259040371*o+.7827717662*s-.808675766*c]},pn=e=>{let t=e;return!!t&&typeof t.closest==`function`&&!!t.closest(`a,button,input,textarea,select,label,summary,[role=button],[contenteditable=true]`)},mn=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},hn=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,gn=(e,t)=>{let n=e.ownerDocument,r=n.defaultView??window,i=n.createElement(`canvas`);i.setAttribute(`aria-hidden`,`true`),i.style.cssText=`position:absolute;display:block;pointer-events:none`,e.prepend(i);let a;try{a=new ne({canvas:i,alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`})}catch{return i.remove(),null}if(!a.capabilities.isWebGL2)return a.dispose(),i.remove(),null;a.setClearColor(0,0);let s=a.getContext(),d=s.getParameter(s.ALIASED_POINT_SIZE_RANGE),h=d&&d.length>1?Math.max(16,d[1]):64,_=n.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),b=new Map,ee=(e,t)=>{let n=b.get(e);if(n)return n;if(!_)return t;_.fillStyle=`#010203`,_.fillStyle=e;let r=t;if(String(_.fillStyle)!==`#010203`||e.trim().toLowerCase()===`#010203`){_.clearRect(0,0,1,1),_.fillRect(0,0,1,1);let e=_.getImageData(0,0,1,1).data;r=[e[0]/255,e[1]/255,e[2]/255]}return b.size>32&&b.clear(),b.set(e,r),r},D=new C(new Float32Array(4),1,1,te,w);D.needsUpdate=!0;let O=a.extensions.has(`EXT_color_buffer_float`)||a.extensions.has(`EXT_color_buffer_half_float`)?j:null,k={uResolution:{value:new u(1,1)},uView:{value:new u(1,1)},uBleed:{value:new u},uOrigin:{value:new u},uCol0:{value:0},uRow0:{value:0},uCols:{value:1},uSpacing:{value:20},uSize:{value:5},uJump:{value:3},uPhase:{value:0},uDrift:{value:0},uPattern:{value:0},uFrequency:{value:.1},uTurbulence:{value:.2},uDirection:{value:new u(1,0)},uArms:{value:2},uShrink:{value:1},uDepth:{value:.4},uStagger:{value:0},uRot:{value:new u(1,0)},uTilt:{value:new u(1,0)},uDistance:{value:1e3},uFar:{value:1e30},uColorBy:{value:0},uLabA:{value:new g},uLabB:{value:new g},uGlow:{value:0},uSoftness:{value:0},uOpacity:{value:1},uFade:{value:0},uMaxPoint:{value:h},uField:{value:D},uFieldRect:{value:new v(0,0,1,1)},uFieldOn:{value:0},uShape:{value:0}},A=new p({glslVersion:y,uniforms:k,vertexShader:on,fragmentShader:sn,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendEquationAlpha:104,blendSrc:201,blendDst:201,blendSrcAlpha:201,blendDstAlpha:201}),N=new x;N.setAttribute(`position`,new T(new Float32Array(3),3)),N.instanceCount=0,N.boundingSphere=new P(new g,1e9);let F=new o(N,A);F.frustumCulled=!1;let I=new f;I.add(F);let L=new c(-1,1,1,-1,0,1),R=Array.from({length:Zt},()=>new v),z=Array.from({length:Zt},()=>new v),re={uState:{value:D},uTexel:{value:new u(1,1)},uCells:{value:new u(1,1)},uDt:{value:0},uSpeed2:{value:64},uDamp:{value:.75},uRelax:{value:.35},uCount:{value:0},uStrokeA:{value:R},uStrokeB:{value:z}},B=new p({glslVersion:y,uniforms:re,vertexShader:cn,fragmentShader:ln,depthTest:!1,depthWrite:!1,blending:0}),V=new E(2,2),ie=new M(V,B);ie.frustumCulled=!1;let ae=new f;ae.add(ie);let H=!1,oe=!1,se=!0,ce=0,le=0,ue=1,de=1,fe=1,pe=0,U=0,W=0,G=null,K=null,q=null,me=null,J=null,he={u:0,v:0,width:1,height:1,cell:1},ge=``,_e=-1/0,ve=!0,ye=[],be=[],xe=()=>r.performance.now()/1e3,Se=()=>{let e=t.current;return se&&!n.hidden&&!e.paused&&!e.reduced},Ce=()=>Math.min(r.devicePixelRatio||1,2)*Q($(t.current.quality,1),.25,1),we=()=>{let e=t.current,n=Q($(e.size,5),.25,80),r=1+2.2*Q($(e.glow,0),0,1)+1.2*Q($(e.softness,0),0,1),i=Q($(e.tilt,0),0,80)*Math.PI/180,a=1;if(i>.01){let t=Q($(e.perspective,1.2),.3,6)*Math.max(ue,de),n=de*.5*(1-Q($(e.centerY,0),-1.5,1.5)),r=-(n*t)/(t*Math.cos(i)+n*Math.sin(i));a=t/Math.max(t+r*Math.sin(i),t*.12)}return Math.round(Q(n*r*1.45*a+3,4,160))},Te=()=>{let e=t.current,n=fe,r=i.width,a=i.height,o=Q($(e.spacing,20),4,240)*n,s=Q($(e.size,5),.25,80)*n,c=Q($(e.jump,3),0,10),l=Q($(e.tilt,0),0,80)*Math.PI/180,u=Math.cos(l),d=Math.sin(l),f=$(e.rotation,0)*Math.PI/180,p=Math.cos(f),m=Math.sin(f),h=Q($(e.perspective,1.2),.3,6)*Math.max(ue,de)*n,g=pe*n,_=g+ue*n*.5*(1+Q($(e.centerX,0),-1.5,1.5)),v=g+de*n*.5*(1+Q($(e.centerY,0),-1.5,1.5)),y=o*(c*.95+.6)+s*3,b=o*2+s*4,x,S,C,w,ee=1e30;if(d<.01)x=-_-b,S=r-_+b,C=-(a-v)-y-b,w=v+y+b;else{let e=a-v+b;C=-(e*h)/(h*u+e*d);let t=v+y+b,i=(o*h/(Xt*n)-h)/d,s=h*u-t*d;s>h*.002&&(i=Math.min(i,t*h/s));let c=Math.max(_,r-_)+b,l=(Math.abs(p)+Math.abs(m))**2;for(let e=0;e<32&&!(2*(c*(h+i*d)/h)*(i-C)/(o*o)*l<=Yt);e++)i=C+(i-C)*.85;ee=h+i*d;let f=c*ee/h;x=-f,S=f,w=i}let T=1/0,te=-1/0,E=1/0,D=-1/0;for(let[e,t]of[[x,C],[S,C],[x,w],[S,w]]){let n=(p*e+m*t)/o,r=(-m*e+p*t)/o;T=Math.min(T,n),te=Math.max(te,n),E=Math.min(E,r),D=Math.max(D,r)}let O=Math.floor(T)-1,k=Math.floor(E)-1,ne=Math.max(1,Math.ceil(te)-O+2),A=Math.max(1,Math.ceil(D)-k+2);return{ratio:n,spacing:o,size:s,jump:c,cosT:u,sinT:d,cosR:p,sinR:m,distance:h,pad:g,ox:_,oy:v,far:ee,col0:O,row0:k,cols:ne,count:Math.min(ne*A,Yt),uMin:x,uMax:S,vMin:C,vMax:w}},Ee=()=>{J?.read.dispose(),J?.write.dispose(),J=null,ge=``},De=()=>{if(!J)return;let e=a.getRenderTarget();for(let e of[J.read,J.write])a.setRenderTarget(e),a.clear(!0,!1,!1);a.setRenderTarget(e)},Oe=e=>{if(!O)return;let t=e.spacing*Qt,n=Math.round(Q(Math.ceil((e.uMax-e.uMin)/t),16,$t)),r=Math.round(Q(Math.ceil((e.vMax-e.vMin)/t),16,$t)),i=`${n}x${r}|${e.uMin.toFixed(0)},${e.vMin.toFixed(0)},${e.uMax.toFixed(0)},${e.vMax.toFixed(0)}`;if(!(i===ge&&J)){if(!J||J.columns!==n||J.rows!==r){Ee();let e={type:O,format:te,minFilter:m,magFilter:m,wrapS:S,wrapT:S,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};J={read:new l(n,r,e),write:new l(n,r,e),columns:n,rows:r}}ge=i,he={u:e.uMin,v:e.vMin,width:e.uMax-e.uMin,height:e.vMax-e.vMin,cell:(e.uMax-e.uMin)/n},De(),_e=-1/0,ve=!0}},ke=e=>{if(!J||!O||e<=0)return;let n=t.current,r=he.width/J.columns;if(ye.length=0,K&&q&&Le()){let t=1-Math.exp(-e/.035),i=q.x+(K.x-q.x)*t,a=q.y+(K.y-q.y)*t,o=Math.hypot(i-q.x,a-q.y)/r;if(o>1e-4){let t=o/e,r=1.3,s=.6*Q($(n.wake,1),0,3)*Q(t/14,.35,1.6)*t/(2*r);s>1e-4&&(ye.push({x0:q.x,y0:q.y,x1:i,y1:a,rate:s,radius:r}),_e=xe())}q.x=i,q.y=a}for(let t=be.length-1;t>=0;t--){let n=be[t],r=n.age;if(n.age+=e,r>=tn){be.splice(t,1);continue}let i=Math.min((r+n.age)/2,tn),a=n.amount*(Math.PI/(2*tn))*Math.sin(Math.PI*i/tn);ye.length<Zt&&ye.push({x0:n.x,y0:n.y,x1:n.x,y1:n.y,rate:a,radius:2}),_e=xe()}if(xe()-_e>en){ve||=(De(),!0);return}ve=!1;let i=Q($(n.rippleSpeed,10),1,40)/Qt,o=Math.min(6,Math.max(1,Math.ceil(i*e/.45))),s=e/o,c=he.width/J.columns,l=he.height/J.rows,u=Math.min(ye.length,Zt);for(let e=0;e<u;e++){let t=ye[e];R[e].set((t.x0-he.u)/c,(t.y0-he.v)/l,(t.x1-he.u)/c,(t.y1-he.v)/l),z[e].set(t.rate*s,t.radius,0,0)}re.uTexel.value.set(1/J.columns,1/J.rows),re.uCells.value.set(J.columns,J.rows),re.uSpeed2.value=i*i,re.uDt.value=s,re.uCount.value=u;let d=a.getRenderTarget();for(let e=0;e<o;e++){re.uState.value=J.read.texture,a.setRenderTarget(J.write),a.render(ae,L);let e=J.read;J.read=J.write,J.write=e}a.setRenderTarget(d)},Ae=()=>J?1-un((xe()-_e-5)/2):0,je=()=>{if(H||oe)return;let e=t.current,n=Te();G=n,k.uResolution.value.set(i.width,i.height),k.uView.value.set(ue*n.ratio,de*n.ratio),k.uBleed.value.set(n.pad,n.pad),k.uOrigin.value.set(n.ox,n.oy),k.uCol0.value=n.col0,k.uRow0.value=n.row0,k.uCols.value=n.cols,k.uSpacing.value=n.spacing,k.uSize.value=n.size,k.uJump.value=n.jump,k.uPhase.value=U,k.uDrift.value=W,k.uPattern.value=nn[e.pattern]??0,k.uFrequency.value=Q($(e.frequency,.1),0,2),k.uTurbulence.value=Q($(e.turbulence,.2),0,2);let r=$(e.direction,0)*Math.PI/180;k.uDirection.value.set(Math.cos(r),Math.sin(r)),k.uArms.value=Math.round(Q($(e.arms,2),1,12)),k.uShrink.value=Q($(e.shrink,1),0,1),k.uDepth.value=Q($(e.depth,.4),0,1),k.uStagger.value=+!!e.stagger,k.uRot.value.set(n.cosR,n.sinR),k.uTilt.value.set(n.cosT,n.sinT),k.uDistance.value=n.distance,k.uFar.value=n.far,k.uColorBy.value=an[e.colorBy]??0;let o=fn(ee(e.colors?.[0]??Jt[0],[.32,.15,1])),s=fn(ee(e.colors?.[1]??Jt[1],[1,.62,.99]));k.uLabA.value.set(o[0],o[1],o[2]),k.uLabB.value.set(s[0],s[1],s[2]),k.uGlow.value=Q($(e.glow,0),0,1),k.uSoftness.value=Q($(e.softness,0),0,1),k.uOpacity.value=Q($(e.opacity,1),0,1),k.uFade.value=Q($(e.fade,0),0,1),k.uShape.value=rn[e.shape]??0,Oe(n);let c=Ae();k.uFieldOn.value=c,k.uField.value=c>0&&J?J.read.texture:D,k.uFieldRect.value.set(he.u,he.v,1/he.width,1/he.height),N.instanceCount=n.count,a.render(I,L)},Me=e=>{let n=t.current;U+=e*Q($(n.speed,.25),-4,4),W+=e*Q($(n.drift,.08),-4,4),ke(e)};function Ne(e){if(ce=0,H||oe)return;let t=le?Math.min(.05,Math.max(0,(e-le)/1e3)):1/60;le=e,Me(t),je(),Se()&&(ce=r.requestAnimationFrame(Ne))}function Pe(){H||oe||ce||!Se()||(le=0,ce=r.requestAnimationFrame(Ne))}let Fe=()=>{if(H)return;let t=e.getBoundingClientRect();ue=Math.max(1,e.clientWidth||t.width),de=Math.max(1,e.clientHeight||t.height),fe=Ce(),pe=we(),i.style.left=`${-pe}px`,i.style.top=`${-pe}px`,i.style.width=`${ue+pe*2}px`,i.style.height=`${de+pe*2}px`,a.setPixelRatio(fe),a.setSize(ue+pe*2,de+pe*2,!1),je(),Pe()},Ie=(e,t)=>{let n=G;if(!n)return null;let r=n.ratio,i=(e+pe)*r-n.ox,a=n.oy-(t+pe)*r;if(n.sinT<.01)return{u:i/r,v:a/r};let o=n.distance*n.cosT-a*n.sinT;if(o<=n.distance*.02)return null;let s=a*n.distance/o;return{u:i*(n.distance+s*n.sinT)/n.distance/r,v:s/r}},Y=(t,n)=>{let r=e.getBoundingClientRect();return r.width<=0||r.height<=0?null:{x:(t-r.left)*(ue/r.width),y:(n-r.top)*(de/r.height)}},Le=()=>{let e=t.current;return e.interactive&&!e.reduced&&!e.paused&&!H&&!oe},Re=(e,n)=>{let r=t.current;if(!Le()||Q($(r.wake,1),0,3)<=0||!O||!G){K=null;return}let i=Y(e,n),a=i?Ie(i.x,i.y):null;if(!a){K=null;return}let o=G.ratio;K={x:a.u*o,y:a.v*o},q||={x:K.x,y:K.y},Pe()},ze=()=>{K=null,q=null},Be=(e,t,n)=>{if(!Le()||n<=0||!O||!G)return;let r=Ie(e,t);if(!r)return;let i=G.ratio;be.length>=4&&be.shift(),be.push({x:r.u*i,y:r.v*i,age:0,amount:4*Q(n,0,3)}),_e=xe(),Pe()},Ve=e=>{e.pointerType!==`touch`&&Re(e.clientX,e.clientY)},He=e=>{if(e.pointerType===`touch`||e.button!==0||pn(e.target))return;let n=Y(e.clientX,e.clientY);n&&Be(n.x,n.y,$(t.current.splash,1))},Ue=e=>{e.pointerType!==`touch`&&ze()},We=e=>{let t=e.changedTouches[0];t&&(me={id:t.identifier,x:t.clientX,y:t.clientY,t:xe()},ze(),Re(t.clientX,t.clientY))},Ge=e=>{let t=Array.from(e.touches).find(e=>!me||e.identifier===me.id)??e.touches[0];t&&Re(t.clientX,t.clientY)},Ke=e=>{let n=me;if(me=null,ze(),!n||pn(e.target))return;let r=Array.from(e.changedTouches).find(e=>e.identifier===n.id);if(!r||Math.hypot(r.clientX-n.x,r.clientY-n.y)>10||xe()-n.t>.5)return;let i=Y(r.clientX,r.clientY);i&&Be(i.x,i.y,$(t.current.splash,1))},qe=()=>{me=null,ze()},Je=()=>{le=0,n.hidden||Pe()},X=e=>{e.preventDefault(),oe=!0,r.cancelAnimationFrame(ce),ce=0},Ye=()=>{oe=!1,J=null,ge=``,Fe()};e.addEventListener(`pointermove`,Ve),e.addEventListener(`pointerdown`,He),e.addEventListener(`pointerleave`,Ue),e.addEventListener(`touchstart`,We,{passive:!0}),e.addEventListener(`touchmove`,Ge,{passive:!0}),e.addEventListener(`touchend`,Ke,{passive:!0}),e.addEventListener(`touchcancel`,qe,{passive:!0}),n.addEventListener(`visibilitychange`,Je),i.addEventListener(`webglcontextlost`,X),i.addEventListener(`webglcontextrestored`,Ye);let Xe=new ResizeObserver(Fe);Xe.observe(e);let Ze=new IntersectionObserver(e=>{se=e.some(e=>e.isIntersecting),le=0,se&&Pe()},{rootMargin:`80px`});return Ze.observe(e),Fe(),{sync:()=>{H||oe||(Math.abs(Ce()-fe)>.001||Math.abs(we()-pe)>1?Fe():(ce||je(),Pe()))},splash:(e=.5,n=.5)=>{let r=t.current;Be(Q(e,0,1)*ue,Q(n,0,1)*de,Q($(r.splash,1),0,3)||1)},destroy:()=>{H=!0,r.cancelAnimationFrame(ce),ce=0,e.removeEventListener(`pointermove`,Ve),e.removeEventListener(`pointerdown`,He),e.removeEventListener(`pointerleave`,Ue),e.removeEventListener(`touchstart`,We),e.removeEventListener(`touchmove`,Ge),e.removeEventListener(`touchend`,Ke),e.removeEventListener(`touchcancel`,qe),n.removeEventListener(`visibilitychange`,Je),i.removeEventListener(`webglcontextlost`,X),i.removeEventListener(`webglcontextrestored`,Ye),Xe.disconnect(),Ze.disconnect(),Ee(),N.dispose(),A.dispose(),V.dispose(),B.dispose(),D.dispose(),a.dispose(),a.forceContextLoss(),i.remove()}}},_n=(0,Kt.forwardRef)(function({colors:e=Jt,backgroundColor:t=`#0a0a0a`,pattern:n=`noise`,spacing:r=20,size:i=4,jump:o=3,speed:s=.25,frequency:c=.08,turbulence:l=.25,drift:u=.06,direction:d=0,arms:f=2,shrink:p=1,depth:m=.5,shape:h=`circle`,stagger:g=!1,rotation:_=0,tilt:v=0,perspective:y=1.2,centerX:b=0,centerY:x=0,colorBy:S=`depth`,glow:C=0,softness:w=0,opacity:ee=1,fade:T=0,interactive:te=!0,wake:E=1,splash:D=1,rippleSpeed:O=10,paused:k=!1,quality:ne=1,className:A,style:j,children:M},N){let P=(0,Kt.useRef)(null),F=(0,Kt.useRef)(null),I={colors:e,pattern:n,spacing:r,size:i,jump:o,speed:s,frequency:c,turbulence:l,drift:u,direction:d,arms:f,shrink:p,depth:m,shape:h,stagger:g,rotation:_,tilt:v,perspective:y,centerX:b,centerY:x,colorBy:S,glow:C,softness:w,opacity:ee,fade:T,interactive:te,wake:E,splash:D,rippleSpeed:O,paused:k,quality:ne,reduced:(0,Kt.useSyncExternalStore)(mn,hn,()=>!1)},L=(0,Kt.useRef)(I);return(0,Kt.useEffect)(()=>{L.current=I,F.current?.sync()}),(0,Kt.useEffect)(()=>{let e=P.current;if(!e)return;let t=gn(e,L);return F.current=t,()=>{t?.destroy(),F.current=null}},[]),(0,Kt.useImperativeHandle)(N,()=>({splash:(e,t)=>F.current?.splash(e,t)}),[]),(0,qt.jsx)(`div`,{ref:P,className:a(`relative isolate h-full min-h-[240px] w-full overflow-hidden`,A),style:{backgroundColor:t,...j},children:M&&(0,qt.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:M})})}),_n.displayName=`DottedWaves`,_n.__docgenInfo={description:``,methods:[{name:`splash`,docblock:null,modifiers:[],params:[{name:`x`,optional:!0,type:{name:`number`}},{name:`y`,optional:!0,type:{name:`number`}}],returns:null}],displayName:`DottedWaves`,props:{colors:{required:!1,tsType:{name:`tuple`,raw:`[string, string]`,elements:[{name:`string`},{name:`string`}]},description:``,defaultValue:{value:`["#5227FF", "#B19EEF"]`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"#0a0a0a"`,computed:!1}},pattern:{required:!1,tsType:{name:`union`,raw:`"noise" | "wave" | "rings" | "spiral"`,elements:[{name:`literal`,value:`"noise"`},{name:`literal`,value:`"wave"`},{name:`literal`,value:`"rings"`},{name:`literal`,value:`"spiral"`}]},description:``,defaultValue:{value:`"noise"`,computed:!1}},spacing:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`20`,computed:!1}},size:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`4`,computed:!1}},jump:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`3`,computed:!1}},speed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.25`,computed:!1}},frequency:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.08`,computed:!1}},turbulence:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.25`,computed:!1}},drift:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.06`,computed:!1}},direction:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},arms:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`2`,computed:!1}},shrink:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},depth:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0.5`,computed:!1}},shape:{required:!1,tsType:{name:`union`,raw:`"circle" | "ring" | "square" | "diamond"`,elements:[{name:`literal`,value:`"circle"`},{name:`literal`,value:`"ring"`},{name:`literal`,value:`"square"`},{name:`literal`,value:`"diamond"`}]},description:``,defaultValue:{value:`"circle"`,computed:!1}},stagger:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},rotation:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},tilt:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},perspective:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1.2`,computed:!1}},centerX:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},centerY:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},colorBy:{required:!1,tsType:{name:`union`,raw:`"depth" | "height" | "position" | "random"`,elements:[{name:`literal`,value:`"depth"`},{name:`literal`,value:`"height"`},{name:`literal`,value:`"position"`},{name:`literal`,value:`"random"`}]},description:``,defaultValue:{value:`"depth"`,computed:!1}},glow:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},softness:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},opacity:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},fade:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`0`,computed:!1}},interactive:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},wake:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},splash:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},rippleSpeed:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`10`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}},quality:{required:!1,tsType:{name:`number`},description:``,defaultValue:{value:`1`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},style:{required:!1,tsType:{name:`CSSProperties`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}var yn,bn,xn;function Sn(){return(Sn=t((()=>{yn=r(),O(),i(),bn=n(),xn=({width:e=`100%`,height:t=`100%`,speed:n=.3,color:r=`#5227FF`,columnCount:i=64,stretch:o=.25,trailLength:s=50,rotationSpeed:l=1,rotation:d=90,intensity:m=1,thickness:h=.25,enableRotation:_=!1,transparent:v=!0,quality:y=`medium`,maxFPS:b=120,pauseWhenOffscreen:x=!0,className:S,children:C})=>{let w=(0,yn.useRef)(null),ee=(0,yn.useRef)(0),T=(0,yn.useRef)(0),te=(0,yn.useRef)(0),D=(0,yn.useRef)(!0);(0,yn.useEffect)(()=>{if(!w.current)return;let e=w.current,t=(e=>{let t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return t?{r:parseInt(t[1],16)/255,g:parseInt(t[2],16)/255,b:parseInt(t[3],16)/255}:{r:.33,g:.95,b:.43}})(r),a=e.getBoundingClientRect(),S=a.width,C=a.height,O={low:{pixelRatio:1,antialias:!1},medium:{pixelRatio:Math.min(window.devicePixelRatio,2),antialias:!0},high:{pixelRatio:Math.min(window.devicePixelRatio,3),antialias:!0}}[y],k=new ne({antialias:O.antialias,alpha:!0,powerPreference:`high-performance`,stencil:!1,depth:!1});k.setClearColor(0,0);let A=O.pixelRatio;k.setSize(S,C,!1),k.setPixelRatio(A),k.domElement.style.width=`100%`,k.domElement.style.height=`100%`,k.domElement.style.display=`block`,e.appendChild(k.domElement);let j=new f,N=new c(-1,1,1,-1,0,1),P=S*A,F=C*A,I={iTime:{value:0},iResolution:{value:new u(P,F)},uColor:{value:new g(t.r,t.g,t.b)},uColumnCount:{value:i},uStretch:{value:o},uTrailLength:{value:s},uRotationSpeed:{value:l},uRotation:{value:d*Math.PI/180},uIntensity:{value:m},uThickness:{value:h},uEnableRotation:{value:+!!_},uTransparent:{value:+!!v}},L=new p({uniforms:I,vertexShader:`
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float iTime;
      uniform vec2 iResolution;
      uniform vec3 uColor;
      uniform float uColumnCount;
      uniform float uStretch;
      uniform float uTrailLength;
      uniform float uRotationSpeed;
      uniform float uRotation;
      uniform float uIntensity;
      uniform float uThickness;
      uniform float uEnableRotation;
      uniform float uTransparent;

      const float TWO_PI = 6.28318530718;
      const float HALF_PI = 1.57079632679;

      mat2 createRotationMatrix(float angle) {
        float cosA = cos(angle);
        float sinA = sin(angle);
        return mat2(cosA, sinA, -sinA, cosA);
      }

      void main() {
        vec2 coord = (gl_FragCoord.xy - 0.5 * iResolution.xy) / iResolution.y;

        float distanceFromCenter = length(coord * 0.2);

        if (uEnableRotation > 0.5) {
          float rotationAngle = distanceFromCenter + fract(iTime * 0.025 * uRotationSpeed) * TWO_PI;
          coord *= createRotationMatrix(rotationAngle);
        } else if (abs(uRotation) > 0.001) {
          float rotationAngle = distanceFromCenter + uRotation;
          coord *= createRotationMatrix(rotationAngle);
        } else {
          coord *= createRotationMatrix(distanceFromCenter);
        }

        coord.x *= uColumnCount;
        float columnFraction = fract(coord.x);
        float columnIndex = floor(coord.x);

        float animTime = iTime * 0.4;

        coord.y *= uStretch;

        float randomOffset = sin(columnIndex * 215.4);

        float speedVariation = cos(columnIndex * 33.1) * 0.3 + 0.7;

        float dynamicTrail = mix(uTrailLength * 1.5, uTrailLength * 0.5, speedVariation);

        float verticalPos = fract(coord.y + animTime * speedVariation + randomOffset) * dynamicTrail;

        verticalPos = 1.0 / verticalPos;

        verticalPos = smoothstep(0.0, 1.0, verticalPos * verticalPos);

        verticalPos = sin(verticalPos * HALF_PI * 2.0) * (speedVariation * 5.0);

        float horizontalFade = sin(columnFraction * HALF_PI * 2.0);
        horizontalFade = pow(horizontalFade, 1.0 / max(uThickness, 0.1));
        verticalPos *= horizontalFade * horizontalFade;

        vec3 finalColor = uColor * verticalPos * uIntensity;

        if (uTransparent > 0.5) {
          float alpha = max(max(finalColor.r, finalColor.g), finalColor.b);
          gl_FragColor = vec4(finalColor, alpha);
        } else {
          gl_FragColor = vec4(finalColor, 1.0);
        }
      }
    `,transparent:!0,blending:2,depthTest:!1,depthWrite:!1}),R=new E(2,2),z=new M(R,L);j.add(z);let re=null;x&&(re=new IntersectionObserver(e=>{D.current=e[0].isIntersecting},{threshold:0}),re.observe(e)),T.current=performance.now(),te.current=performance.now();let B=()=>{if(ee.current=requestAnimationFrame(B),x&&!D.current)return;let e=performance.now(),t=1e3/b;if(e-te.current<t)return;te.current=e;let r=(e-T.current)/1e3;I.iTime.value=r*n,k.render(j,N)};B();let V=()=>{let t=e.getBoundingClientRect(),n=t.width,r=t.height;k.setSize(n,r,!1);let i=n*A,a=r*A;I.iResolution.value.set(i,a)};window.addEventListener(`resize`,V);let ie=new ResizeObserver(()=>V());return ie.observe(e),()=>{window.removeEventListener(`resize`,V),ie.disconnect(),re&&re.disconnect(),cancelAnimationFrame(ee.current),j.remove(z),R.dispose(),L.dispose(),k.dispose(),k.domElement&&k.domElement.parentNode===e&&e.removeChild(k.domElement)}},[n,r,i,o,s,l,d,m,h,_,v,y,b,x]);let O=typeof e==`number`?`${e}px`:e,k=typeof t==`number`?`${t}px`:t;return(0,bn.jsxs)(`div`,{className:a(`relative overflow-hidden`,S),style:{width:O,height:k},children:[(0,bn.jsx)(`div`,{ref:w,className:`absolute inset-0`}),C&&(0,bn.jsx)(`div`,{className:`relative z-10 w-full h-full pointer-events-none`,children:C})]})},xn.displayName=`LightDroplets`,xn.__docgenInfo={description:``,methods:[],displayName:`LightDroplets`,props:{width:{defaultValue:{value:`"100%"`,computed:!1},required:!1},height:{defaultValue:{value:`"100%"`,computed:!1},required:!1},speed:{defaultValue:{value:`0.3`,computed:!1},required:!1},color:{defaultValue:{value:`"#5227FF"`,computed:!1},required:!1},columnCount:{defaultValue:{value:`64`,computed:!1},required:!1},stretch:{defaultValue:{value:`0.25`,computed:!1},required:!1},trailLength:{defaultValue:{value:`50.0`,computed:!1},required:!1},rotationSpeed:{defaultValue:{value:`1.0`,computed:!1},required:!1},rotation:{defaultValue:{value:`90`,computed:!1},required:!1},intensity:{defaultValue:{value:`1.0`,computed:!1},required:!1},thickness:{defaultValue:{value:`0.25`,computed:!1},required:!1},enableRotation:{defaultValue:{value:`false`,computed:!1},required:!1},transparent:{defaultValue:{value:`true`,computed:!1},required:!1},quality:{defaultValue:{value:`"medium"`,computed:!1},required:!1},maxFPS:{defaultValue:{value:`120`,computed:!1},required:!1},pauseWhenOffscreen:{defaultValue:{value:`true`,computed:!1},required:!1}}}})))()}var Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn;function Nn(){return(Nn=t((()=>{Cn=e(r(),1),F(),O(),i(),wn=n(),Tn=`
varying vec2 vPlane;

void main() {
  vPlane = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,En=`
precision highp float;

varying vec2 vPlane;

uniform vec2 uCanvas;
uniform float uClock;
uniform float uColumn;
uniform float uScatter;
uniform float uWaveFreq;
uniform float uWaveAmp;
uniform float uTrail;
uniform float uAmbient;
uniform vec3 uInk;
uniform vec3 uHot;
uniform float uDownward;
uniform float uGain;
uniform float uGamma;
uniform float uVignette;
uniform float uOpacity;
uniform vec3 uBackdrop;
uniform float uBackdropAlpha;
uniform vec2 uPointer;
uniform float uCursorGlow;
uniform float uCursorReach;

void main() {
  vec2 pixel = vPlane * uCanvas;
  float lane = floor(pixel.x / max(uColumn, 1.0));

  float seed = lane * uScatter;
  float drift = fract(tan(seed) + sin(uWaveFreq * seed) * uWaveAmp);
  float pace = 1.0 + floor(fract(tan(seed * 1.7)) * 3.0);
  float span = (0.45 + fract(tan(seed * 2.3)) * 1.1) / max(uTrail, 0.01);

  float axis = mix(1.0 - vPlane.y, vPlane.y, uDownward);
  float travel = fract(uClock * pace + drift);
  float head = (1.0 + span) - travel * (1.0 + 2.0 * span);
  float depth = axis - head;

  float aa = 1.5 / max(uCanvas.y, 1.0);
  float streak = max(1.0 - depth / span, 0.0) * smoothstep(-aa, aa, depth);

  float centre = (lane + 0.5) * max(uColumn, 1.0) / max(uCanvas.x, 1.0);
  float reach = max(uCursorReach, 0.001);
  float near = exp(-pow((centre - uPointer.x) / reach, 2.0));
  streak *= 1.0 + near * uCursorGlow * uPointer.y * 2.0;

  float level = max(uAmbient + streak, 0.0);

  vec3 tint = mix(uInk, uHot, smoothstep(0.55, 1.0, streak));

  vec2 off = vPlane - 0.5;
  float edge = 1.0 - uVignette * smoothstep(0.2, 0.75, length(off));

  float cover = clamp(pow(max(level, 0.0), uGamma) * uGain * edge, 0.0, 1.0);
  float rest = uBackdropAlpha * (1.0 - cover);
  gl_FragColor = vec4(tint * cover + uBackdrop * rest, cover + rest) * uOpacity;
}
`,Dn=(e,t,n)=>Math.min(Math.max(e,t),n),On=()=>()=>{},kn=()=>window.devicePixelRatio||1,An=e=>{let t=e.trim().toLowerCase();return t===`transparent`||t===`none`||t===``},jn=({ceiling:e,readPointer:t,columnWidth:n,speed:r,scatter:i,waveFrequency:a,waveAmplitude:o,trail:s,ambient:c,color:l,hotColor:d,backgroundColor:f,direction:p,brightness:m,gamma:h,vignette:g,opacity:_,cursorInteraction:v,cursorGlow:y,cursorReach:b,adaptiveQuality:x,targetFps:S,paused:C})=>{let{gl:w,invalidate:ee,setDpr:T}=z(),te=(0,Cn.useRef)(null),E=(0,Cn.useRef)(0),D=(0,Cn.useRef)(0),O=(0,Cn.useRef)({scale:e,frames:0,span:0,wins:0,roof:1/0}),[k,ne]=(0,Cn.useState)(!1);(0,Cn.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>ne(e.matches);return t(),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,Cn.useEffect)(()=>{let t=O.current;t.scale=e,t.roof=1/0,t.wins=0,T(e)},[e,T]);let j=(0,Cn.useMemo)(()=>({uCanvas:{value:new u(1,1)},uClock:{value:0},uColumn:{value:3},uScatter:{value:1},uWaveFreq:{value:.2},uWaveAmp:{value:1},uTrail:{value:3},uAmbient:{value:.08},uInk:{value:new A(`#16a34a`)},uHot:{value:new A(`#22c55e`)},uDownward:{value:1},uGain:{value:1},uGamma:{value:1},uVignette:{value:0},uOpacity:{value:1},uBackdrop:{value:new A(`#0a0a0a`)},uBackdropAlpha:{value:1},uPointer:{value:new u(.5,0)},uCursorGlow:{value:.35},uCursorReach:{value:.12}}),[]);return L((ne,A)=>{let j=te.current;if(!j)return;let M=j.uniforms,N=Math.min(A,.05);E.current+=N,!C&&!k&&(D.current=(D.current+N*r*.32)%1);let P=w.getDrawingBufferSize(new u);M.uCanvas.value.set(P.x,P.y),M.uClock.value=D.current,M.uColumn.value=Math.max(n,1)*w.getPixelRatio(),M.uScatter.value=i,M.uWaveFreq.value=a,M.uWaveAmp.value=o,M.uTrail.value=Math.max(s,.01),M.uAmbient.value=c,M.uInk.value.set(l),M.uHot.value.set(d),M.uDownward.value=+(p===`down`),M.uGain.value=m,M.uGamma.value=Math.max(h,.05),M.uVignette.value=g,M.uOpacity.value=_,An(f)?M.uBackdropAlpha.value=0:(M.uBackdrop.value.set(f),M.uBackdropAlpha.value=1);let F=t();F.reach+=(F.toReach-F.reach)*Math.min(N*5,1),M.uPointer.value.set(F.x,v?F.reach:0),M.uCursorGlow.value=y,M.uCursorReach.value=b;let I=O.current;if(I.frames+=1,I.span+=A,I.span>=.75){let t=I.frames/I.span;if(I.frames=0,I.span=0,x&&E.current>.5){if(t<S*.85&&I.scale>.5)I.roof=I.scale,I.scale=Math.max(.5,I.scale*.75),I.wins=0,T(I.scale);else if(t>=S*.95&&I.scale<e){I.wins+=1;let t=Math.min(e,I.scale*1.25);I.wins>=3&&t<I.roof*.98&&(I.scale=t,I.wins=0,T(t))}else I.wins=0}}ee()}),(0,wn.jsxs)(`mesh`,{frustumCulled:!1,children:[(0,wn.jsx)(`planeGeometry`,{args:[2,2]}),(0,wn.jsx)(`shaderMaterial`,{ref:te,uniforms:j,vertexShader:Tn,fragmentShader:En,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1})]})},Mn=({width:e=`100%`,height:t=`100%`,className:n,children:r,columnWidth:i=3,speed:o=.2,scatter:s=2.5,waveFrequency:c=.2,waveAmplitude:l=.6,trail:u=6,ambient:d=0,color:f=`#a54693`,hotColor:p=`#a54693`,backgroundColor:m=`#0a0a0a`,direction:h=`down`,brightness:g=1,gamma:_=1,vignette:v=0,opacity:y=1,cursorInteraction:b=!0,cursorGlow:x=.9,cursorReach:S=.12,adaptiveQuality:C=!0,targetFps:w=60,dpr:ee=2,paused:T=!1})=>{let te=(0,Cn.useRef)(null),E=(0,Cn.useRef)({x:.5,reach:0,toReach:0}),[D,O]=(0,Cn.useState)(!1),k=(0,Cn.useSyncExternalStore)(On,kn,()=>1);(0,Cn.useEffect)(()=>{let e=te.current;if(!e)return;let t=new IntersectionObserver(([e])=>O(e.isIntersecting),{rootMargin:`120px`});return t.observe(e),()=>t.disconnect()},[]);let ne=(0,Cn.useCallback)(()=>E.current,[]),A=(0,Cn.useCallback)(e=>{let t=te.current;if(!t)return;let n=t.getBoundingClientRect();n.width&&(E.current.x=(e.clientX-n.left)/n.width,E.current.toReach=1)},[]),j=(0,Cn.useCallback)(()=>{E.current.toReach=0},[]),M=(0,Cn.useMemo)(()=>Dn(Math.min(k,ee),.5,2),[k,ee]);return(0,wn.jsxs)(`div`,{ref:te,className:a(`relative overflow-hidden`,n),style:{width:e,height:t,backgroundColor:An(m)?void 0:m},onPointerMove:b?A:void 0,onPointerLeave:b?j:void 0,children:[(0,wn.jsx)(R,{className:`absolute inset-0`,dpr:M,frameloop:D?`always`:`demand`,gl:{antialias:!1,alpha:!0,powerPreference:`high-performance`},orthographic:!0,children:(0,wn.jsx)(jn,{awake:D,ceiling:M,readPointer:ne,columnWidth:i,speed:o,scatter:s,waveFrequency:c,waveAmplitude:l,trail:u,ambient:d,color:f,hotColor:p,backgroundColor:m,direction:h,brightness:g,gamma:_,vignette:v,opacity:y,cursorInteraction:b,cursorGlow:x,cursorReach:S,adaptiveQuality:C,targetFps:w,paused:T})}),r?(0,wn.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:r}):null]})},Mn.__docgenInfo={description:``,methods:[],displayName:`PixelRain`,props:{width:{required:!1,tsType:{name:`union`,raw:`string | number`,elements:[{name:`string`},{name:`number`}]},description:`Container width`,defaultValue:{value:`"100%"`,computed:!1}},height:{required:!1,tsType:{name:`union`,raw:`string | number`,elements:[{name:`string`},{name:`number`}]},description:`Container height`,defaultValue:{value:`"100%"`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:`Additional CSS classes`},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Content rendered above the effect`},columnWidth:{required:!1,tsType:{name:`number`},description:`Width of one rain column in CSS pixels`,defaultValue:{value:`3`,computed:!1}},speed:{required:!1,tsType:{name:`number`},description:`How fast the columns sweep`,defaultValue:{value:`0.2`,computed:!1}},scatter:{required:!1,tsType:{name:`number`},description:`Spread of the per-column scatter. Higher values decorrelate neighbours`,defaultValue:{value:`2.5`,computed:!1}},waveFrequency:{required:!1,tsType:{name:`number`},description:`Frequency of the slow wave riding across the columns`,defaultValue:{value:`0.2`,computed:!1}},waveAmplitude:{required:!1,tsType:{name:`number`},description:`Strength of the slow wave riding across the columns`,defaultValue:{value:`0.6`,computed:!1}},trail:{required:!1,tsType:{name:`number`},description:`Length of each streak. Higher values give shorter streaks`,defaultValue:{value:`6`,computed:!1}},ambient:{required:!1,tsType:{name:`number`},description:`Ambient level held between streaks`,defaultValue:{value:`0`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`Colour of the streaks`,defaultValue:{value:`"#a54693"`,computed:!1}},hotColor:{required:!1,tsType:{name:`string`},description:`Colour the brightest part of a streak shifts toward`,defaultValue:{value:`"#a54693"`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:`Background fill colour. Accepts "transparent"`,defaultValue:{value:`"#0a0a0a"`,computed:!1}},direction:{required:!1,tsType:{name:`union`,raw:`"down" | "up"`,elements:[{name:`literal`,value:`"down"`},{name:`literal`,value:`"up"`}]},description:`Travel direction of the streaks`,defaultValue:{value:`"down"`,computed:!1}},brightness:{required:!1,tsType:{name:`number`},description:`Overall gain`,defaultValue:{value:`1`,computed:!1}},gamma:{required:!1,tsType:{name:`number`},description:`Contrast curve applied at the end`,defaultValue:{value:`1`,computed:!1}},vignette:{required:!1,tsType:{name:`number`},description:`Darkening toward the edges from 0 to 1`,defaultValue:{value:`0`,computed:!1}},opacity:{required:!1,tsType:{name:`number`},description:`Master alpha from 0 to 1`,defaultValue:{value:`1`,computed:!1}},cursorInteraction:{required:!1,tsType:{name:`boolean`},description:`Let the pointer brighten nearby columns`,defaultValue:{value:`true`,computed:!1}},cursorGlow:{required:!1,tsType:{name:`number`},description:`How much nearby columns brighten`,defaultValue:{value:`0.9`,computed:!1}},cursorReach:{required:!1,tsType:{name:`number`},description:`Reach of the pointer highlight from 0 to 1`,defaultValue:{value:`0.12`,computed:!1}},adaptiveQuality:{required:!1,tsType:{name:`boolean`},description:`Drop resolution when the frame rate falls short`,defaultValue:{value:`true`,computed:!1}},targetFps:{required:!1,tsType:{name:`number`},description:`Frame rate the adaptive pass aims for`,defaultValue:{value:`60`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:`Upper bound on device pixel ratio`,defaultValue:{value:`2`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:`Hold the animation still`,defaultValue:{value:`false`,computed:!1}}}}})))()}var Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn;function Kn(){return(Kn=t((()=>{Pn=r(),F(),O(),i(),Fn=n(),In=`
varying vec2 vPlane;

void main() {
  vPlane = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,Ln=e=>`
precision highp float;

varying vec2 vPlane;

uniform vec2 uCanvas;
uniform float uClock;
uniform float uSpeed;
uniform float uMinSize;
uniform float uMaxSize;
uniform float uSpread;
uniform float uSway;
uniform float uSwayRate;
uniform float uDepth;
uniform float uCoreSize;
uniform float uCoreSoft;
uniform float uGlow;
uniform float uFalloff;
uniform float uFade;
uniform float uGain;
uniform float uBloom;
uniform float uGrain;
uniform float uGrainRate;
uniform float uVignette;
uniform vec3 uNear;
uniform vec3 uFar;
uniform vec3 uBackdrop;
uniform float uBackdropAlpha;
uniform float uOpacity;
uniform vec2 uPointer;
uniform float uPush;
uniform float uReach;

float spark(vec2 seed) {
  vec3 drift = fract(vec3(seed.xyx) * vec3(0.1031, 0.1030, 0.0973));
  drift += dot(drift, drift.yzx + 33.33);
  return fract((drift.x + drift.y) * drift.z);
}

float shuffle(float n) {
  n = fract(n * 0.1031);
  n *= n + 33.33;
  n *= n + n;
  return fract(n);
}

float softClip(float x) {
  float fall = exp(-2.0 * max(x, 0.0));
  return (1.0 - fall) / (1.0 + fall);
}

void main() {
  vec2 pixel = vPlane * uCanvas;
  vec2 field = (pixel * 2.0 - uCanvas) / max(uCanvas.y, 1.0);

  float t = uClock;
  float reach = max(uReach, 0.02);

  vec3 tally = vec3(0.0);
  float weight = 0.0;

  for (int i = 0; i < ${e}; i++) {
    float k = (float(i) + 0.5) / ${e}.0;

    float seedA = shuffle(k * 97.13 + 3.17);
    float seedB = shuffle(k * 148.77 + 19.41);
    float seedC = shuffle(k * 211.29 + 57.83);
    float seedD = shuffle(k * 263.51 + 91.07);

    float plane = mix(1.0 - uDepth, 1.0, seedA);

    float climb = fract(seedC + t * uSpeed * 0.125 * (0.4 + plane * 0.8));
    float y = climb * 2.0 - 1.0;

    float lane = (shuffle(k * 331.7 + 7.9) * 2.0 - 1.0) * uSpread * 2.0;

    float wobble =
      sin(y * (1.2 + seedD * 1.6) + t * uSwayRate + seedB * 6.2832) * 0.62 +
      sin(y * (2.7 + seedC * 2.0) - t * uSwayRate * 0.63 + seedC * 6.2832) *
        0.38;

    vec2 seat = vec2(lane + wobble * uSway * (0.4 + seedD * 0.8), y);

    vec2 away = seat - uPointer;
    float grip = exp(-dot(away, away) / (reach * reach));
    seat += away / max(length(away), 0.06) * grip * uPush;

    float scale = mix(uMinSize, uMaxSize, seedB) * plane;
    float radius = max(scale * 0.5, 1e-4);

    float d = length(field - seat);

    float rim = radius * max(uCoreSize, 0.02);
    float core = 1.0 - smoothstep(rim * (1.0 - uCoreSoft), rim, d);

    float halo = pow(radius / max(d, 1e-3), uFalloff) * uGlow;

    float edge = max(uFade, 1e-3);
    float alive = smoothstep(-1.0, -1.0 + edge, y) * smoothstep(1.0, 1.0 - edge, y);

    float lit = (core + halo) * alive * (0.35 + plane * 0.65);
    tally += mix(uFar, uNear, seedA) * lit;
    weight += lit;
  }

  float mass = softClip(weight * uGain);
  vec3 tint = tally / max(weight, 1e-4);
  tint = mix(tint, vec3(1.0), uBloom * smoothstep(0.35, 1.0, mass));

  float vig = smoothstep(1.35, 0.25, length(field));
  float shade = (1.0 - uVignette) + uVignette * vig;
  mass *= shade;

  float tick = floor(uClock * max(uGrainRate, 1.0));
  float speck = spark(pixel + tick * 17.0) - 0.5;
  mass = clamp(mass * (1.0 + speck * uGrain * mass * (1.0 - mass) * 8.0), 0.0, 1.0);

  vec3 col = tint * mass;
  float rest = uBackdropAlpha * (1.0 - mass);
  gl_FragColor = vec4(col + uBackdrop * rest, mass + rest) * uOpacity;
}
`,Rn=(e,t)=>{let n=new A;try{n.setStyle(e,s)}catch{n.setStyle(t,s)}return n},zn=(e,t)=>{try{e.setStyle(t,s)}catch{return}},Bn=(e,t,n)=>Math.min(n,Math.max(t,e)),Vn=e=>{if(typeof window>`u`)return()=>{};let t=window.matchMedia(`(min-resolution: 2dppx)`);return t.addEventListener(`change`,e),window.addEventListener(`resize`,e),()=>{t.removeEventListener(`change`,e),window.removeEventListener(`resize`,e)}},Hn=()=>typeof window>`u`?1:window.devicePixelRatio||1,Un=e=>e===`transparent`||e===`none`||e===``,Wn=({speed:e,count:t,minSize:n,maxSize:r,spread:i,sway:a,swayRate:o,depth:s,coreSize:c,coreSoftness:l,glow:d,glowFalloff:f,fade:p,gain:m,bloom:h,color:g,farColor:_,grain:v,grainRate:y,vignette:b,backgroundColor:x,opacity:S,cursorInteraction:C,cursorPush:w,cursorRadius:ee,paused:T,adaptiveQuality:te,targetFps:E,ceiling:D,readPointer:O})=>{let k=(0,Pn.useRef)(null),ne=(0,Pn.useRef)(0),A=(0,Pn.useRef)({x:0,y:0,push:0}),j=(0,Pn.useRef)({frames:0,span:0,wins:0,cap:4}),{gl:M,size:N}=z(),P=Math.round(Bn(t,4,260)),F=(0,Pn.useMemo)(()=>Ln(P),[P]),I=(0,Pn.useMemo)(()=>({uCanvas:{value:new u(1,1)},uClock:{value:0},uSpeed:{value:1},uMinSize:{value:.02},uMaxSize:{value:.06},uSpread:{value:1},uSway:{value:.05},uSwayRate:{value:.6},uDepth:{value:.65},uCoreSize:{value:.35},uCoreSoft:{value:.85},uGlow:{value:1},uFalloff:{value:2},uFade:{value:.35},uGain:{value:.9},uBloom:{value:.35},uGrain:{value:.04},uGrainRate:{value:24},uVignette:{value:.25},uNear:{value:Rn(`#b34dff`,`#b34dff`)},uFar:{value:Rn(`#5b2bd9`,`#5b2bd9`)},uBackdrop:{value:Rn(`#0a0a0a`,`#0a0a0a`)},uBackdropAlpha:{value:1},uOpacity:{value:1},uPointer:{value:new u(0,0)},uPush:{value:0},uReach:{value:.35}}),[]);return(0,Pn.useEffect)(()=>{let e=k.current;e&&(e.fragmentShader=F,e.needsUpdate=!0)},[F]),(0,Pn.useEffect)(()=>{let e=k.current;if(!e)return;zn(e.uniforms.uNear.value,g),zn(e.uniforms.uFar.value,_);let t=Un(x);e.uniforms.uBackdropAlpha.value=+!t,t||zn(e.uniforms.uBackdrop.value,x)},[g,_,x]),L((t,u)=>{let g=k.current;if(!g)return;let _=Math.min(u,.05);T||(ne.current+=_);let x=M.getPixelRatio(),P=g.uniforms;P.uCanvas.value.set(N.width*x,N.height*x),P.uClock.value=ne.current,P.uSpeed.value=e,P.uMinSize.value=n,P.uMaxSize.value=Math.max(r,n),P.uSpread.value=i,P.uSway.value=a,P.uSwayRate.value=o,P.uDepth.value=Bn(s,0,.95),P.uCoreSize.value=c,P.uCoreSoft.value=Bn(l,.02,.99),P.uGlow.value=d,P.uFalloff.value=f,P.uFade.value=p,P.uGain.value=m,P.uBloom.value=Bn(h,0,1),P.uGrain.value=v,P.uGrainRate.value=y,P.uVignette.value=b,P.uOpacity.value=S,P.uReach.value=ee;let F=N.height||1,I=(N.width||1)/F,L=O(),R=1-Math.exp(-_*6),z=C?(L.x*2-1)*I:0,re=C?L.y*2-1:0,B=C&&L.inside?Math.max(w,0):0;if(A.current.x+=(z-A.current.x)*R,A.current.y+=(re-A.current.y)*R,A.current.push+=(B-A.current.push)*R,P.uPointer.value.set(A.current.x,A.current.y),P.uPush.value=A.current.push,!te)return;let V=j.current;if(V.frames+=1,V.span+=u,V.span<.75)return;let ie=V.frames/V.span;V.frames=0,V.span=0;let ae=Math.min(D,V.cap);ie<E*.85&&x>.6?(V.wins=0,V.cap=Math.max(.6,x*.9),M.setPixelRatio(Math.max(.6,x*.75))):ie>E*.98&&x<ae-.01?(V.wins+=1,V.wins>=3&&(V.wins=0,M.setPixelRatio(Math.min(ae,x*1.25)))):V.wins=0}),(0,Fn.jsxs)(`mesh`,{frustumCulled:!1,children:[(0,Fn.jsx)(`planeGeometry`,{args:[1,1]}),(0,Fn.jsx)(`shaderMaterial`,{ref:k,vertexShader:In,fragmentShader:F,uniforms:I,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0})]})},Gn=({speed:e=1,count:t=100,minSize:n=.02,maxSize:r=.06,spread:i=1,sway:o=.05,swayRate:s=.6,depth:c=.65,coreSize:l=.35,coreSoftness:u=.85,glow:d=1,glowFalloff:f=2,fade:p=.35,gain:m=.9,bloom:h=.35,color:g=`#b34dff`,farColor:_=`#5b2bd9`,grain:v=.04,grainRate:y=24,vignette:b=.25,backgroundColor:x=`#0a0a0a`,opacity:S=1,cursorInteraction:C=!0,cursorPush:w=.12,cursorRadius:ee=.35,paused:T=!1,adaptiveQuality:te=!0,targetFps:E=60,dpr:D=1.75,className:O,children:k})=>{let ne=(0,Pn.useRef)(null),A=(0,Pn.useRef)({x:.5,y:.5,inside:!1}),[j,M]=(0,Pn.useState)(!0),N=(0,Pn.useSyncExternalStore)(Vn,Hn,()=>1),P=Math.min(N,Math.max(D,.5)),F=(0,Pn.useCallback)(()=>A.current,[]);return(0,Pn.useEffect)(()=>{let e=ne.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(([e])=>M(e.isIntersecting),{threshold:0});return t.observe(e),()=>t.disconnect()},[]),(0,Pn.useEffect)(()=>{let e=ne.current;if(!e||!C)return;let t=t=>{let n=e.getBoundingClientRect();n.width&&n.height&&(A.current.x=Bn((t.clientX-n.left)/n.width,0,1),A.current.y=Bn(1-(t.clientY-n.top)/n.height,0,1),A.current.inside=!0)},n=()=>{A.current.inside=!1};return e.addEventListener(`pointermove`,t),e.addEventListener(`pointerleave`,n),()=>{e.removeEventListener(`pointermove`,t),e.removeEventListener(`pointerleave`,n)}},[C]),(0,Fn.jsxs)(`div`,{ref:ne,className:a(`relative overflow-hidden`,O),children:[(0,Fn.jsx)(`div`,{className:`absolute inset-0`,children:(0,Fn.jsx)(R,{orthographic:!0,dpr:P,frameloop:j?`always`:`demand`,gl:{antialias:!1,alpha:!0,powerPreference:`high-performance`},children:(0,Fn.jsx)(Wn,{speed:e,count:t,minSize:n,maxSize:r,spread:i,sway:o,swayRate:s,depth:c,coreSize:l,coreSoftness:u,glow:d,glowFalloff:f,fade:p,gain:m,bloom:h,color:g,farColor:_,grain:v,grainRate:y,vignette:b,backgroundColor:x,opacity:S,cursorInteraction:C,cursorPush:w,cursorRadius:ee,paused:T,adaptiveQuality:te,targetFps:E,ceiling:P,readPointer:F})})}),k?(0,Fn.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:k}):null]})},Gn.__docgenInfo={description:``,methods:[],displayName:`RisingParticles`,props:{speed:{required:!1,tsType:{name:`number`},description:`How fast the motes climb`,defaultValue:{value:`1`,computed:!1}},count:{required:!1,tsType:{name:`number`},description:`How many motes are in the air`,defaultValue:{value:`100`,computed:!1}},minSize:{required:!1,tsType:{name:`number`},description:`Diameter of the smallest mote, in screen heights`,defaultValue:{value:`0.02`,computed:!1}},maxSize:{required:!1,tsType:{name:`number`},description:`Diameter of the largest mote, in screen heights`,defaultValue:{value:`0.06`,computed:!1}},spread:{required:!1,tsType:{name:`number`},description:`Horizontal reach of the field, 1 fills a square viewport`,defaultValue:{value:`1`,computed:!1}},sway:{required:!1,tsType:{name:`number`},description:`How far a mote drifts sideways as it rises`,defaultValue:{value:`0.05`,computed:!1}},swayRate:{required:!1,tsType:{name:`number`},description:`How quickly that drift oscillates`,defaultValue:{value:`0.6`,computed:!1}},depth:{required:!1,tsType:{name:`number`},description:`Difference in speed and scale between the nearest and farthest motes`,defaultValue:{value:`0.65`,computed:!1}},coreSize:{required:!1,tsType:{name:`number`},description:`Radius of the solid centre, as a fraction of the mote`,defaultValue:{value:`0.35`,computed:!1}},coreSoftness:{required:!1,tsType:{name:`number`},description:`Edge softness of that centre`,defaultValue:{value:`0.85`,computed:!1}},glow:{required:!1,tsType:{name:`number`},description:`Brightness of the halo around each mote`,defaultValue:{value:`1`,computed:!1}},glowFalloff:{required:!1,tsType:{name:`number`},description:`How steeply the halo falls off, higher is tighter`,defaultValue:{value:`2`,computed:!1}},fade:{required:!1,tsType:{name:`number`},description:`How far into the top and bottom edges a mote fades`,defaultValue:{value:`0.35`,computed:!1}},gain:{required:!1,tsType:{name:`number`},description:`Overall brightness before the highlight rolloff`,defaultValue:{value:`0.9`,computed:!1}},bloom:{required:!1,tsType:{name:`number`},description:`How much the brightest cores wash out toward white`,defaultValue:{value:`0.35`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`Colour of the nearest motes`,defaultValue:{value:`"#b34dff"`,computed:!1}},farColor:{required:!1,tsType:{name:`string`},description:`Colour of the farthest motes`,defaultValue:{value:`"#5b2bd9"`,computed:!1}},grain:{required:!1,tsType:{name:`number`},description:`Film grain strength, 0 to 1`,defaultValue:{value:`0.04`,computed:!1}},grainRate:{required:!1,tsType:{name:`number`},description:`Grain refreshes per second`,defaultValue:{value:`24`,computed:!1}},vignette:{required:!1,tsType:{name:`number`},description:`Corner darkening, 0 to 1`,defaultValue:{value:`0.25`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:`Panel backdrop, or "transparent" to show the page through`,defaultValue:{value:`"#0a0a0a"`,computed:!1}},opacity:{required:!1,tsType:{name:`number`},description:`Master alpha`,defaultValue:{value:`1`,computed:!1}},cursorInteraction:{required:!1,tsType:{name:`boolean`},description:`Let the pointer push motes out of the way`,defaultValue:{value:`true`,computed:!1}},cursorPush:{required:!1,tsType:{name:`number`},description:`How far motes are pushed`,defaultValue:{value:`0.12`,computed:!1}},cursorRadius:{required:!1,tsType:{name:`number`},description:`Reach of that push`,defaultValue:{value:`0.35`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:`Freeze the animation`,defaultValue:{value:`false`,computed:!1}},adaptiveQuality:{required:!1,tsType:{name:`boolean`},description:`Scale back resolution when the frame budget slips`,defaultValue:{value:`true`,computed:!1}},targetFps:{required:!1,tsType:{name:`number`},description:`Frame rate the quality meter aims to hold`,defaultValue:{value:`60`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:`Upper device pixel ratio bound`,defaultValue:{value:`1.75`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}var qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr,ir;function ar(){return(ar=t((()=>{qn=r(),F(),O(),i(),Jn=n(),Yn=`
varying vec2 vPlane;

void main() {
  vPlane = uv;
  gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
}
`,Xn=e=>`
precision highp float;

varying vec2 vPlane;

uniform vec2 uCanvas;
uniform float uClock;
uniform float uSpeed;
uniform float uSpacing;
uniform float uDotSize;
uniform float uDotGain;
uniform float uDotSoft;
uniform float uJitter;
uniform float uPulse;
uniform float uPulseRate;
uniform float uPulseGlow;
uniform float uDrift;
uniform float uCloudScale;
uniform float uTurbulence;
uniform float uTurbScale;
uniform float uAmbient;
uniform float uIntensity;
uniform float uAccentLow;
uniform float uAccentHigh;
uniform float uGlow;
uniform float uGlowFalloff;
uniform float uGrain;
uniform float uGrainRate;
uniform float uVignette;
uniform vec3 uInk;
uniform vec3 uAccent;
uniform vec3 uBackdrop;
uniform float uBackdropAlpha;
uniform float uOpacity;
uniform vec2 uPointer;
uniform float uPointerPull;

float spark(vec2 seed) {
  vec3 drift = fract(vec3(seed.xyx) * vec3(0.1031, 0.1030, 0.0973));
  drift += dot(drift, drift.yzx + 33.33);
  return fract((drift.x + drift.y) * drift.z);
}

float lattice(vec2 p) {
  vec2 base = floor(p);
  vec2 slide = fract(p);
  slide = slide * slide * (3.0 - 2.0 * slide);
  float a = spark(base);
  float b = spark(base + vec2(1.0, 0.0));
  float c = spark(base + vec2(0.0, 1.0));
  float d = spark(base + vec2(1.0, 1.0));
  return mix(mix(a, b, slide.x), mix(c, d, slide.x), slide.y);
}

float churn(vec2 p) {
  mat2 twist = mat2(0.8, 0.6, -0.6, 0.8);
  float sum = 0.0;
  float weight = 0.5;
  for (int k = 0; k < 3; k++) {
    sum += weight * lattice(p);
    p = twist * p * 2.07 + 9.3;
    weight *= 0.5;
  }
  return sum;
}

float lobe(vec2 p, vec2 seat, vec2 stretch, float tilt) {
  float c = cos(tilt);
  float s = sin(tilt);
  vec2 q = mat2(c, -s, s, c) * (p - seat);
  q /= max(stretch, vec2(0.02));
  return exp(-dot(q, q) * 2.4);
}

float cloud(vec2 p, float t) {
  float sum = 0.0;

  for (int i = 0; i < ${e}; i++) {
    float k = float(i);
    vec2 seat = uDrift * vec2(
      sin(t * (0.55 - k * 0.09) + k * 1.9),
      cos(t * (0.37 + k * 0.05) + k * 1.1)
    );
    vec2 stretch = uCloudScale * vec2(0.46 - k * 0.06, 0.30 + k * 0.04);
    float tilt = 0.35 * sin(t * 0.32 + k * 2.1) + k * 0.7;
    sum += lobe(p, seat, stretch, tilt) * pow(0.78, k);
  }

  sum += (churn(p * uTurbScale + vec2(t * 0.18, -t * 0.11)) - 0.5) * uTurbulence;
  sum += lobe(p, uPointer, vec2(uCloudScale * 0.52, uCloudScale * 0.40), 0.0) *
    uPointerPull;

  return max(sum, 0.0);
}

void main() {
  vec2 pixel = vPlane * uCanvas;
  vec2 field = (pixel - 0.5 * uCanvas) / max(uCanvas.y, 1.0);

  float t = uClock * uSpeed;
  float pitch = max(uSpacing, 0.004);

  vec2 grid = field / pitch;
  vec2 cell = floor(grid);
  vec2 local = fract(grid) - 0.5;
  vec2 seat = (cell + 0.5) * pitch;

  float density = cloud(seat, t);
  float noise = spark(cell + 0.5);
  float beat = 0.5 + 0.5 * sin(t * uPulseRate + cell.x * 0.7 + cell.y * 0.43);

  float radius = uDotSize + density * uDotGain + noise * uJitter;
  radius *= (1.0 - uPulse) + uPulse * beat;
  radius = max(radius, 1e-4);

  float inner = radius * clamp(1.0 - uDotSoft * 0.9, 0.02, 0.99);
  float ink = smoothstep(radius, inner, length(local));

  float accent = smoothstep(uAccentLow, uAccentHigh, density);
  accent *= (1.0 - uPulseGlow * 0.6) + uPulseGlow * 0.6 * beat;
  vec3 tint = mix(uInk, uAccent, clamp(accent, 0.0, 1.0));

  float level = uAmbient + density * uIntensity;
  level *= (1.0 - uPulseGlow) + uPulseGlow * beat;

  float mass = clamp(ink * max(level, 0.0), 0.0, 1.0);
  vec3 col = tint * mass;
  float cover = mass;

  float halo = smoothstep(uAccentLow * 0.9, uAccentHigh * 1.05, density);
  halo *= exp(-length(local) * uGlowFalloff) * uGlow;
  col += uAccent * halo;
  cover = clamp(cover + halo, 0.0, 1.0);

  float vig = smoothstep(1.1, 0.2, length(field));
  float shade = (1.0 - uVignette) + uVignette * vig;
  col *= shade;
  cover *= shade;

  float tick = floor(uClock * max(uGrainRate, 1.0));
  float speck = spark(pixel + tick * 17.0) - 0.5;
  float dust = 1.0 + speck * uGrain * cover * (1.0 - cover) * 8.0;
  col = clamp(col * dust, 0.0, 1.0);
  cover = clamp(cover * dust, 0.0, 1.0);

  float rest = uBackdropAlpha * (1.0 - cover);
  gl_FragColor = vec4(col + uBackdrop * rest, cover + rest) * uOpacity;
}
`,Zn=(e,t)=>{let n=new A;try{n.setStyle(e,s)}catch{n.setStyle(t,s)}return n},Qn=(e,t)=>{try{e.setStyle(t,s)}catch{return}},$n=(e,t,n)=>Math.min(n,Math.max(t,e)),er=e=>{if(typeof window>`u`)return()=>{};let t=window.matchMedia(`(min-resolution: 2dppx)`);return t.addEventListener(`change`,e),window.addEventListener(`resize`,e),()=>{t.removeEventListener(`change`,e),window.removeEventListener(`resize`,e)}},tr=()=>typeof window>`u`?1:window.devicePixelRatio||1,nr=e=>e===`transparent`||e===`none`||e===``,rr=({speed:e,lobes:t,spacing:n,dotSize:r,dotGain:i,dotSoftness:a,jitter:o,pulse:s,pulseRate:c,pulseGlow:l,drift:d,cloudScale:f,turbulence:p,turbulenceScale:m,ambient:h,intensity:g,accentStart:_,accentEnd:v,color:y,accentColor:b,glow:x,glowFalloff:S,grain:C,grainRate:w,vignette:ee,backgroundColor:T,opacity:te,cursorInteraction:E,cursorInfluence:D,paused:O,adaptiveQuality:k,targetFps:ne,ceiling:A,readPointer:j})=>{let M=(0,qn.useRef)(null),N=(0,qn.useRef)(0),P=(0,qn.useRef)({x:0,y:0,pull:0}),F=(0,qn.useRef)({frames:0,span:0,wins:0,cap:4}),{gl:I,size:R}=z(),re=Math.round($n(t,1,8)),B=(0,qn.useMemo)(()=>Xn(re),[re]),V=(0,qn.useMemo)(()=>({uCanvas:{value:new u(1,1)},uClock:{value:0},uSpeed:{value:1},uSpacing:{value:.058},uDotSize:{value:.022},uDotGain:{value:.112},uDotSoft:{value:.48},uJitter:{value:.01},uPulse:{value:.1},uPulseRate:{value:1.6},uPulseGlow:{value:.22},uDrift:{value:.22},uCloudScale:{value:1},uTurbulence:{value:.22},uTurbScale:{value:2.4},uAmbient:{value:.16},uIntensity:{value:.86},uAccentLow:{value:.55},uAccentHigh:{value:1.1},uGlow:{value:.035},uGlowFalloff:{value:4},uGrain:{value:.03},uGrainRate:{value:24},uVignette:{value:.1},uInk:{value:Zn(`#ff44af`,`#ff44af`)},uAccent:{value:Zn(`#ff44af`,`#ff44af`)},uBackdrop:{value:Zn(`#0a0a0a`,`#0a0a0a`)},uBackdropAlpha:{value:1},uOpacity:{value:1},uPointer:{value:new u(0,0)},uPointerPull:{value:0}}),[]);return(0,qn.useEffect)(()=>{let e=M.current;e&&(e.fragmentShader=B,e.needsUpdate=!0)},[B]),(0,qn.useEffect)(()=>{let e=M.current;if(!e)return;Qn(e.uniforms.uInk.value,y),Qn(e.uniforms.uAccent.value,b);let t=nr(T);e.uniforms.uBackdropAlpha.value=+!t,t||Qn(e.uniforms.uBackdrop.value,T)},[y,b,T]),L((t,u)=>{let y=M.current;if(!y)return;let b=Math.min(u,.05);O||(N.current+=b);let T=I.getPixelRatio(),L=y.uniforms;L.uCanvas.value.set(R.width*T,R.height*T),L.uClock.value=N.current,L.uSpeed.value=e,L.uSpacing.value=n,L.uDotSize.value=r,L.uDotGain.value=i,L.uDotSoft.value=a,L.uJitter.value=o,L.uPulse.value=s,L.uPulseRate.value=c,L.uPulseGlow.value=l,L.uDrift.value=d,L.uCloudScale.value=f,L.uTurbulence.value=p,L.uTurbScale.value=m,L.uAmbient.value=h,L.uIntensity.value=g,L.uAccentLow.value=_,L.uAccentHigh.value=Math.max(v,_+.01),L.uGlow.value=x,L.uGlowFalloff.value=S,L.uGrain.value=C,L.uGrainRate.value=w,L.uVignette.value=ee,L.uOpacity.value=te;let z=R.height||1,re=(R.width||1)/z,B=j(),V=1-Math.exp(-b*5),ie=E?(B.x-.5)*re:0,ae=E?B.y-.5:0,H=E&&B.inside?Math.max(D,0):0;if(P.current.x+=(ie-P.current.x)*V,P.current.y+=(ae-P.current.y)*V,P.current.pull+=(H-P.current.pull)*V,L.uPointer.value.set(P.current.x,P.current.y),L.uPointerPull.value=P.current.pull,!k)return;let oe=F.current;if(oe.frames+=1,oe.span+=u,oe.span<.75)return;let se=oe.frames/oe.span;oe.frames=0,oe.span=0;let ce=Math.min(A,oe.cap);se<ne*.85&&T>.6?(oe.wins=0,oe.cap=Math.max(.6,T*.9),I.setPixelRatio(Math.max(.6,T*.75))):se>ne*.98&&T<ce-.01?(oe.wins+=1,oe.wins>=3&&(oe.wins=0,I.setPixelRatio(Math.min(ce,T*1.25)))):oe.wins=0}),(0,Jn.jsxs)(`mesh`,{frustumCulled:!1,children:[(0,Jn.jsx)(`planeGeometry`,{args:[1,1]}),(0,Jn.jsx)(`shaderMaterial`,{ref:M,vertexShader:Yn,fragmentShader:B,uniforms:V,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0})]})},ir=({speed:e=1,lobes:t=3,spacing:n=.058,dotSize:r=.022,dotGain:i=.112,dotSoftness:o=.48,jitter:s=.01,pulse:c=.1,pulseRate:l=1.6,pulseGlow:u=.22,drift:d=.22,cloudScale:f=1,turbulence:p=.22,turbulenceScale:m=2.4,ambient:h=.16,intensity:g=.86,accentStart:_=.55,accentEnd:v=1.1,color:y=`#ff44af`,accentColor:b=`#ff44af`,glow:x=.035,glowFalloff:S=4,grain:C=.03,grainRate:w=24,vignette:ee=.1,backgroundColor:T=`#0a0a0a`,opacity:te=1,cursorInteraction:E=!0,cursorInfluence:D=.35,paused:O=!1,adaptiveQuality:k=!0,targetFps:ne=60,dpr:A=1.75,className:j,children:M})=>{let N=(0,qn.useRef)(null),P=(0,qn.useRef)({x:.5,y:.5,inside:!1}),[F,I]=(0,qn.useState)(!0),L=(0,qn.useSyncExternalStore)(er,tr,()=>1),z=Math.min(L,Math.max(A,.5)),re=(0,qn.useCallback)(()=>P.current,[]);return(0,qn.useEffect)(()=>{let e=N.current;if(!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(([e])=>I(e.isIntersecting),{threshold:0});return t.observe(e),()=>t.disconnect()},[]),(0,qn.useEffect)(()=>{let e=N.current;if(!e||!E)return;let t=t=>{let n=e.getBoundingClientRect();n.width&&n.height&&(P.current.x=$n((t.clientX-n.left)/n.width,0,1),P.current.y=$n(1-(t.clientY-n.top)/n.height,0,1),P.current.inside=!0)},n=()=>{P.current.inside=!1};return e.addEventListener(`pointermove`,t),e.addEventListener(`pointerleave`,n),()=>{e.removeEventListener(`pointermove`,t),e.removeEventListener(`pointerleave`,n)}},[E]),(0,Jn.jsxs)(`div`,{ref:N,className:a(`relative overflow-hidden`,j),children:[(0,Jn.jsx)(`div`,{className:`absolute inset-0`,children:(0,Jn.jsx)(R,{orthographic:!0,dpr:z,frameloop:F?`always`:`demand`,gl:{antialias:!1,alpha:!0,powerPreference:`high-performance`},children:(0,Jn.jsx)(rr,{speed:e,lobes:t,spacing:n,dotSize:r,dotGain:i,dotSoftness:o,jitter:s,pulse:c,pulseRate:l,pulseGlow:u,drift:d,cloudScale:f,turbulence:p,turbulenceScale:m,ambient:h,intensity:g,accentStart:_,accentEnd:v,color:y,accentColor:b,glow:x,glowFalloff:S,grain:C,grainRate:w,vignette:ee,backgroundColor:T,opacity:te,cursorInteraction:E,cursorInfluence:D,paused:O,adaptiveQuality:k,targetFps:ne,ceiling:z,readPointer:re})})}),M?(0,Jn.jsx)(`div`,{className:`relative z-10 h-full w-full`,children:M}):null]})},ir.__docgenInfo={description:``,methods:[],displayName:`ThinkingDots`,props:{speed:{required:!1,tsType:{name:`number`},description:`How fast the cloud drifts`,defaultValue:{value:`1`,computed:!1}},lobes:{required:!1,tsType:{name:`number`},description:`Number of gaussian lobes making up the cloud`,defaultValue:{value:`3`,computed:!1}},spacing:{required:!1,tsType:{name:`number`},description:`Distance between dot centres, in screen heights`,defaultValue:{value:`0.058`,computed:!1}},dotSize:{required:!1,tsType:{name:`number`},description:`Radius of a dot outside the cloud, as a fraction of a cell`,defaultValue:{value:`0.022`,computed:!1}},dotGain:{required:!1,tsType:{name:`number`},description:`Extra radius a dot gains at full cloud density`,defaultValue:{value:`0.112`,computed:!1}},dotSoftness:{required:!1,tsType:{name:`number`},description:`Edge softness of a dot, 0 is hard and 1 is fully feathered`,defaultValue:{value:`0.48`,computed:!1}},jitter:{required:!1,tsType:{name:`number`},description:`Random per-cell variation in dot radius`,defaultValue:{value:`0.01`,computed:!1}},pulse:{required:!1,tsType:{name:`number`},description:`Depth of the size ripple travelling across the grid`,defaultValue:{value:`0.1`,computed:!1}},pulseRate:{required:!1,tsType:{name:`number`},description:`Speed of that ripple`,defaultValue:{value:`1.6`,computed:!1}},pulseGlow:{required:!1,tsType:{name:`number`},description:`Depth of the matching brightness ripple`,defaultValue:{value:`0.22`,computed:!1}},drift:{required:!1,tsType:{name:`number`},description:`How far the lobes wander from the centre`,defaultValue:{value:`0.22`,computed:!1}},cloudScale:{required:!1,tsType:{name:`number`},description:`Overall size of the cloud`,defaultValue:{value:`1`,computed:!1}},turbulence:{required:!1,tsType:{name:`number`},description:`Strength of the noise that breaks up the cloud edge`,defaultValue:{value:`0.22`,computed:!1}},turbulenceScale:{required:!1,tsType:{name:`number`},description:`Spatial frequency of that noise`,defaultValue:{value:`2.4`,computed:!1}},ambient:{required:!1,tsType:{name:`number`},description:`Brightness of dots outside the cloud`,defaultValue:{value:`0.16`,computed:!1}},intensity:{required:!1,tsType:{name:`number`},description:`Brightness a dot gains at full cloud density`,defaultValue:{value:`0.86`,computed:!1}},accentStart:{required:!1,tsType:{name:`number`},description:`Density at which the accent colour starts appearing`,defaultValue:{value:`0.55`,computed:!1}},accentEnd:{required:!1,tsType:{name:`number`},description:`Density at which the accent colour takes over`,defaultValue:{value:`1.1`,computed:!1}},color:{required:!1,tsType:{name:`string`},description:`Colour of the resting dots`,defaultValue:{value:`"#ff44af"`,computed:!1}},accentColor:{required:!1,tsType:{name:`string`},description:`Colour of the dots at the heart of the cloud`,defaultValue:{value:`"#ff44af"`,computed:!1}},glow:{required:!1,tsType:{name:`number`},description:`Strength of the halo around the densest dots`,defaultValue:{value:`0.035`,computed:!1}},glowFalloff:{required:!1,tsType:{name:`number`},description:`How quickly that halo falls off inside a cell`,defaultValue:{value:`4`,computed:!1}},grain:{required:!1,tsType:{name:`number`},description:`Film grain strength, 0 to 1`,defaultValue:{value:`0.03`,computed:!1}},grainRate:{required:!1,tsType:{name:`number`},description:`Grain refreshes per second`,defaultValue:{value:`24`,computed:!1}},vignette:{required:!1,tsType:{name:`number`},description:`Corner darkening, 0 to 1`,defaultValue:{value:`0.1`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:`Panel backdrop, or "transparent" to show the page through`,defaultValue:{value:`"#0a0a0a"`,computed:!1}},opacity:{required:!1,tsType:{name:`number`},description:`Master alpha`,defaultValue:{value:`1`,computed:!1}},cursorInteraction:{required:!1,tsType:{name:`boolean`},description:`Let the pointer draw the cloud toward it`,defaultValue:{value:`true`,computed:!1}},cursorInfluence:{required:!1,tsType:{name:`number`},description:`How strongly the pointer swells the cloud`,defaultValue:{value:`0.35`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:`Freeze the animation`,defaultValue:{value:`false`,computed:!1}},adaptiveQuality:{required:!1,tsType:{name:`boolean`},description:`Scale back resolution when the frame budget slips`,defaultValue:{value:`true`,computed:!1}},targetFps:{required:!1,tsType:{name:`number`},description:`Frame rate the quality meter aims to hold`,defaultValue:{value:`60`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:`Upper device pixel ratio bound`,defaultValue:{value:`1.75`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}function or(){let[e,t]=(0,xr.useState)(()=>typeof document<`u`&&document.documentElement.classList.contains(`dark`));return(0,xr.useEffect)(()=>{let e=document.documentElement,n=new MutationObserver(()=>t(e.classList.contains(`dark`)));return n.observe(e,{attributes:!0,attributeFilter:[`class`]}),()=>n.disconnect()},[]),e}function sr(e){let t=window.matchMedia(Er);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)}function cr(){return(0,xr.useSyncExternalStore)(sr,()=>window.matchMedia(Er).matches,()=>!1)}function lr(e,t,n){let r=or(),i=r?{...e,...t}:{...e};for(let a of Object.keys(n)){let o=n[a];o!==void 0&&(r&&a in t&&JSON.stringify(o)===JSON.stringify(e[a])||(i[a]=o))}return i}function ur(e){let t=lr(Dr,Or,e);return(0,Sr.jsx)(re,{...t,className:a(qr,e.className)})}function dr(e){let t=lr(kr,Ar,e);return(0,Sr.jsx)(_n,{...t,className:a(qr,e.className)})}function fr(e){let t=lr(jr,Mr,e);return(0,Sr.jsx)(Mn,{...t,className:a(qr,e.className)})}function pr(e){let t=cr(),n=lr(Nr,Pr,e);return(0,Sr.jsx)(Gn,{...n,paused:t||n.paused,className:a(qr,e.className)})}function mr(e){let t=cr(),n=lr(Fr,Ir,e);return(0,Sr.jsx)(ir,{...n,paused:t||n.paused,className:a(qr,e.className)})}function hr(e){let t=lr(Lr,Rr,e);return(0,Sr.jsx)(_e,{...t,className:a(qr,e.className)})}function gr(e){let t=lr(zr,Br,e);return(0,Sr.jsx)(ft,{...t,className:a(qr,e.className)})}function _r(e){let t=lr(Vr,Hr,e);return(0,Sr.jsx)(Wt,{...t,className:a(qr,e.className)})}function vr(e){let t=/^#?([0-9a-f]{6})$/i.exec(e.trim());return t?`#${(0xffffff-parseInt(t[1],16)).toString(16).padStart(6,`0`)}`:e}function yr(e){let t=or(),n=cr(),r=lr(Ur,Wr,e),i=n?0:r.speed;return t?(0,Sr.jsx)(xn,{...r,speed:i,transparent:!0,className:a(qr,e.className)}):(0,Sr.jsx)(`div`,{className:a(qr,`bg-white`),style:{filter:`invert(1)`},children:(0,Sr.jsx)(xn,{...r,speed:i,color:vr(r.color??`#7c8797`),transparent:!1,className:a(qr,e.className)})})}function br(e){let t=cr(),n=lr(Gr,Kr,e);return(0,Sr.jsx)(fe,{...n,paused:t||n.paused,className:a(qr,e.className)})}var xr,Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr;function Qr(){return(Qr=t((()=>{xr=r(),pe(),ve(),pt(),I(),Gt(),vn(),Sn(),Nn(),Kn(),ar(),i(),Sr=n(),Cr=`#21bd78`,wr=`#ffffff`,Tr=`#0a0a0a`,Er=`(prefers-reduced-motion: reduce)`,Dr={backgroundColor:wr,colors:[`#b4bbc9`,`#3f4756`],density:1,particleSize:1.25,seed:0,waveHeight:1.1,choppiness:.7,wavelength:1.3,windAngle:0,horizon:.3,fog:.75,glow:.3,foam:1,speed:.45,parallax:.4,swell:.6},Or={backgroundColor:Tr,colors:[`#4a4a58`,`#c4c4d2`]},kr={backgroundColor:wr,colors:[`#d5d9e1`,`#5f6877`],pattern:`noise`,spacing:22,size:2.6,jump:3,speed:.16,frequency:.06,turbulence:.2,drift:.05,tilt:66,perspective:1,centerY:.35,shrink:1,depth:.5,opacity:.8,fade:.35,softness:.1},Ar={backgroundColor:Tr,colors:[`#3a3f4b`,`#aab2c0`]},jr={backgroundColor:wr,color:`#a3abb8`,hotColor:`#57c795`,columnWidth:3,speed:.12,scatter:2.5,waveFrequency:.2,waveAmplitude:.6,trail:9,ambient:0,brightness:.8,opacity:.7,vignette:0,gamma:1.2},Mr={backgroundColor:Tr,color:`#6b7482`},Nr={backgroundColor:wr,color:`#9aa3b2`,farColor:`#c9ced7`,count:90,speed:.45,minSize:.012,maxSize:.04,sway:.05,depth:.65,coreSize:.6,glow:.1,gain:.9,bloom:0,grain:0,vignette:0,opacity:1,coreSoftness:.6,glowFalloff:4},Pr={backgroundColor:Tr,color:`#c4cad4`,farColor:`#5b6472`},Fr={backgroundColor:wr,color:`#a3abb8`,accentColor:`#6fd3a6`,speed:.55,spacing:.05,dotSize:.035,dotGain:.06,ambient:.45,intensity:.5,glow:0,grain:0,vignette:0,opacity:1},Ir={backgroundColor:Tr,color:`#6b7482`},Lr={backgroundColor:wr,colorFrom:`#cdd2da`,colorTo:`#8f99a8`,density:20,coverage:.75,dotSize:.9,twinkle:.45,twinkleSpeed:.8,driftSpeed:.01,vignette:0,brightness:.7,opacity:1},Rr={backgroundColor:Tr,colorFrom:`#5b6472`,colorTo:`#d5d9e1`},zr={backgroundColor:wr,colors:[`#7c8797`,Cr],shape:`rect`,cellSize:9,coverage:.4,brightness:.6,twinkle:.7,signals:.7,points:6,labels:0,rays:.2,regions:!1,status:!1,grid:.3,glow:.4,speed:.7,target:[.72,.4]},Br={backgroundColor:Tr,colors:[`#8a94a3`,Cr]},Vr={backgroundColor:wr,plant:`olive`,placement:`top-right`,scale:1,density:1,softness:1,shadowStrength:.55,shadowColor:`#aab2c2`,wind:.5,windSpeed:.8,clouds:.2,grain:.15},Hr={backgroundColor:Tr,lightColor:`#c9cfda`,intensity:.15,bloom:.2},Ur={color:`#7c8797`,columnCount:72,speed:.18,stretch:.25,trailLength:50,intensity:.2,thickness:.2,rotation:0,quality:`medium`,maxFPS:60},Wr={color:`#8a94a3`,intensity:.22},Gr={backgroundColor:wr,color:`#86dcb4`,midColor:`#a5cdf0`,deepColor:`#cfd4de`,speed:.5,sheets:4,amplitude:.12,thickness:.05,tail:.22,position:.18,slant:.1,rays:.35,gain:1.2,hueDrift:.6,grain:0,opacity:.9},Kr={backgroundColor:Tr,color:`#34d399`,midColor:`#5b8fb0`,deepColor:`#5b6472`,opacity:.55},qr=`h-full w-full`,Jr=`~200 KB gz`,Yr=`~155 KB gz`,Xr=[{id:`contour-tide`,name:`Contour Tide`,kind:`WebGL`,weight:Jr,reducedMotion:`built in`,blurb:`A particle ocean with a horizon. The current pick.`,Component:ur,element:(0,Sr.jsx)(ur,{})},{id:`dotted-waves`,name:`Dotted Waves`,kind:`WebGL`,weight:Yr,reducedMotion:`built in`,blurb:`A tilted grid of dots rolling in slow swells.`,Component:dr,element:(0,Sr.jsx)(dr,{})},{id:`pixel-rain`,name:`Pixel Rain`,kind:`WebGL`,weight:Jr,reducedMotion:`built in`,blurb:`Thin pixel streaks falling in columns, with a green tip.`,Component:fr,element:(0,Sr.jsx)(fr,{})},{id:`rising-particles`,name:`Rising Particles`,kind:`WebGL`,weight:Jr,reducedMotion:`paused by the Lab`,blurb:`Soft grey motes drifting upward.`,Component:pr,element:(0,Sr.jsx)(pr,{})},{id:`thinking-dots`,name:`Thinking Dots`,kind:`WebGL`,weight:Jr,reducedMotion:`paused by the Lab`,blurb:`A dot grid that swells under a drifting cloud, green at its centre.`,Component:mr,element:(0,Sr.jsx)(mr,{})},{id:`blinking-dots`,name:`Blinking Dots`,kind:`WebGL`,weight:Jr,reducedMotion:`built in`,blurb:`Scattered dots that twinkle and drift.`,Component:hr,element:(0,Sr.jsx)(hr,{})},{id:`circuit-flash`,name:`Circuit Flash`,kind:`WebGL + 2D canvas overlay`,weight:Yr,reducedMotion:`built in`,blurb:`A dot-matrix field with tracking boxes and signals.`,Component:gr,element:(0,Sr.jsx)(gr,{})},{id:`dappled-light`,name:`Dappled Light`,kind:`WebGL`,weight:Yr,reducedMotion:`built in`,blurb:`Leaf shadows swaying on a sunlit wall.`,Component:_r,element:(0,Sr.jsx)(_r,{})},{id:`light-droplets`,name:`Light Droplets`,kind:`WebGL`,weight:Yr,reducedMotion:`paused by the Lab`,blurb:`Falling streaks in columns (inverted to ink on white).`,Component:yr,element:(0,Sr.jsx)(yr,{})},{id:`aurora-beam`,name:`Aurora Beam`,kind:`WebGL`,weight:Jr,reducedMotion:`paused by the Lab`,blurb:`A pale band of aurora light across the hero.`,Component:br,element:(0,Sr.jsx)(br,{})}],Zr=Object.fromEntries(Xr.map(e=>[e.id,e])),ur.__docgenInfo={description:``,methods:[],displayName:`LabContourTide`},dr.__docgenInfo={description:``,methods:[],displayName:`LabDottedWaves`},fr.__docgenInfo={description:``,methods:[],displayName:`LabPixelRain`},pr.__docgenInfo={description:``,methods:[],displayName:`LabRisingParticles`},mr.__docgenInfo={description:``,methods:[],displayName:`LabThinkingDots`},hr.__docgenInfo={description:``,methods:[],displayName:`LabBlinkingDots`},gr.__docgenInfo={description:``,methods:[],displayName:`LabCircuitFlash`},_r.__docgenInfo={description:``,methods:[],displayName:`LabDappledLight`},yr.__docgenInfo={description:``,methods:[],displayName:`LabLightDroplets`},br.__docgenInfo={description:``,methods:[],displayName:`LabAuroraBeam`}})))()}export{Qr as C,Fr as S,cr as T,fr as _,Vr as a,jr as b,Zr as c,hr as d,gr as f,yr as g,dr as h,Dr as i,Ur as l,_r as m,Lr as n,kr as o,ur as p,zr as r,Xr as s,Gr as t,br as u,pr as v,or as w,Nr as x,mr as y};