import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{E as n,G as r,K as i,W as a,n as o,r as s}from"./iframe-DVOkPUwT.js";import{n as c,t as l}from"./dist-B1ljAZPu.js";import{n as u,t as d}from"./justin-about-color-mrAo99-w.js";import{B as f,F as p,G as m,H as h,I as g,L as _,N as v,S as y,T as b,_ as x,a as S,c as C,g as w,i as T,j as E,k as D,l as O,n as k,o as ee,s as A,t as j,v as M,w as te}from"./three.module-rR__3-Zs.js";import{i as N,o as P,r as F,s as ne}from"./contour-tide-BOiyaDxH.js";import{f as I,h as L,m as R,n as re,t as ie,u as ae}from"./react-CwxpJajT.js";import{n as oe,t as se}from"./ep-macbook-Bu_qjD2I.js";import{a as ce,c as le,d as ue,f as de,i as fe,l as z,n as pe,o as me,r as he,s as ge,t as _e,u as B}from"./projects-DxFmK4fT.js";import{n as ve,t as V}from"./nimbus-studio-display-BB9VOeX3.js";import{C as ye,T as be}from"./backgrounds-Z1dHt3Dw.js";var xe;function Se(){return(Se=t((()=>{xe=new URL(`ep-ipad-keyboard-C9bd26LF.jpg`,import.meta.url).href})))()}var Ce;function we(){return(we=t((()=>{Ce=new URL(`nimbus-macbook-DZ_mJKnK.png`,import.meta.url).href})))()}var Te;function Ee(){return(Ee=t((()=>{Te=new URL(`tenfore-ipad-hands-opiVxBTU.png`,import.meta.url).href})))()}var H,U,De;function Oe(){return(Oe=t((()=>{H=a(),c(),U=n(),De=({image:e,title:t,description:n,width:r=240,height:i=320,maxRotation:a=20,maxTranslation:o=20,borderRadius:s=`16px`,className:c,contentClassName:u,onClick:d,href:f,target:p=`_self`,imageAlt:m,disableOnMobile:h=!1,ariaLabel:g,layers:_,staggerDelay:v=100,revealAnimation:y=`slide`,respectReducedMotion:b=!0,spotlight:x=!0,spotlightColor:S=`rgba(255, 255, 255, 0.5)`})=>{let C=(0,H.useRef)(null),w=(0,H.useRef)(null),T=(0,H.useRef)([]),E=(0,H.useRef)(null),[D,O]=(0,H.useState)(!1),[k,ee]=(0,H.useState)(!1),[A,j]=(0,H.useState)(!1),M=(0,H.useRef)({x:0,y:0,rotateX:0,rotateY:0}),te=(0,H.useRef)({x:0,y:0,rotateX:0,rotateY:0}),N=(0,H.useRef)(void 0);(0,H.useEffect)(()=>{if(!h)return;let e=()=>{ee(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<768)};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[h]),(0,H.useEffect)(()=>{if(!b)return;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=e=>j(e.matches);return t({matches:e.matches}),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[b]);let P=h&&k||A;(0,H.useEffect)(()=>{if(P)return;let e=(e,t,n)=>e+(t-e)*n,t=()=>{let n=M.current,r=te.current;r.x=e(r.x,n.x,.1),r.y=e(r.y,n.y,.1),r.rotateX=e(r.rotateX,n.rotateX,.1),r.rotateY=e(r.rotateY,n.rotateY,.1),w.current&&(w.current.style.transform=`rotateX(${r.rotateX}deg) rotateY(${r.rotateY}deg)`),_&&_.length>0?T.current.forEach((e,t)=>{if(e){let n=_[t].depth;e.style.transform=`translateX(${r.x*n}px) translateY(${r.y*n}px) scale(1.3)`}}):T.current[0]&&(T.current[0].style.transform=`translateX(${r.x}px) translateY(${r.y}px) scale(1.3)`),N.current=requestAnimationFrame(t)};return N.current=requestAnimationFrame(t),()=>{N.current&&cancelAnimationFrame(N.current)}},[P,_]);let F=(0,H.useCallback)(e=>{if(!C.current||P)return;let t=C.current.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=e.clientX-n,s=e.clientY-r;if(x&&E.current){let n=e.clientX-t.left,r=e.clientY-t.top;E.current.style.background=`radial-gradient(600px circle at ${n}px ${r}px, ${S} 0%, rgba(255, 255, 255, 0.1) 40%, transparent 100%)`}let c=i/(t.width/2),l=s/(t.height/2);M.current={x:c*-o,y:l*-o,rotateX:l*-a,rotateY:c*a}},[a,o,P,x,S]),ne=(0,H.useCallback)(()=>{O(!0),E.current&&(E.current.style.opacity=`1`)},[]),I=(0,H.useCallback)(()=>{O(!1),M.current={x:0,y:0,rotateX:0,rotateY:0},E.current&&(E.current.style.opacity=`0`)},[]),L=(0,H.useCallback)(()=>{f&&(p===`_blank`?window.open(f,p,`noopener,noreferrer`):window.location.href=f),d?.()},[f,p,d]),R=(0,H.useCallback)(e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),L())},[L]);return(0,U.jsx)(f?`a`:`div`,{...f?{href:f,target:p,rel:p===`_blank`?`noopener noreferrer`:void 0}:{},ref:C,className:l(`relative cursor-pointer focus:outline-none`,c),style:{width:`${r}px`,height:`${i}px`,perspective:`1000px`,borderRadius:s,overflow:`hidden`},onMouseMove:F,onMouseEnter:ne,onMouseLeave:I,onClick:d&&!f?L:void 0,onKeyDown:d||f?R:void 0,role:d||f?`button`:void 0,tabIndex:d||f?0:void 0,"aria-label":g||`${t} card`,children:(0,U.jsxs)(`div`,{ref:w,className:l(`relative w-full h-full bg-[#333]`,`transition-shadow duration-300 ease-out`),style:{borderRadius:s,transformStyle:`preserve-3d`,backfaceVisibility:`hidden`,WebkitBackfaceVisibility:`hidden`,willChange:`transform`,clipPath:`inset(0 round ${s})`,boxShadow:D?`0 20px 40px rgba(0,0,0,0.4)`:`0 10px 20px rgba(0,0,0,0.2)`},children:[(0,U.jsx)(`div`,{className:`absolute inset-0 overflow-hidden`,style:{borderRadius:s},children:_&&_.length>0?_.map((e,t)=>(0,U.jsx)(`div`,{ref:e=>{T.current[t]=e},className:`absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none`,style:{backgroundImage:`url(${e.image})`,zIndex:t,opacity:t===0?1:.6,backfaceVisibility:`hidden`,WebkitBackfaceVisibility:`hidden`}},t)):(0,U.jsx)(`div`,{ref:e=>{T.current[0]=e},className:`absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none`,style:{backgroundImage:`url(${e})`,backfaceVisibility:`hidden`,WebkitBackfaceVisibility:`hidden`}})}),x&&(0,U.jsx)(`div`,{ref:E,className:`absolute inset-0 pointer-events-none z-20 transition-opacity duration-300 ease-out opacity-0`,style:{mixBlendMode:`soft-light`,filter:`blur(2px)`}}),(0,U.jsxs)(`div`,{className:`absolute inset-0 z-30 flex flex-col justify-end p-6 bg-linear-to-t from-black/80 via-black/40 to-transparent`,children:[(0,U.jsx)(`h3`,{className:l(`text-2xl font-bold text-white mb-2 transform transition-all duration-500`,D?`translate-y-0 opacity-100`:`translate-y-4 opacity-90`),children:t}),n&&(0,U.jsx)(`p`,{className:l(`text-sm text-gray-200 transform transition-all duration-500 delay-75`,D?`translate-y-0 opacity-100`:`translate-y-4 opacity-0`),children:n})]})]})})},De.displayName=`DepthCard`,De.__docgenInfo={description:``,methods:[],displayName:`DepthCard`,props:{width:{defaultValue:{value:`240`,computed:!1},required:!1},height:{defaultValue:{value:`320`,computed:!1},required:!1},maxRotation:{defaultValue:{value:`20`,computed:!1},required:!1},maxTranslation:{defaultValue:{value:`20`,computed:!1},required:!1},borderRadius:{defaultValue:{value:`"16px"`,computed:!1},required:!1},target:{defaultValue:{value:`"_self"`,computed:!1},required:!1},disableOnMobile:{defaultValue:{value:`false`,computed:!1},required:!1},staggerDelay:{defaultValue:{value:`100`,computed:!1},required:!1},revealAnimation:{defaultValue:{value:`"slide"`,computed:!1},required:!1},respectReducedMotion:{defaultValue:{value:`true`,computed:!1},required:!1},spotlight:{defaultValue:{value:`true`,computed:!1},required:!1},spotlightColor:{defaultValue:{value:`"rgba(255, 255, 255, 0.5)"`,computed:!1},required:!1}}}})))()}var W,ke,Ae;function je(){return(je=t((()=>{ie(),W=a(),c(),ke=n(),Ae=({content:e,targets:t,onTargetClick:n,imagePosition:r=`above`,enterSpeed:i=.2,exitSpeed:a=.15,maxRotation:o=12,maxOffset:s=15,imageWidth:c=200,imageHeight:u=200,className:d,targetClassName:f,targetPadding:p=4,imageBorderRadius:m=`0.75rem`,showImageShadow:h=!0})=>{let[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(!1),b=(0,W.useRef)([]),x=(0,W.useRef)(null);(0,W.useEffect)(()=>{t.forEach(e=>{let t=new Image;t.src=e.imageUrl})},[t]);let S=R(0),C=R(0),w=R(0),T=R(0),E=R(0),D=I(S,{stiffness:250,damping:20}),O=I(C,{stiffness:250,damping:20}),k=I(w,{stiffness:150,damping:15}),ee=I(T,{stiffness:150,damping:15}),A=I(E,{stiffness:150,damping:15}),j=ae(()=>{let e=D.get(),t=ee.get();switch(r){case`left`:return e-c-24+t;case`right`:return e+24+t;default:return e-c/2+t}}),M=ae(()=>{let e=O.get(),t=A.get();switch(r){case`above`:return e-u-24+t;case`below`:return e+24+t;default:return e-u/2+t}}),te=(0,W.useCallback)((e,t)=>{x.current&&=(clearTimeout(x.current),null),v||(S.jump(t.clientX),C.jump(t.clientY),D.jump(t.clientX),O.jump(t.clientY),w.jump(0),k.jump(0),T.jump(0),ee.jump(0),E.jump(0),A.jump(0)),_(e),y(!0)},[v,S,C,D,O,w,k,T,ee,E,A]),N=(0,W.useCallback)((e,t)=>{if(g!==e)return;let n=t.clientX,r=t.clientY;S.set(n),C.set(r);let i=t.currentTarget.getBoundingClientRect(),a=i.left+i.width/2,c=i.top+i.height/2,l=n-a,u=r-c,d=Math.max(-o,Math.min(o,l/i.width*o*2)),f=Math.max(-s,Math.min(s,l/i.width*s*2)),p=Math.max(-s,Math.min(s,u/i.height*s*2));w.set(d),T.set(f),E.set(p)},[g,o,s,S,C,w,T,E]),P=(0,W.useCallback)(()=>{x.current=setTimeout(()=>{_(null),y(!1)},50)},[]),F=(0,W.useCallback)((e,t)=>{n?n(e,t):e.linkUrl&&window.open(e.linkUrl,`_blank`,`noopener,noreferrer`)},[n]);return(0,ke.jsxs)(`div`,{className:l(`relative`,d),children:[(()=>{let n=[],r=0,i=/\{(\d+)\}/g,a;for(;(a=i.exec(e))!==null;){let i=parseInt(a[1],10);if(a.index>r&&n.push(e.slice(r,a.index)),t[i]){let e=t[i];n.push((0,ke.jsx)(`span`,{ref:e=>{b.current[i]=e},onMouseEnter:e=>te(i,e),onMouseMove:e=>N(i,e),onMouseLeave:P,onClick:()=>F(e,i),className:l(`relative cursor-pointer transition-colors`,f),style:{padding:`${p}px`,margin:`-${p}px`},children:e.text},`target-${i}`))}r=a.index+a[0].length}return r<e.length&&n.push(e.slice(r)),n})(),(0,ke.jsx)(re.div,{initial:{opacity:0,scale:.85},animate:{opacity:+!!v,scale:v?1:.85},transition:{duration:v?i:a,ease:v?`easeOut`:`easeIn`},style:{position:`fixed`,left:0,top:0,x:j,y:M,width:c,height:u,rotate:k,pointerEvents:`none`,zIndex:9999,willChange:`transform, opacity`},children:(0,ke.jsx)(L,{mode:`popLayout`,initial:!1,children:g!==null&&t[g]&&(0,ke.jsx)(re.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.95},transition:{duration:.2,ease:`easeInOut`},className:`absolute top-0 left-0 w-full h-full`,children:(0,ke.jsx)(`img`,{src:t[g].imageUrl,alt:t[g].altText||t[g].text,width:c,height:u,className:l(`object-cover`,h&&`shadow-2xl`),style:{borderRadius:m,width:c,height:u}})},`image-${g}`)})})]})},Ae.displayName=`HoverPreview`,Ae.__docgenInfo={description:``,methods:[],displayName:`HoverPreview`,props:{content:{required:!0,tsType:{name:`string`},description:`Text content with placeholders for targets (use {0}, {1}, etc.)`},targets:{required:!0,tsType:{name:`Array`,elements:[{name:`HoverTarget`}],raw:`HoverTarget[]`},description:`Array of target configurations`},onTargetClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(target: HoverTarget, index: number) => void`,signature:{arguments:[{type:{name:`HoverTarget`},name:`target`},{type:{name:`number`},name:`index`}],return:{name:`void`}}},description:`Callback when a target is clicked`},imagePosition:{required:!1,tsType:{name:`union`,raw:`"above" | "below" | "left" | "right"`,elements:[{name:`literal`,value:`"above"`},{name:`literal`,value:`"below"`},{name:`literal`,value:`"left"`},{name:`literal`,value:`"right"`}]},description:`Position of the image relative to the target text`,defaultValue:{value:`"above"`,computed:!1}},enterSpeed:{required:!1,tsType:{name:`number`},description:`Enter animation duration in seconds`,defaultValue:{value:`0.2`,computed:!1}},exitSpeed:{required:!1,tsType:{name:`number`},description:`Exit animation duration in seconds`,defaultValue:{value:`0.15`,computed:!1}},maxRotation:{required:!1,tsType:{name:`number`},description:`Maximum rotation angle for the image (in degrees)`,defaultValue:{value:`12`,computed:!1}},maxOffset:{required:!1,tsType:{name:`number`},description:`Maximum offset for image movement (in pixels)`,defaultValue:{value:`15`,computed:!1}},imageWidth:{required:!1,tsType:{name:`number`},description:`Image width in pixels`,defaultValue:{value:`200`,computed:!1}},imageHeight:{required:!1,tsType:{name:`number`},description:`Image height in pixels`,defaultValue:{value:`200`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:`Additional CSS classes for the container`},targetClassName:{required:!1,tsType:{name:`string`},description:`Additional CSS classes for target text`},targetPadding:{required:!1,tsType:{name:`number`},description:`Padding around target text to expand hover area (in pixels)`,defaultValue:{value:`4`,computed:!1}},imageBorderRadius:{required:!1,tsType:{name:`string`},description:`Image border radius`,defaultValue:{value:`"0.75rem"`,computed:!1}},showImageShadow:{required:!1,tsType:{name:`boolean`},description:`Show shadow on image`,defaultValue:{value:`true`,computed:!1}}}}})))()}function Me(e){return Math.min(1024,Math.max(64,Math.ceil(Math.sqrt(Math.max(e,1)))))}function Ne(e){let[t,n]=(0,G.useState)(null);return(0,G.useEffect)(()=>{let t=!0,r=new f;return r.setCrossOrigin(`anonymous`),r.load(e,e=>{if(!t){e.dispose();return}let r=e.image,i=r.naturalWidth??r.width??1,a=r.naturalHeight??r.height??1;e.flipY=!1,e.generateMipmaps=!1,e.minFilter=y,e.magFilter=y,e.wrapS=C,e.wrapT=C,e.needsUpdate=!0,n({texture:e,aspect:i/Math.max(a,1)})}),()=>{t=!1}},[e]),(0,G.useEffect)(()=>()=>t?.texture.dispose(),[t]),t}function Pe(e){let[t,n]=(0,G.useState)(!0);return(0,G.useEffect)(()=>{let t=e.current;if(!t)return;let r=new IntersectionObserver(([e])=>n(e.isIntersecting),{threshold:.01});return r.observe(t),()=>r.disconnect()},[e]),t}function Fe({source:e,particleCount:t,particleSize:n,particleOpacity:r,speed:i,noiseScale:a,noiseStrength:o,damping:s,lifespan:c,showImage:l,imageOpacity:u,cursorInteraction:d,cursorStrength:f,cursorRadius:p,paused:g}){let{gl:y}=ne(),O=(0,G.useMemo)(()=>Me(t),[t]),k=(0,G.useRef)(null),A=(0,G.useRef)({targetX:q,targetY:q,lastX:q,lastY:q,velocityX:0,velocityY:0,engaged:!1}),j=(0,G.useRef)({time:0}),N=(0,G.useRef)(new h(1,1)),F=(0,G.useMemo)(()=>new v({glslVersion:x,vertexShader:Ue,fragmentShader:We,uniforms:{tMotion:{value:null},tLife:{value:null},uImage:{value:null},uResolution:{value:new h(1,1)},uImageAspect:{value:1},uPointSize:{value:4},uOpacity:{value:.5}},transparent:!0,depthTest:!1,depthWrite:!1,blending:1}),[]),I=(0,G.useMemo)(()=>new v({glslVersion:x,vertexShader:Be,fragmentShader:Ge,uniforms:{uImage:{value:null},uFrameAspect:{value:1},uImageAspect:{value:1},uOpacity:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1}),[]),L=(0,G.useRef)(null);(0,G.useEffect)(()=>(L.current={point:F,backdrop:I},()=>{F.dispose(),I.dispose(),L.current=null}),[F,I]);let R=(0,G.useMemo)(()=>{let e=O*O,t=new Float32Array(e*3);for(let n=0;n<e;n++)t[n*3]=(n%O+.5)/O,t[n*3+1]=(Math.floor(n/O)+.5)/O;let n=new S;return n.setAttribute(`position`,new T(t,3)),n},[O]);return(0,G.useEffect)(()=>()=>R.dispose(),[R]),(0,G.useEffect)(()=>{let e=y.getContext().getExtension(`EXT_color_buffer_float`)===null?M:w,t=()=>new m(O,O,{count:2,type:e,format:E,minFilter:b,magFilter:b,wrapS:C,wrapT:C,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),n=[t(),t()],r=new v({glslVersion:x,vertexShader:Be,fragmentShader:Ve,uniforms:{uResolution:{value:new h(1,1)},uLifespan:{value:400}},depthTest:!1,depthWrite:!1}),i=new v({glslVersion:x,vertexShader:Be,fragmentShader:He,uniforms:{tMotion:{value:null},tLife:{value:null},uResolution:{value:new h(1,1)},uPointer:{value:new h(q,q)},uPointerVelocity:{value:new h(0,0)},uTime:{value:0},uNoiseScale:{value:.004},uNoiseStrength:{value:.04},uDamping:{value:.98},uLifespan:{value:400},uPointerStrength:{value:.08},uPointerFalloff:{value:1e3}},depthTest:!1,depthWrite:!1}),a=new D(2,2),o=new te(a,i);o.frustumCulled=!1;let s=new _;return s.add(o),k.current={scene:s,camera:new ee,quad:o,seedMaterial:r,stepMaterial:i,buffers:n,front:0,seeded:!1,release:()=>{n.forEach(e=>e.dispose()),r.dispose(),i.dispose(),a.dispose()}},()=>{k.current?.release(),k.current=null}},[y,O]),(0,G.useEffect)(()=>{let e=y.domElement,t=A.current,n=n=>{let r=e.getBoundingClientRect(),i=y.getPixelRatio(),a=(n.clientX-r.left)*i,o=(n.clientY-r.top)*i;t.engaged||=(t.lastX=a,t.lastY=o,!0),t.targetX=a,t.targetY=o},r=()=>{t.engaged=!1,t.targetX=q,t.targetY=q,t.lastX=q,t.lastY=q,t.velocityX=0,t.velocityY=0};return e.addEventListener(`pointermove`,n),e.addEventListener(`pointerleave`,r),()=>{e.removeEventListener(`pointermove`,n),e.removeEventListener(`pointerleave`,r)}},[y]),P((t,l)=>{let m=k.current,h=L.current;if(!m||!h)return;let _=t.gl,v=_.getDrawingBufferSize(N.current),y=Math.max(v.x,1),b=Math.max(v.y,1),x=_.getPixelRatio(),S=A.current;if(d){let e=S.targetX-S.lastX,t=S.targetY-S.lastY;S.velocityX+=(e-S.velocityX)*.15,S.velocityY+=(t-S.velocityY)*.15}else S.velocityX=0,S.velocityY=0;S.lastX=S.targetX,S.lastY=S.targetY;let C=m.stepMaterial.uniforms;if(C.uResolution.value.set(y,b),C.uNoiseScale.value=a,C.uNoiseStrength.value=o,C.uDamping.value=s,C.uLifespan.value=c,C.uPointerStrength.value=d?f:0,C.uPointerFalloff.value=Math.max(p*x,1)**2,C.uPointer.value.set(S.targetX,S.targetY),C.uPointerVelocity.value.set(S.velocityX,S.velocityY),g||(j.current.time+=l*.05*i),C.uTime.value=j.current.time,m.seeded||=(m.seedMaterial.uniforms.uResolution.value.set(y,b),m.seedMaterial.uniforms.uLifespan.value=c,m.quad.material=m.seedMaterial,m.buffers.forEach(e=>{_.setRenderTarget(e),_.render(m.scene,m.camera)}),_.setRenderTarget(null),!0),!g){let e=m.buffers[m.front],t=m.buffers[1-m.front];C.tMotion.value=e.textures[0],C.tLife.value=e.textures[1],m.quad.material=m.stepMaterial,_.setRenderTarget(t),_.render(m.scene,m.camera),_.setRenderTarget(null),m.front=1-m.front}let w=m.buffers[m.front],T=h.point.uniforms;T.tMotion.value=w.textures[0],T.tLife.value=w.textures[1],T.uImage.value=e.texture,T.uResolution.value.set(y,b),T.uImageAspect.value=e.aspect,T.uPointSize.value=n*x,T.uOpacity.value=r;let E=h.backdrop.uniforms;E.uImage.value=e.texture,E.uFrameAspect.value=y/b,E.uImageAspect.value=e.aspect,E.uOpacity.value=u}),(0,K.jsxs)(K.Fragment,{children:[l&&(0,K.jsx)(`mesh`,{frustumCulled:!1,renderOrder:-1,material:I,children:(0,K.jsx)(`planeGeometry`,{args:[2,2]})}),(0,K.jsx)(`points`,{geometry:R,material:F,frustumCulled:!1,renderOrder:1})]})}var G,K,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,q,Ke;function qe(){return(qe=t((()=>{G=e(a(),1),N(),k(),c(),K=n(),Ie=`https://images.unsplash.com/photo-1460574283810-2aab119d8511?q=80&w=1726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`,Le=`
#define HASH_SCALE vec3(0.1031, 0.11369, 0.13787)

vec3 hash33(vec3 p) {
  p = fract(p * HASH_SCALE);
  p += dot(p, p.yxz + 19.19);
  return -1.0 + 2.0 * fract(vec3(
    (p.x + p.y) * p.z,
    (p.x + p.z) * p.y,
    (p.y + p.z) * p.x
  ));
}
`,Re=`
float flowNoise(vec3 p) {
  const float K1 = 0.333333333;
  const float K2 = 0.166666667;

  vec3 cell = floor(p + (p.x + p.y + p.z) * K1);
  vec3 d0 = p - (cell - (cell.x + cell.y + cell.z) * K2);
  vec3 edge = step(vec3(0.0), d0 - d0.yzx);
  vec3 o1 = edge * (1.0 - edge.zxy);
  vec3 o2 = 1.0 - edge.zxy * (1.0 - edge);
  vec3 d1 = d0 - (o1 - K2);
  vec3 d2 = d0 - (o2 - 2.0 * K2);
  vec3 d3 = d0 - (1.0 - 3.0 * K2);

  vec4 falloff = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
  vec4 weights = falloff * falloff * falloff * falloff * vec4(
    dot(d0, hash33(cell)),
    dot(d1, hash33(cell + o1)),
    dot(d2, hash33(cell + o2)),
    dot(d3, hash33(cell + 1.0))
  );

  return dot(vec4(31.316), weights);
}
`,ze=`
vec2 coverUv(vec2 uv, float frameAspect, float imageAspect) {
  bool wide = imageAspect > frameAspect;
  float scale = wide ? frameAspect / imageAspect : imageAspect / frameAspect;
  vec2 axis = wide ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  return (uv - 0.5) * (axis * scale + (1.0 - axis)) + 0.5;
}
`,Be=`precision highp float;

in vec3 position;
in vec2 uv;

out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}`,Ve=`precision highp float;

uniform vec2 uResolution;
uniform float uLifespan;

in vec2 vUv;

layout(location = 0) out vec4 outMotion;
layout(location = 1) out vec4 outLife;

${Le}

void main() {
  vec3 birth = hash33(vec3(vUv * 512.0, 1.0));
  vec3 jitter = hash33(vec3(vUv * 91.7, 7.3));

  vec2 origin = fract(birth.xy * 0.5 + 0.5);
  float span = uLifespan * (0.25 + 0.75 * fract(jitter.z * 0.5 + 0.5));

  outMotion = vec4(origin * uResolution, jitter.xy * 0.25);
  outLife = vec4(fract(birth.z * 0.5 + 0.5) * span, span, birth.xy);
}`,He=`precision highp float;

uniform sampler2D tMotion;
uniform sampler2D tLife;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform vec2 uPointerVelocity;
uniform float uTime;
uniform float uNoiseScale;
uniform float uNoiseStrength;
uniform float uDamping;
uniform float uLifespan;
uniform float uPointerStrength;
uniform float uPointerFalloff;

in vec2 vUv;

layout(location = 0) out vec4 outMotion;
layout(location = 1) out vec4 outLife;

${Le}
${Re}

void main() {
  vec4 motion = texture(tMotion, vUv);
  vec4 life = texture(tLife, vUv);

  vec2 pos = motion.xy;
  vec2 vel = motion.zw;
  float age = life.x + 1.0;
  float span = life.y;
  vec2 seed = life.zw;

  float angle = flowNoise(vec3(pos * uNoiseScale, uTime * 20.0 + age * 0.05)) * 6.2831853;
  vec2 flow = vec2(cos(angle), sin(angle)) * uNoiseStrength;

  vec2 offset = pos - uPointer;
  float proximity = uPointerFalloff / (dot(offset, offset) + uPointerFalloff);
  vec2 wake = uPointerVelocity * proximity * uPointerStrength;

  vel = vel * uDamping + flow + wake;
  pos += vel;

  bool spent = age >= span
    || pos.x < 0.0 || pos.x > uResolution.x
    || pos.y < 0.0 || pos.y > uResolution.y;

  if (spent) {
    vec3 rebirth = hash33(vec3(seed, uTime + age));
    float nextSpan = uLifespan * (0.25 + 0.75 * fract(rebirth.z * 0.5 + 0.5));
    outMotion = vec4(fract(rebirth.xy * 0.5 + 0.5) * uResolution, 0.0, 0.0);
    outLife = vec4(0.0, nextSpan, rebirth.xy);
  } else {
    outMotion = vec4(pos, vel);
    outLife = vec4(age, span, seed);
  }
}`,Ue=`precision highp float;

in vec3 position;

uniform sampler2D tMotion;
uniform sampler2D tLife;
uniform sampler2D uImage;
uniform vec2 uResolution;
uniform float uImageAspect;
uniform float uPointSize;
uniform float uOpacity;

out vec3 vTint;
out float vAlpha;

${ze}

void main() {
  vec4 motion = texture(tMotion, position.xy);
  vec4 life = texture(tLife, position.xy);

  float ratio = life.x / max(life.y, 1.0);
  float fade = smoothstep(0.0, 0.05, ratio) * (1.0 - smoothstep(0.85, 1.0, ratio));
  vec2 birthUv = fract(life.zw * 0.5 + 0.5);

  vTint = texture(uImage, coverUv(birthUv, uResolution.x / uResolution.y, uImageAspect)).rgb;
  vAlpha = fade * uOpacity;

  vec2 ndc = motion.xy / uResolution * 2.0 - 1.0;
  gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);
  gl_PointSize = smoothstep(1.0, 0.5, ratio) * uPointSize * fade;
}`,We=`precision highp float;

in vec3 vTint;
in float vAlpha;

out vec4 fragColor;

void main() {
  float mask = 1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5));
  fragColor = vec4(vTint, vAlpha * mask);
}`,Ge=`precision highp float;

uniform sampler2D uImage;
uniform float uFrameAspect;
uniform float uImageAspect;
uniform float uOpacity;

in vec2 vUv;

out vec4 fragColor;

${ze}

void main() {
  vec2 uv = coverUv(vec2(vUv.x, 1.0 - vUv.y), uFrameAspect, uImageAspect);
  fragColor = vec4(texture(uImage, uv).rgb, uOpacity);
}`,q=-1e5,Ke=({imageUrl:e=Ie,width:t=`100%`,height:n=`100%`,className:r,children:i,particleCount:a=5e5,particleSize:o=2,particleOpacity:s=.85,speed:c=1,noiseScale:u=5e-4,noiseStrength:d=.05,damping:f=.95,lifespan:p=200,showImage:m=!0,imageOpacity:h=1,backgroundColor:g=`#ffffff`,cursorInteraction:_=!0,cursorStrength:v=.1,cursorRadius:y=100,dpr:b=2,paused:x=!1})=>{let S=(0,G.useRef)(null),C=Ne(e),w=Pe(S);return(0,K.jsxs)(`div`,{ref:S,className:l(`relative overflow-hidden`,r),style:{width:t,height:n,backgroundColor:g},children:[(0,K.jsx)(F,{className:`absolute inset-0`,dpr:[1,Math.min(Math.max(b,1),2)],frameloop:w?`always`:`demand`,gl:{antialias:!1,alpha:!0,depth:!1,powerPreference:`high-performance`},children:C&&(0,K.jsx)(Fe,{source:C,particleCount:a,particleSize:o,particleOpacity:s,speed:c,noiseScale:u,noiseStrength:d,damping:f,lifespan:p,showImage:m,imageOpacity:h,cursorInteraction:_,cursorStrength:v,cursorRadius:y,paused:x})}),i&&(0,K.jsx)(`div`,{className:`relative z-10`,children:i})]})},Ke.__docgenInfo={description:``,methods:[],displayName:`ParticleImage`,props:{imageUrl:{required:!1,tsType:{name:`string`},description:`Image sampled for particle color and drawn behind the field`,defaultValue:{value:`"https://images.unsplash.com/photo-1460574283810-2aab119d8511?q=80&w=1726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"`,computed:!1}},width:{required:!1,tsType:{name:`union`,raw:`string | number`,elements:[{name:`string`},{name:`number`}]},description:`Container width`,defaultValue:{value:`"100%"`,computed:!1}},height:{required:!1,tsType:{name:`union`,raw:`string | number`,elements:[{name:`string`},{name:`number`}]},description:`Container height`,defaultValue:{value:`"100%"`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:`Additional CSS classes`},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:`Content rendered above the effect`},particleCount:{required:!1,tsType:{name:`number`},description:`Number of live particles, rounded up to a square simulation grid`,defaultValue:{value:`500000`,computed:!1}},particleSize:{required:!1,tsType:{name:`number`},description:`Particle diameter in CSS pixels`,defaultValue:{value:`2`,computed:!1}},particleOpacity:{required:!1,tsType:{name:`number`},description:`Peak particle opacity`,defaultValue:{value:`0.85`,computed:!1}},speed:{required:!1,tsType:{name:`number`},description:`Rate the flow field evolves`,defaultValue:{value:`1`,computed:!1}},noiseScale:{required:!1,tsType:{name:`number`},description:`Flow field frequency: lower means longer, smoother currents`,defaultValue:{value:`0.0005`,computed:!1}},noiseStrength:{required:!1,tsType:{name:`number`},description:`Acceleration applied along the flow field each frame`,defaultValue:{value:`0.05`,computed:!1}},damping:{required:!1,tsType:{name:`number`},description:`Velocity retained each frame: lower settles faster`,defaultValue:{value:`0.95`,computed:!1}},lifespan:{required:!1,tsType:{name:`number`},description:`Frames a particle lives before it respawns`,defaultValue:{value:`200`,computed:!1}},showImage:{required:!1,tsType:{name:`boolean`},description:`Draw the source image behind the particles`,defaultValue:{value:`true`,computed:!1}},imageOpacity:{required:!1,tsType:{name:`number`},description:`Opacity of the image behind the particles`,defaultValue:{value:`1`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:`Background fill color in hex`,defaultValue:{value:`"#ffffff"`,computed:!1}},cursorInteraction:{required:!1,tsType:{name:`boolean`},description:`Let pointer movement drag particles along with it`,defaultValue:{value:`true`,computed:!1}},cursorStrength:{required:!1,tsType:{name:`number`},description:`How much pointer momentum transfers to nearby particles`,defaultValue:{value:`0.1`,computed:!1}},cursorRadius:{required:!1,tsType:{name:`number`},description:`Radius of the pointer influence in CSS pixels`,defaultValue:{value:`100`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:`Maximum device pixel ratio`,defaultValue:{value:`2`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:`Freeze the simulation in place`,defaultValue:{value:`false`,computed:!1}}}}})))()}var J,Je,Ye;function Xe(){return(Xe=t((()=>{J=e(a(),1),k(),c(),Je=n(),Ye=({image:e,pixelSize:t=20,cursorRadius:n=200,falloff:r=.5,mode:i=`reveal`,smoothing:a=.15,autoDemo:o=!0,autoSpeed:s=.5,autoResumeDelay:c=1500,style:u,className:d=``})=>{let p=(0,J.useRef)(null),m=(0,J.useRef)(null),g=(0,J.useRef)(null),b=(0,J.useRef)(null),x=(0,J.useRef)(null),S=(0,J.useRef)(null),w=(0,J.useRef)(!0),T=(0,J.useRef)(null);return(0,J.useEffect)(()=>{let l=p.current;if(!l)return;let u=!1;class d{width=0;height=0;aspect=1;pixelRatio=1;container=null;renderer=null;clock=new O;time=0;delta=0;init(e){this.container=e,this.renderer=new j({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.resize()}resize(){if(!this.container||!this.renderer)return;let e=this.container.getBoundingClientRect();this.width=e.width,this.height=e.height,this.aspect=this.width/this.height,this.renderer.setSize(this.width,this.height)}update(){this.delta=this.clock.getDelta(),this.time+=this.delta}}let E=new d;class k{coords=new h(.5,.5);coords_old=new h(.5,.5);diff=new h(0,0);target=new h(.5,.5);smoothing=.15;container=null;docTarget=null;listenerTarget=null;isHoverInside=!1;hasUserControl=!1;isAutoActive=!1;takeoverActive=!1;takeoverStartTime=0;takeoverDuration=.25;takeoverFrom=new h;takeoverTo=new h;onInteract;_onMouseMove;_onTouchStart;_onTouchMove;_onTouchEnd;_onDocumentLeave;init(e){this.container=e;let t=(e.ownerDocument||document).defaultView;this.docTarget=e.ownerDocument||document,this.listenerTarget=t||window,this.smoothing=a,this._onMouseMove=this.onDocumentMouseMove.bind(this),this._onTouchStart=this.onDocumentTouchStart.bind(this),this._onTouchMove=this.onDocumentTouchMove.bind(this),this._onTouchEnd=this.onTouchEnd.bind(this),this._onDocumentLeave=this.onDocumentLeave.bind(this),this.listenerTarget.addEventListener(`mousemove`,this._onMouseMove,{passive:!0}),this.listenerTarget.addEventListener(`touchstart`,this._onTouchStart,{passive:!0}),this.listenerTarget.addEventListener(`touchmove`,this._onTouchMove,{passive:!0}),this.listenerTarget.addEventListener(`touchend`,this._onTouchEnd),this.docTarget.addEventListener(`mouseleave`,this._onDocumentLeave)}dispose(){this.listenerTarget&&this._onMouseMove&&this.listenerTarget.removeEventListener(`mousemove`,this._onMouseMove),this.listenerTarget&&this._onTouchStart&&this.listenerTarget.removeEventListener(`touchstart`,this._onTouchStart),this.listenerTarget&&this._onTouchMove&&this.listenerTarget.removeEventListener(`touchmove`,this._onTouchMove),this.listenerTarget&&this._onTouchEnd&&this.listenerTarget.removeEventListener(`touchend`,this._onTouchEnd),this.docTarget&&this._onDocumentLeave&&this.docTarget.removeEventListener(`mouseleave`,this._onDocumentLeave)}isPointInside(e,t){if(!this.container)return!1;let n=this.container.getBoundingClientRect();return e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom}updateHoverState(e,t){this.isHoverInside=this.isPointInside(e,t)}setCoordsFromClient(e,t){if(!this.container)return;let n=this.container.getBoundingClientRect(),r=(e-n.left)/n.width,i=(t-n.top)/n.height;this.setNormalized(r,i)}setNormalized(e,t){this.target.set(e,1-t)}onDocumentMouseMove(e){let t=e.clientX,n=e.clientY;if(this.updateHoverState(t,n),this.isHoverInside&&this.container){if(this.isAutoActive&&!this.hasUserControl&&!this.takeoverActive){let e=this.container.getBoundingClientRect(),r=(t-e.left)/e.width,i=(n-e.top)/e.height;this.takeoverFrom.copy(this.coords),this.takeoverTo.set(r,1-i),this.takeoverStartTime=performance.now(),this.takeoverActive=!0,this.hasUserControl=!0,this.isAutoActive=!1,this.onInteract&&this.onInteract()}else this.setCoordsFromClient(t,n),this.hasUserControl=!0,this.isAutoActive=!1,this.takeoverActive=!1,this.onInteract&&this.onInteract()}}onDocumentTouchStart(e){if(e.touches.length===0)return;let t=e.touches[0];this.updateHoverState(t.clientX,t.clientY),this.isHoverInside&&(this.setCoordsFromClient(t.clientX,t.clientY),this.onInteract&&this.onInteract())}onDocumentTouchMove(e){if(e.touches.length===0)return;let t=e.touches[0];this.updateHoverState(t.clientX,t.clientY),this.isHoverInside&&(this.setCoordsFromClient(t.clientX,t.clientY),this.hasUserControl=!0,this.isAutoActive=!1,this.takeoverActive=!1,this.onInteract&&this.onInteract())}onTouchEnd(){this.isHoverInside=!1}onDocumentLeave(){this.isHoverInside=!1}update(){if(this.takeoverActive){let e=(performance.now()-this.takeoverStartTime)/(this.takeoverDuration*1e3);if(e>=1)this.takeoverActive=!1,this.coords.copy(this.takeoverTo),this.target.copy(this.takeoverTo),this.coords_old.copy(this.coords),this.diff.set(0,0);else{let t=e*e*(3-2*e);this.coords.copy(this.takeoverFrom).lerp(this.takeoverTo,t)}}else this.coords.lerp(this.target,this.smoothing);this.diff.subVectors(this.coords,this.coords_old),this.coords_old.copy(this.coords)}}let A=new k;class M{mouse;manager;enabled;speed;resumeDelay;rampDurationMs;active=!1;current=new h(.5,.5);target=new h(.5,.5);lastTime=0;activationTime=0;margin=.15;_tmpDir=new h;constructor(e,t,n){if(this.mouse=e,this.manager=t,this.enabled=n.enabled,this.speed=n.speed,this.resumeDelay=n.resumeDelay,this.rampDurationMs=n.rampDuration*1e3,this.enabled){this.active=!0,this.activationTime=performance.now();let e=Math.random();e<.25?this.current.set(this.margin,.5):e<.5?this.current.set(1-this.margin,.5):e<.75?this.current.set(.5,this.margin):this.current.set(.5,1-this.margin);let t=new h(Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(.15);this.target.copy(this.current).add(t),this.target.x=Math.max(this.margin,Math.min(1-this.margin,this.target.x)),this.target.y=Math.max(this.margin,Math.min(1-this.margin,this.target.y)),this.mouse.coords.copy(this.current),this.mouse.coords_old.copy(this.current),this.mouse.isAutoActive=!0}}pickNewTarget(){let e=Math.random()*Math.PI*2,t=.2+Math.random()*.2;this.target.set(Math.cos(e)*t,Math.sin(e)*t).add(this.current),this.target.x=Math.max(this.margin,Math.min(1-this.margin,this.target.x)),this.target.y=Math.max(this.margin,Math.min(1-this.margin,this.target.y))}forceStop(){this.active=!1,this.mouse.isAutoActive=!1,this.lastTime=performance.now()}update(){if(!this.enabled)return;let e=performance.now();if(e-this.manager.lastUserInteraction<this.resumeDelay||this.mouse.isHoverInside){this.active&&this.forceStop();return}this.active||(this.active=!0,this.current.copy(this.mouse.coords),this.lastTime=e,this.activationTime=e,this.pickNewTarget(),this.mouse.takeoverActive=!0,this.mouse.takeoverStartTime=e,this.mouse.takeoverFrom.copy(this.mouse.coords),this.mouse.takeoverTo.copy(this.target)),this.mouse.isAutoActive=!0;let t=(e-this.lastTime)/1e3;this.lastTime=e,t>.2&&(t=.016);let n=this._tmpDir.subVectors(this.target,this.current),r=n.length();if(r<.01){this.pickNewTarget();return}n.normalize();let i=1;if(this.rampDurationMs>0){let t=Math.min(1,(e-this.activationTime)/this.rampDurationMs);i=t*t*(3-2*t)}let a=this.speed*t,o=Math.min(a*i,r);this.current.addScaledVector(n,o),this.mouse.setNormalized(this.current.x,this.current.y)}}class N{scene;camera;mesh;uniforms;constructor(e){this.scene=new _,this.camera=new ee,this.uniforms={uTexture:{value:e},uMouse:{value:new h(.5,.5)},uResolution:{value:new h(E.width,E.height)},uImageResolution:{value:new h(e.image?.width||e.source?.data?.width||1,e.image?.height||e.source?.data?.height||1)},uCursorRadius:{value:n},uFalloff:{value:r},uPixelSize:{value:t},uMode:{value:+(i===`pixelate`)}};let a=new v({vertexShader:`
      precision highp float;
      attribute vec3 position;
      attribute vec2 uv;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;

      uniform sampler2D uTexture;
      uniform vec2 uMouse;
      uniform vec2 uResolution;
      uniform vec2 uImageResolution;
      uniform float uCursorRadius;
      uniform float uFalloff;
      uniform float uPixelSize;
      uniform float uMode;

      vec2 getCoverUv(vec2 uv, vec2 texRes, vec2 canvasRes) {
        vec2 ratio = vec2(
          min((canvasRes.x / canvasRes.y) / (texRes.x / texRes.y), 1.0),
          min((canvasRes.y / canvasRes.x) / (texRes.y / texRes.x), 1.0)
        );

        vec2 newUv = vec2(
          uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
          uv.y * ratio.y + (1.0 - ratio.y) * 0.5
        );

        return newUv;
      }

      void main() {
        vec2 pixelCoord = vUv * uResolution;
        vec2 mousePixel = uMouse * uResolution;
        float dist = distance(pixelCoord, mousePixel);

        float radius = uCursorRadius;
        float innerRadius = radius * (1.0 - uFalloff);
        float blend = smoothstep(innerRadius, radius, dist);

        if (uMode < 0.5) {
          blend = 1.0 - blend;
        }

        vec2 coverUv = getCoverUv(vUv, uImageResolution, uResolution);

        vec4 normalColor = texture2D(uTexture, coverUv);

        vec2 pixelatedUv = coverUv;
        if (blend < 1.0) {
          vec2 gridSize = uImageResolution / uPixelSize;
          vec2 gridUv = floor(coverUv * gridSize) / gridSize;
          gridUv += 0.5 / gridSize;
          pixelatedUv = gridUv;
        }

        vec4 pixelatedColor = texture2D(uTexture, pixelatedUv);

        vec4 finalColor = mix(pixelatedColor, normalColor, blend);

        gl_FragColor = finalColor;
      }
    `,transparent:!0,uniforms:this.uniforms});this.mesh=new te(new D(2,2),a),this.scene.add(this.mesh)}resize(){this.uniforms.uResolution.value.set(E.width,E.height)}update(){this.uniforms.uMouse.value.copy(A.coords)}render(){E.renderer&&(E.renderer.setRenderTarget(null),E.renderer.render(this.scene,this.camera))}}class P{props;output;autoDriver;lastUserInteraction=performance.now()-1e4;running=!1;_loop=this.loop.bind(this);_resize=this.resize.bind(this);_onVisibility;constructor(e){this.props=e,E.init(e.$wrapper),A.init(e.$wrapper),A.onInteract=()=>{this.lastUserInteraction=performance.now(),this.autoDriver&&this.autoDriver.forceStop()},this.init(),window.addEventListener(`resize`,this._resize),this._onVisibility=()=>{document.hidden?this.pause():w.current&&this.start()},document.addEventListener(`visibilitychange`,this._onVisibility)}init(){if(E.renderer){if(this.props.$wrapper.prepend(E.renderer.domElement),this.output=new N(this.props.texture),this.autoDriver=new M(A,this,{enabled:o,speed:s,resumeDelay:c,rampDuration:.6}),this.autoDriver&&this.autoDriver.enabled)for(let e=0;e<3;e++)this.autoDriver.update(),A.update(),this.output.update();this.start()}}resize(){E.resize(),this.output.resize()}render(){this.autoDriver&&this.autoDriver.update(),A.update(),E.update(),this.output.update(),this.output.render()}loop(){this.running&&(this.render(),x.current=requestAnimationFrame(this._loop))}start(){this.running||(this.running=!0,this._loop())}pause(){this.running=!1,x.current!=null&&(cancelAnimationFrame(x.current),x.current=null)}dispose(){try{if(window.removeEventListener(`resize`,this._resize),this._onVisibility&&document.removeEventListener(`visibilitychange`,this._onVisibility),A.dispose(),E.renderer){let e=E.renderer.domElement;e&&e.parentNode&&e.parentNode.removeChild(e),E.renderer.dispose()}this.output.mesh.geometry.dispose(),this.output.mesh.material.dispose()}catch{}}}l.style.position=l.style.position||`relative`,l.style.overflow=l.style.overflow||`hidden`;let F=new f;F.crossOrigin=`anonymous`;let ne=e=>new Promise((t,n)=>{F.load(e,e=>{e.wrapS=C,e.wrapT=C,e.minFilter=y,e.magFilter=y,t(e)},void 0,e=>n(e))});return(async()=>{try{let t=await ne(e);if(u){t.dispose();return}T.current=t;let n=new P({$wrapper:l,texture:t});n.start(),m.current=n;let r=new IntersectionObserver(e=>{let t=e[0],n=t.isIntersecting&&t.intersectionRatio>0;w.current=n,m.current&&(n&&!document.hidden?m.current.start():m.current.pause())},{threshold:[0,.01,.1]});r.observe(l),b.current=r;let i=new ResizeObserver(()=>{m.current&&(S.current&&cancelAnimationFrame(S.current),S.current=requestAnimationFrame(()=>{m.current&&m.current.resize()}))});i.observe(l),g.current=i}catch{}})(),()=>{if(u=!0,x.current!=null&&cancelAnimationFrame(x.current),g.current)try{g.current.disconnect()}catch{}if(b.current)try{b.current.disconnect()}catch{}m.current&&m.current.dispose(),m.current=null,T.current&&=(T.current.dispose(),null)}},[e,t,n,r,i,a,o,s,c]),(0,Je.jsx)(`div`,{ref:p,className:l(`relative w-full h-full overflow-hidden`,d),style:u})},Ye.__docgenInfo={description:``,methods:[],displayName:`PixelateHover`,props:{image:{required:!0,tsType:{name:`string`},description:`Image URL to display`},pixelSize:{required:!1,tsType:{name:`number`},description:`Size of pixelation blocks (higher = larger pixels)`,defaultValue:{value:`20`,computed:!1}},cursorRadius:{required:!1,tsType:{name:`number`},description:`Radius of the cursor effect in pixels`,defaultValue:{value:`200`,computed:!1}},falloff:{required:!1,tsType:{name:`number`},description:`Softness of the transition falloff (0-1)`,defaultValue:{value:`0.5`,computed:!1}},mode:{required:!1,tsType:{name:`union`,raw:`"reveal" | "pixelate"`,elements:[{name:`literal`,value:`"reveal"`},{name:`literal`,value:`"pixelate"`}]},description:`Mode: "reveal" = starts pixelated, reveals on hover | "pixelate" = starts normal, pixelates on hover`,defaultValue:{value:`"reveal"`,computed:!1}},smoothing:{required:!1,tsType:{name:`number`},description:`Mouse smoothing/dampening factor (0-1, lower = smoother/slower)`,defaultValue:{value:`0.15`,computed:!1}},autoDemo:{required:!1,tsType:{name:`boolean`},description:`Enable auto-demo animation when idle`,defaultValue:{value:`true`,computed:!1}},autoSpeed:{required:!1,tsType:{name:`number`},description:`Speed of auto-demo movement`,defaultValue:{value:`0.5`,computed:!1}},autoResumeDelay:{required:!1,tsType:{name:`number`},description:`Delay before auto-demo resumes after user interaction (ms)`,defaultValue:{value:`1500`,computed:!1}},style:{required:!1,tsType:{name:`ReactCSSProperties`,raw:`React.CSSProperties`},description:``},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`""`,computed:!1}}}}})))()}var Y,X,Ze,Qe,Z,$e,et,tt,nt,rt;function it(){return(it=t((()=>{Y=a(),N(),k(),c(),X=n(),Ze=[`https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1470723710355-95304d8aece4?q=75&w=520&auto=format&fit=crop`,`https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=75&w=520&auto=format&fit=crop`],Qe=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},Z=(e,t,n)=>Math.min(n,Math.max(t,e)),$e=`
uniform vec2 uSize;
varying vec2 vPos;

void main() {
  vPos = position.xy * uSize;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,et=`
precision highp float;

uniform sampler2D uAtlas;
uniform vec2 uSize;
uniform float uRows;
uniform float uPitch;
uniform float uRowHeight;
uniform float uArch;
uniform float uPlaneWidth;
uniform float uLean;
uniform float uReach;
uniform float uEdge;
uniform float uAt;
uniform float uSpeed;
uniform float uVariance;
uniform float uAlternate;
uniform float uDim;
uniform float uTaper;
uniform float uGray;
uniform float uBright;
uniform float uReveal;
uniform float uFade;
uniform vec2 uPointer;
uniform float uFocusRadius;
uniform float uFocusStrength;

varying vec2 vPos;

float scatter(float seed) {
  float spun = sin(seed * 127.1 + 311.7) * 43758.5453;
  return spun - floor(spun);
}

void main() {
  float c = cos(uLean);
  float s = sin(uLean);
  vec2 q = vec2(vPos.x * c - vPos.y * s, vPos.x * s + vPos.y * c);

  float f = q.x / uPlaneWidth;
  float sy = q.y - (0.25 - f * f) * uArch;

  float middle = (uRows - 1.0) * 0.5;
  float row = floor(middle - sy / uPitch + 0.5);
  if (row < 0.0 || row > uRows - 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float reach = max(middle, 1.0);
  float away = abs(row - middle) / reach;
  float shrink = max(1.0 - uTaper * away, 0.05);
  float band = uRowHeight * shrink;

  float local = sy + (row - middle) * uPitch;
  float lip = band * 0.5;
  float rim = 1.0 - smoothstep(lip - 0.75, lip + 0.25, abs(local));
  if (rim < 0.002) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float swing = (scatter(row + 17.0) * 2.0 - 1.0) * uVariance;
  float flip = (uAlternate > 0.5 && mod(row, 2.0) > 0.5) ? -1.0 : 1.0;
  float pace = (1.0 + swing) * flip;

  float ux = q.x / shrink;
  float u = (ux + uAt * uSpeed * pace) / uReach + scatter(row + 3.0);
  float v = clamp(local / band + 0.5, uEdge, 1.0 - uEdge);

  vec4 texel = texture2D(uAtlas, vec2(u, v));
  float mass = texel.a;
  vec3 base = texel.rgb / max(mass, 0.0025);
  float lum = dot(base, vec3(0.2126, 0.7152, 0.0722));

  float glow = 0.0;
  if (uFocusStrength > 0.001 && uFocusRadius > 0.001) {
    float span = length(vPos - uPointer) / uFocusRadius;
    glow = uFocusStrength * (1.0 - smoothstep(0.35, 1.0, span));
  }

  float drain = clamp(uGray * (1.0 - glow), 0.0, 1.0);
  vec3 tone = mix(base, vec3(lum), drain) * uBright * (1.0 + glow * 0.28);

  float wash = 1.0;
  if (uFade > 0.001) {
    float edge = abs(vPos.x) / max(uSize.x * 0.5, 1.0);
    wash = 1.0 - smoothstep(1.0 - uFade * 2.0, 1.0, edge);
  }

  float veil = mass * rim * wash * uReveal * (1.0 - uDim * away);
  gl_FragColor = vec4(tone * veil, veil);
}
`,tt=(e,t,n,r,i,a,o)=>{e.save(),e.beginPath();let s=Math.min(o,i*.5,a*.5);typeof e.roundRect==`function`?e.roundRect(n,r,i,a,s):e.rect(n,r,i,a),e.clip();let c=t.naturalWidth/t.naturalHeight,l=i,u=i/c;u<a&&(u=a,l=a*c),e.drawImage(t,n+(i-l)*.5,r+(a-u)*.5,l,u),e.restore()},nt=({strip:e,size:t,planeWidth:n,rowHeight:r,rowGap:i,reelCount:a,atlasScale:o,tilt:s,arch:c,gray:l,bright:u,focusRadius:d,focusStrength:f,speed:p,speedVariance:m,alternate:g,dim:_,taper:v,veil:y,maxFps:b,advance:x})=>{let{invalidate:S}=ne(),C=(0,Y.useRef)(null),w=(0,Y.useRef)(0),T=(0,Y.useRef)(new h(1e5,1e5)),E=(0,Y.useMemo)(()=>[{uAtlas:{value:null},uSize:{value:new h(1,1)},uRows:{value:1},uPitch:{value:1},uRowHeight:{value:1},uArch:{value:0},uPlaneWidth:{value:1},uLean:{value:0},uReach:{value:1},uEdge:{value:0},uAt:{value:0},uSpeed:{value:1},uVariance:{value:0},uAlternate:{value:0},uDim:{value:0},uTaper:{value:0},uGray:{value:0},uBright:{value:1},uReveal:{value:0},uFade:{value:0},uPointer:{value:new h(1e5,1e5)},uFocusRadius:{value:0},uFocusStrength:{value:0}}],[]);return P((h,b)=>{let S=Math.min(b,.05),[E,D,O]=x(S);w.current+=(1-w.current)*Math.min(S*3.2,1),T.current.x+=(D-T.current.x)*Math.min(S*9,1),T.current.y+=(O-T.current.y)*Math.min(S*9,1);let k=C.current?.uniforms;k&&(k.uAtlas.value=e.texture,k.uSize.value.set(t.w,t.h),k.uRows.value=a,k.uPitch.value=r+i,k.uRowHeight.value=r,k.uArch.value=c,k.uPlaneWidth.value=n,k.uLean.value=s*Math.PI/180,k.uReach.value=Math.max(e.span*o,1),k.uEdge.value=e.edge,k.uAt.value=E,k.uSpeed.value=p,k.uVariance.value=m,k.uAlternate.value=+!!g,k.uDim.value=Z(_,0,1),k.uTaper.value=Z(v,0,1),k.uGray.value=l,k.uBright.value=u,k.uReveal.value=w.current,k.uFade.value=y,k.uPointer.value.copy(T.current),k.uFocusRadius.value=d,k.uFocusStrength.value=f)}),(0,Y.useEffect)(()=>{let e=1e3/Math.max(1,b),t=0,n=0,r=Math.min(4,e*.5),i=a=>{t=requestAnimationFrame(i),a-n<e-r||(n=a,S())};return t=requestAnimationFrame(i),()=>cancelAnimationFrame(t)},[S,b]),(0,X.jsxs)(`mesh`,{scale:[t.w,t.h,1],children:[(0,X.jsx)(`planeGeometry`,{args:[1,1]}),(0,X.jsx)(`shaderMaterial`,{ref:C,vertexShader:$e,fragmentShader:et,uniforms:E[0],transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1})]})},rt=({images:e=Ze,rows:t=6,rowHeight:n=92,rowGap:r=20,itemGap:i=16,maxAspect:a=2,minAspect:o=.6,tilt:s=7,arch:c=48,speed:u=1,speedVariance:d=.55,alternate:f=!1,autoScroll:m=26,inertia:h=.92,damping:_=.1,dragSensitivity:v=1.6,wheelSensitivity:b=1,radius:x=10,grayscale:S=.55,focusRadius:w=210,focusStrength:T=.85,fade:E=.12,dim:D=.35,taper:O=.12,brightness:k=1,backgroundColor:ee=`transparent`,interactive:j=!0,paused:M=!1,maxFps:te=60,dpr:N=1.25,className:P,children:ne})=>{let I=(0,Y.useRef)(null),L=(0,Y.useRef)({at:0,aim:0,push:0,held:!1}),R=(0,Y.useRef)({x:1e5,y:1e5,live:!1}),re=(0,Y.useRef)({left:0,top:0,width:0,height:0}),ie=(0,Y.useRef)(!1),[ae,oe]=(0,Y.useState)({w:0,h:0}),[se,ce]=(0,Y.useState)([]),[le,ue]=(0,Y.useState)(!1),de=(0,Y.useMemo)(()=>e.length>0?e:Ze,[e]);(0,Y.useEffect)(()=>{let e=!0,t=[],n=de.length;if(n!==0)return de.forEach(r=>{let i=new Image;i.crossOrigin=`anonymous`;let a=()=>{i.naturalWidth>0&&t.push(i),--n,n===0&&e&&ce(t)};i.onload=a,i.onerror=a,i.src=r}),()=>{e=!1}},[de]),(0,Y.useEffect)(()=>{let e=I.current;if(e){if(typeof ResizeObserver<`u`){let t=new ResizeObserver(([t])=>{re.current=e.getBoundingClientRect(),oe({w:Math.round(t.contentRect.width),h:Math.round(t.contentRect.height)})});return t.observe(e),()=>t.disconnect()}oe({w:e.clientWidth,h:e.clientHeight})}},[]),(0,Y.useEffect)(()=>{let e=I.current;if(!e||typeof IntersectionObserver>`u`){let e=requestAnimationFrame(()=>ue(!0));return()=>cancelAnimationFrame(e)}let t=new IntersectionObserver(([e])=>ue(e.isIntersecting),{rootMargin:`180px`});return t.observe(e),()=>t.disconnect()},[]),(0,Y.useEffect)(()=>{let e=I.current;if(!e)return;let t=()=>{re.current=e.getBoundingClientRect()};return t(),window.addEventListener(`scroll`,t,{passive:!0,capture:!0}),window.addEventListener(`resize`,t,{passive:!0}),()=>{window.removeEventListener(`scroll`,t,{capture:!0}),window.removeEventListener(`resize`,t)}},[]),(0,Y.useEffect)(()=>{if(typeof window>`u`||!window.matchMedia)return;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>{ie.current=e.matches};return t(),e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]);let fe=Z(Math.round(t),1,24),z=Math.max(24,n),pe=Math.max(.2,a),me=Z(o,.2,pe),he=z*pe,ge=Math.abs(s)*Math.PI/180,_e=Math.max(320,Math.round(ae.w/Math.max(Math.cos(ge),.25)+Math.tan(ge)*z*fe+he)),B=Math.max(32,Math.ceil(z/32)*32),ve=Math.max(512,Math.ceil(_e*B/z/512)*512),[V,ye]=(0,Y.useState)({height:B,span:ve});(0,Y.useEffect)(()=>{if(V.height===B&&V.span===ve)return;let e=setTimeout(()=>ye({height:B,span:ve}),160);return()=>clearTimeout(e)},[B,ve,V]);let be=z/V.height,xe=(0,Y.useMemo)(()=>{if(se.length===0)return[];let e=Z(N,1,1.6),t=[];for(let n=0;n<1;n+=1){let r=Math.round(Qe(n+1)*se.length),a=[],o=0,s=0;for(;(o<V.span||a.length<3)&&s<64;){let e=se[(r+s)%se.length],t=e.naturalWidth/e.naturalHeight,n=Math.round(V.height*Z(t,me,pe));a.push({art:e,width:n}),o+=n+i,s+=1}let c=document.createElement(`canvas`);c.width=Math.max(2,Math.round(o*e)),c.height=Math.max(2,Math.round(V.height*e));let l=c.getContext(`2d`);if(!l)continue;l.scale(e,e);let u=c.height/e,d=0;a.forEach(e=>{tt(l,e.art,d,0,e.width,u,x),d+=e.width+i});let f=new A(c);f.wrapS=p,f.wrapT=C,f.minFilter=y,f.magFilter=y,f.generateMipmaps=!1,f.premultiplyAlpha=!0,f.colorSpace=g,t.push({texture:f,span:o,edge:.5/c.height})}return t},[se,V,pe,me,i,x,N]);(0,Y.useEffect)(()=>()=>{xe.forEach(e=>e.texture.dispose())},[xe]);let Se=(0,Y.useCallback)(e=>{let t=L.current,n=R.current,r=e*60;t.held||(t.aim+=t.push*r,t.push*=Z(h,0,.995)**+r,Math.abs(t.push)<.4&&(t.push=0)),!M&&!ie.current&&(t.aim+=m*e);let i=t.held?.3:Z(_,.01,1);return t.at+=(t.aim-t.at)*(1-(1-i)**r),[t.at,n.live?n.x:1e5,n.live?n.y:1e5]},[h,_,m,M]),Ce=(0,Y.useCallback)((e,t)=>{L.current.aim+=e,L.current.push=t},[]);(0,Y.useEffect)(()=>{let e=I.current;if(!e||!j)return;let t=e=>{let t=re.current;R.current.x=e.clientX-t.left-t.width*.5,R.current.y=t.height*.5-(e.clientY-t.top),R.current.live=!0},n=e=>{let t=e.deltaY+e.deltaX;t!==0&&(e.preventDefault(),Ce(t*b,t*.15*b))},r=-1,i=0,a=0,o=t=>{r=t.pointerId,i=t.clientX,a=t.clientY,L.current.held=!0,L.current.push=0,e.setPointerCapture(t.pointerId)},s=e=>{if(t(e),e.pointerId!==r)return;let n=(e.clientY-a-(e.clientX-i))*v;i=e.clientX,a=e.clientY,L.current.aim+=n,L.current.push=n*.25},c=t=>{t.pointerId===r&&(r=-1,L.current.held=!1,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId))},l=()=>{R.current.live=!1},u=e=>{e.key===`ArrowRight`?(e.preventDefault(),Ce(60,9)):e.key===`ArrowLeft`&&(e.preventDefault(),Ce(-60,-9))};return e.addEventListener(`wheel`,n,{passive:!1}),e.addEventListener(`pointerdown`,o),e.addEventListener(`pointermove`,s),e.addEventListener(`pointerup`,c),e.addEventListener(`pointercancel`,c),e.addEventListener(`pointerleave`,l),e.addEventListener(`keydown`,u),()=>{e.removeEventListener(`wheel`,n),e.removeEventListener(`pointerdown`,o),e.removeEventListener(`pointermove`,s),e.removeEventListener(`pointerup`,c),e.removeEventListener(`pointercancel`,c),e.removeEventListener(`pointerleave`,l),e.removeEventListener(`keydown`,u)}},[j,b,v,Ce]);let we=Z(E,0,.5);return(0,X.jsxs)(`div`,{ref:I,tabIndex:j?0:-1,className:l(`relative touch-none overflow-hidden outline-none select-none`,j&&`cursor-grab active:cursor-grabbing`,P),style:{background:ee},children:[(0,X.jsx)(`div`,{className:`absolute inset-0`,children:le&&xe.length>0&&ae.w>0?(0,X.jsx)(F,{orthographic:!0,camera:{position:[0,0,100],zoom:1,near:.1,far:500},dpr:Z(N,.75,1.5),gl:{antialias:!1,alpha:!0,depth:!1,stencil:!1,powerPreference:`high-performance`},frameloop:`demand`,children:(0,X.jsx)(nt,{strip:xe[0],size:ae,planeWidth:_e,rowHeight:z,rowGap:r,reelCount:fe,atlasScale:be,tilt:s,arch:c,gray:Z(S,0,1),bright:k,focusRadius:w,focusStrength:Z(T,0,1),speed:u,speedVariance:d,alternate:f,dim:D,taper:O,veil:we,maxFps:te,advance:Se})}):null}),ne?(0,X.jsx)(`div`,{className:`pointer-events-none relative z-10 h-full w-full`,children:ne}):null]})},rt.__docgenInfo={description:``,methods:[],displayName:`ReelGallery`,props:{images:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Image URLs spread across the reels`,defaultValue:{value:`[
  "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470723710355-95304d8aece4?q=75&w=520&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=75&w=520&auto=format&fit=crop",
]`,computed:!1}},rows:{required:!1,tsType:{name:`number`},description:`Number of stacked reels`,defaultValue:{value:`6`,computed:!1}},rowHeight:{required:!1,tsType:{name:`number`},description:`Height of every plate in pixels`,defaultValue:{value:`92`,computed:!1}},rowGap:{required:!1,tsType:{name:`number`},description:`Vertical space between reels in pixels`,defaultValue:{value:`20`,computed:!1}},itemGap:{required:!1,tsType:{name:`number`},description:`Horizontal space between plates in pixels`,defaultValue:{value:`16`,computed:!1}},maxAspect:{required:!1,tsType:{name:`number`},description:`Widest a plate may get, as a multiple of its height`,defaultValue:{value:`2`,computed:!1}},minAspect:{required:!1,tsType:{name:`number`},description:`Narrowest a plate may get, as a multiple of its height`,defaultValue:{value:`0.6`,computed:!1}},tilt:{required:!1,tsType:{name:`number`},description:`Angle the whole stack leans by, in degrees`,defaultValue:{value:`7`,computed:!1}},arch:{required:!1,tsType:{name:`number`},description:`How far each reel arches across the frame, in pixels`,defaultValue:{value:`48`,computed:!1}},speed:{required:!1,tsType:{name:`number`},description:`Master multiplier on how far input travels`,defaultValue:{value:`1`,computed:!1}},speedVariance:{required:!1,tsType:{name:`number`},description:`How much reel speeds differ from one another, 0 to 1`,defaultValue:{value:`0.55`,computed:!1}},alternate:{required:!1,tsType:{name:`boolean`},description:`Send every other reel the opposite way`,defaultValue:{value:`false`,computed:!1}},autoScroll:{required:!1,tsType:{name:`number`},description:`Pixels per second the reels drift on their own`,defaultValue:{value:`26`,computed:!1}},inertia:{required:!1,tsType:{name:`number`},description:`How long a flick keeps gliding, 0 to 1`,defaultValue:{value:`0.92`,computed:!1}},damping:{required:!1,tsType:{name:`number`},description:`How quickly the reels catch up to input, 0 to 1`,defaultValue:{value:`0.1`,computed:!1}},dragSensitivity:{required:!1,tsType:{name:`number`},description:`How far a drag pushes the reels`,defaultValue:{value:`1.6`,computed:!1}},wheelSensitivity:{required:!1,tsType:{name:`number`},description:`How far a wheel notch pushes the reels`,defaultValue:{value:`1`,computed:!1}},radius:{required:!1,tsType:{name:`number`},description:`Corner radius of a plate in pixels`,defaultValue:{value:`10`,computed:!1}},grayscale:{required:!1,tsType:{name:`number`},description:`How desaturated plates sit at rest, 0 to 1`,defaultValue:{value:`0.55`,computed:!1}},focusRadius:{required:!1,tsType:{name:`number`},description:`Radius of the colour spotlight under the cursor, in pixels`,defaultValue:{value:`210`,computed:!1}},focusStrength:{required:!1,tsType:{name:`number`},description:`How much the spotlight restores colour and light, 0 to 1`,defaultValue:{value:`0.85`,computed:!1}},fade:{required:!1,tsType:{name:`number`},description:`How far the left and right edges fade out, 0 to 0.5`,defaultValue:{value:`0.12`,computed:!1}},dim:{required:!1,tsType:{name:`number`},description:`How much the outer reels dim, 0 to 1`,defaultValue:{value:`0.35`,computed:!1}},taper:{required:!1,tsType:{name:`number`},description:`How much the outer reels shrink, 0 to 1`,defaultValue:{value:`0.12`,computed:!1}},brightness:{required:!1,tsType:{name:`number`},description:`Overall brightness of the plates`,defaultValue:{value:`1`,computed:!1}},backgroundColor:{required:!1,tsType:{name:`string`},description:`Backdrop colour behind the reels`,defaultValue:{value:`"transparent"`,computed:!1}},interactive:{required:!1,tsType:{name:`boolean`},description:`Let the wheel, drag and arrow keys drive the reels`,defaultValue:{value:`true`,computed:!1}},paused:{required:!1,tsType:{name:`boolean`},description:`Freeze the drift`,defaultValue:{value:`false`,computed:!1}},maxFps:{required:!1,tsType:{name:`number`},description:`Highest frame rate the reels redraw at`,defaultValue:{value:`60`,computed:!1}},dpr:{required:!1,tsType:{name:`number`},description:`Pixel ratio ceiling`,defaultValue:{value:`1.25`,computed:!1}},className:{required:!1,tsType:{name:`string`},description:``},children:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}var Q,at,ot,$,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt;function St(){return(St=t((()=>{r(),o(),d(),oe(),Se(),we(),V(),Ee(),de(),z(),ge(),ce(),he(),Oe(),je(),qe(),Xe(),it(),pe(),ye(),Q=n(),i(),{expect:at}=__STORYBOOK_MODULE_TEST__,ot=s.meta({title:`Effects Lab/Images & Cards`,parameters:{layout:`fullscreen`}}),$=(e,t,n)=>({control:{type:`range`,min:e,max:t,step:n}}),st=e=>({control:{type:`inline-radio`},options:e}),ct=`font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase`,lt={Nimbus:le,"TenFore Golf":fe,EventPipe:ue,"Meraki Spa":B,"Rollin' Asia":me},ut=ot.story({args:{image:le,mode:`reveal`,pixelSize:18,cursorRadius:160,falloff:.5,smoothing:.12,autoDemo:!0,autoSpeed:.6},argTypes:{image:{control:{type:`select`},options:Object.keys(lt),mapping:lt},mode:st([`reveal`,`pixelate`]),pixelSize:$(2,60,1),cursorRadius:$(40,400,5),falloff:$(0,1,.05),smoothing:$(.01,1,.01),autoSpeed:$(0,3,.05)},render:function(e){let t=be();return(0,Q.jsxs)(`div`,{className:`mx-auto w-full max-w-[720px] px-6 py-12`,children:[(0,Q.jsx)(`p`,{className:ct,children:`Pixelate Hover · move the pointer over the cover`}),(0,Q.jsx)(`div`,{className:`mt-4 aspect-[4/3] w-full overflow-hidden border border-border/60`,"data-testid":`pixelate-cover`,children:(0,Q.jsx)(Ye,{...e,image:e.image,autoDemo:e.autoDemo&&!t,className:`size-full`})}),(0,Q.jsxs)(`p`,{className:`mt-2.5 text-sm`,children:[(0,Q.jsx)(`span`,{className:`text-foreground`,children:`Nimbus`}),(0,Q.jsx)(`span`,{className:`mx-1.5 text-muted-foreground/60`,children:`/`}),(0,Q.jsx)(`span`,{className:`text-muted-foreground`,children:`Contract 2026`})]})]})},play:async({canvas:e})=>{await at(e.getByTestId(`pixelate-cover`)).toBeVisible()}}),dt=ot.story({args:{content:`Selected work: {0}, {1} and {2}.`,imagePosition:`below`,imageWidth:320,imageHeight:240,maxRotation:6,maxOffset:16,enterSpeed:.35,exitSpeed:.2,imageBorderRadius:`4px`,showImageShadow:!0},argTypes:{imagePosition:st([`above`,`below`,`left`,`right`]),imageWidth:$(160,520,10),imageHeight:$(120,400,10),maxRotation:$(0,20,1),maxOffset:$(0,60,1),enterSpeed:$(.05,1.5,.05),exitSpeed:$(.05,1.5,.05)},render:e=>(0,Q.jsxs)(`div`,{className:`mx-auto w-full max-w-[1040px] px-6 pt-24 pb-[420px]`,children:[(0,Q.jsx)(`p`,{className:ct,children:`Hover Preview · hover a project name`}),(0,Q.jsx)(`div`,{className:`mt-6 max-w-[20ch] font-heading text-4xl leading-[1.2] tracking-tight text-foreground/90 sm:text-6xl`,children:(0,Q.jsx)(Ae,{...e,content:e.content,targetClassName:`text-brand underline decoration-1 underline-offset-8`,targets:[{text:`Nimbus`,imageUrl:le,altText:`Nimbus cover`},{text:`TenFore Golf`,imageUrl:fe,altText:`TenFore Golf cover`},{text:`EventPipe`,imageUrl:ue,altText:`EventPipe cover`}]})})]}),play:async({canvas:e,userEvent:t})=>{let n=e.getByText(`Nimbus`);await at(n).toBeVisible(),await t.hover(n)}}),ft=[le,fe,ue,B,me,Ce,ve,se,xe,Te],pt=ot.story({args:{rows:3,rowHeight:190,rowGap:14,itemGap:14,tilt:-6,arch:0,autoScroll:18,alternate:!0,grayscale:.4,focusRadius:260,focusStrength:1,fade:.12,dim:.15,radius:4,backgroundColor:`#ffffff`},argTypes:{rows:$(1,5,1),rowHeight:$(80,320,5),rowGap:$(0,60,1),itemGap:$(0,60,1),tilt:$(-30,30,1),arch:$(-200,200,5),autoScroll:$(0,120,1),grayscale:$(0,1,.05),focusRadius:$(60,600,10),focusStrength:$(0,1,.05),fade:$(0,.5,.01),dim:$(0,1,.05),radius:$(0,32,1)},render:e=>(0,Q.jsxs)(`div`,{className:`flex w-full flex-col gap-4 py-10`,children:[(0,Q.jsx)(`p`,{className:`${ct} px-6`,children:`Reel Gallery · covers and mockups · drag or scroll`}),(0,Q.jsx)(`div`,{className:`h-[680px] w-full`,"data-testid":`reel`,children:(0,Q.jsx)(rt,{...e,images:ft,className:`size-full`})})]}),play:async({canvas:e})=>{await at(e.getByTestId(`reel`)).toBeVisible()}}),mt={"About photo":u,...lt},ht=ot.story({args:{imageUrl:u,particleCount:12e4,particleSize:1.4,particleOpacity:.9,speed:.6,noiseScale:1,noiseStrength:.6,showImage:!0,imageOpacity:.45,backgroundColor:`#ffffff`,cursorInteraction:!0},argTypes:{imageUrl:{control:{type:`select`},options:Object.keys(mt),mapping:mt},particleCount:$(5e3,2e5,5e3),particleSize:$(.5,6,.1),particleOpacity:$(0,1,.05),speed:$(0,3,.05),noiseScale:$(.1,4,.05),noiseStrength:$(0,3,.05),imageOpacity:$(0,1,.05),backgroundColor:{control:{type:`color`}}},render:function(e){let t=be();return(0,Q.jsxs)(`div`,{className:`mx-auto w-full max-w-[720px] px-6 py-12`,children:[(0,Q.jsx)(`p`,{className:ct,children:`Particle Image · move the pointer through it`}),(0,Q.jsx)(`div`,{className:`mt-4 aspect-[4/3] w-full overflow-hidden border border-border/60`,"data-testid":`particle-image`,children:(0,Q.jsx)(Ke,{...e,paused:t||e.paused,width:`100%`,height:`100%`})})]})},play:async({canvas:e})=>{await at(e.getByTestId(`particle-image`)).toBeVisible()}}),gt=`[&_.z-30]:from-black/65 [&_.z-30]:via-black/0 [&_.z-30]:via-45%`,_t={width:320,height:240,maxRotation:10,maxTranslation:12,borderRadius:`6px`,spotlight:!0,revealAnimation:`slide`},vt={width:$(200,520,10),height:$(160,520,10),maxRotation:$(0,30,1),maxTranslation:$(0,40,1),revealAnimation:st([`slide`,`fade`,`scale`,`none`])},yt=ot.story({args:_t,argTypes:vt,render:e=>(0,Q.jsxs)(`div`,{className:`mx-auto w-full max-w-[1100px] px-6 py-16`,children:[(0,Q.jsx)(`p`,{className:ct,children:`Depth Card · hover a card`}),(0,Q.jsx)(`ul`,{className:`mt-6 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3`,children:_e.slice(0,3).map(t=>(0,Q.jsx)(`li`,{children:(0,Q.jsx)(De,{...e,title:t.name,description:`${t.kind} ${t.year}`,image:t.image,imageAlt:``,className:gt})},t.id))})]}),play:async({canvas:e})=>{await at(e.getByRole(`heading`,{name:`EventPipe`})).toBeVisible()}}),bt=ot.story({args:{..._t,width:480,height:360,maxRotation:6,maxTranslation:8},argTypes:vt,render:e=>(0,Q.jsxs)(`div`,{className:`mx-auto w-full max-w-[1040px] px-6 py-16`,children:[(0,Q.jsx)(`p`,{className:ct,children:`Project grid idea · depth cards`}),(0,Q.jsx)(`ul`,{className:`mt-6 grid grid-cols-1 justify-items-center gap-x-4 gap-y-8 md:grid-cols-2`,children:_e.map(t=>(0,Q.jsx)(`li`,{children:(0,Q.jsx)(De,{...e,title:t.name,description:`${t.kind} ${t.year}`,image:t.image,imageAlt:``,className:gt})},t.id))})]}),play:async({canvas:e})=>{await at(e.getAllByRole(`heading`,{level:3})).toHaveLength(_e.length)}}),xt=[`PixelateHoverCover`,`HoverPreviewSentence`,`ReelGalleryCovers`,`ParticleImagePortrait`,`DepthCards`,`ProjectGridIdeas`],ut.input.parameters={...ut.input.parameters,docs:{...ut.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    image: nimbusCover,
    mode: 'reveal',
    pixelSize: 18,
    cursorRadius: 160,
    falloff: 0.5,
    smoothing: 0.12,
    autoDemo: true,
    autoSpeed: 0.6,
  },
  argTypes: {
    image: { control: { type: 'select' as const }, options: Object.keys(COVERS), mapping: COVERS },
    mode: radio(['reveal', 'pixelate']),
    pixelSize: range(2, 60, 1),
    cursorRadius: range(40, 400, 5),
    falloff: range(0, 1, 0.05),
    smoothing: range(0.01, 1, 0.01),
    autoSpeed: range(0, 3, 0.05),
  },
  render: function Render(args) {
    const reduced = usePrefersReducedMotion();
    return (
      <div className="mx-auto w-full max-w-[720px] px-6 py-12">
        <p className={LABEL}>Pixelate Hover · move the pointer over the cover</p>
        <div className="mt-4 aspect-[4/3] w-full overflow-hidden border border-border/60" data-testid="pixelate-cover">
          <PixelateHover {...args} image={args.image} autoDemo={args.autoDemo && !reduced} className="size-full" />
        </div>
        <p className="mt-2.5 text-sm">
          <span className="text-foreground">Nimbus</span>
          <span className="mx-1.5 text-muted-foreground/60">/</span>
          <span className="text-muted-foreground">Contract 2026</span>
        </p>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('pixelate-cover')).toBeVisible();
  },
})`,...ut.input.parameters?.docs?.source},description:{story:`A project cover that starts pixelated and resolves under the cursor (or the reverse). WebGL.`,...ut.input.parameters?.docs?.description}}},dt.input.parameters={...dt.input.parameters,docs:{...dt.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    content: 'Selected work: {0}, {1} and {2}.',
    imagePosition: 'below',
    imageWidth: 320,
    imageHeight: 240,
    maxRotation: 6,
    maxOffset: 16,
    enterSpeed: 0.35,
    exitSpeed: 0.2,
    imageBorderRadius: '4px',
    showImageShadow: true,
  },
  argTypes: {
    imagePosition: radio(['above', 'below', 'left', 'right']),
    imageWidth: range(160, 520, 10),
    imageHeight: range(120, 400, 10),
    maxRotation: range(0, 20, 1),
    maxOffset: range(0, 60, 1),
    enterSpeed: range(0.05, 1.5, 0.05),
    exitSpeed: range(0.05, 1.5, 0.05),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[1040px] px-6 pt-24 pb-[420px]">
      <p className={LABEL}>Hover Preview · hover a project name</p>
      <div className="mt-6 max-w-[20ch] font-heading text-4xl leading-[1.2] tracking-tight text-foreground/90 sm:text-6xl">
        <HoverPreview
          {...args}
          content={args.content}
          targetClassName="text-brand underline decoration-1 underline-offset-8"
          targets={[
            { text: 'Nimbus', imageUrl: nimbusCover, altText: 'Nimbus cover' },
            { text: 'TenFore Golf', imageUrl: tenforeCover, altText: 'TenFore Golf cover' },
            { text: 'EventPipe', imageUrl: eventpipeCover, altText: 'EventPipe cover' },
          ]}
        />
      </div>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const target = canvas.getByText('Nimbus');
    await expect(target).toBeVisible();
    await userEvent.hover(target);
  },
})`,...dt.input.parameters?.docs?.source},description:{story:`A sentence naming three projects; hovering a name floats its cover next to the cursor.`,...dt.input.parameters?.docs?.description}}},pt.input.parameters={...pt.input.parameters,docs:{...pt.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    rows: 3,
    rowHeight: 190,
    rowGap: 14,
    itemGap: 14,
    tilt: -6,
    arch: 0,
    autoScroll: 18,
    alternate: true,
    grayscale: 0.4,
    focusRadius: 260,
    focusStrength: 1,
    fade: 0.12,
    dim: 0.15,
    radius: 4,
    backgroundColor: '#ffffff',
  },
  argTypes: {
    rows: range(1, 5, 1),
    rowHeight: range(80, 320, 5),
    rowGap: range(0, 60, 1),
    itemGap: range(0, 60, 1),
    tilt: range(-30, 30, 1),
    arch: range(-200, 200, 5),
    autoScroll: range(0, 120, 1),
    grayscale: range(0, 1, 0.05),
    focusRadius: range(60, 600, 10),
    focusStrength: range(0, 1, 0.05),
    fade: range(0, 0.5, 0.01),
    dim: range(0, 1, 0.05),
    radius: range(0, 32, 1),
  },
  render: (args) => (
    <div className="flex w-full flex-col gap-4 py-10">
      <p className={\`\${LABEL} px-6\`}>Reel Gallery · covers and mockups · drag or scroll</p>
      <div className="h-[680px] w-full" data-testid="reel">
        <ReelGallery {...args} images={REEL_IMAGES} className="size-full" />
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('reel')).toBeVisible();
  },
})`,...pt.input.parameters?.docs?.source},description:{story:`Covers and device mockups on stacked reels: drag, scroll or use the arrow keys. WebGL.`,...pt.input.parameters?.docs?.description}}},ht.input.parameters={...ht.input.parameters,docs:{...ht.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    imageUrl: aboutPhoto,
    particleCount: 120000,
    particleSize: 1.4,
    particleOpacity: 0.9,
    speed: 0.6,
    noiseScale: 1,
    noiseStrength: 0.6,
    showImage: true,
    imageOpacity: 0.45,
    backgroundColor: '#ffffff',
    cursorInteraction: true,
  },
  argTypes: {
    imageUrl: { control: { type: 'select' as const }, options: Object.keys(PARTICLE_IMAGES), mapping: PARTICLE_IMAGES },
    particleCount: range(5000, 200000, 5000),
    particleSize: range(0.5, 6, 0.1),
    particleOpacity: range(0, 1, 0.05),
    speed: range(0, 3, 0.05),
    noiseScale: range(0.1, 4, 0.05),
    noiseStrength: range(0, 3, 0.05),
    imageOpacity: range(0, 1, 0.05),
    backgroundColor: { control: { type: 'color' as const } },
  },
  render: function Render(args) {
    const reduced = usePrefersReducedMotion();
    return (
      <div className="mx-auto w-full max-w-[720px] px-6 py-12">
        <p className={LABEL}>Particle Image · move the pointer through it</p>
        <div className="mt-4 aspect-[4/3] w-full overflow-hidden border border-border/60" data-testid="particle-image">
          <ParticleImage {...args} paused={reduced || args.paused} width="100%" height="100%" />
        </div>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('particle-image')).toBeVisible();
  },
})`,...ht.input.parameters?.docs?.source},description:{story:`An image redrawn as flowing particles that take their colour from it. WebGL.`,...ht.input.parameters?.docs?.description}}},yt.input.parameters={...yt.input.parameters,docs:{...yt.input.parameters?.docs,source:{originalSource:`meta.story({
  args: depthArgs,
  argTypes: depthArgTypes,
  render: (args) => (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-16">
      <p className={LABEL}>Depth Card · hover a card</p>
      <ul className="mt-6 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.slice(0, 3).map((p) => (
          <li key={p.id}>
            <DepthCard
              {...args}
              title={p.name}
              description={\`\${p.kind} \${p.year}\`}
              image={p.image}
              imageAlt=""
              className={LIGHT_SCRIM}
            />
          </li>
        ))}
      </ul>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'EventPipe' })).toBeVisible();
  },
})`,...yt.input.parameters?.docs?.source},description:{story:`Three project cards that tilt toward the cursor; the second line appears on hover.`,...yt.input.parameters?.docs?.description}}},bt.input.parameters={...bt.input.parameters,docs:{...bt.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { ...depthArgs, width: 480, height: 360, maxRotation: 6, maxTranslation: 8 },
  argTypes: depthArgTypes,
  render: (args) => (
    <div className="mx-auto w-full max-w-[1040px] px-6 py-16">
      <p className={LABEL}>Project grid idea · depth cards</p>
      <ul className="mt-6 grid grid-cols-1 justify-items-center gap-x-4 gap-y-8 md:grid-cols-2">
        {FEATURED_PROJECTS.map((p) => (
          <li key={p.id}>
            <DepthCard
              {...args}
              title={p.name}
              description={\`\${p.kind} \${p.year}\`}
              image={p.image}
              imageAlt=""
              className={LIGHT_SCRIM}
            />
          </li>
        ))}
      </ul>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(FEATURED_PROJECTS.length);
  },
})`,...bt.input.parameters?.docs?.source},description:{story:`All five home page covers as depth cards, to compare with the flat grid on Scrolling Site / Home / Layouts.`,...bt.input.parameters?.docs?.description}}}})))()}St();export{yt as DepthCards,dt as HoverPreviewSentence,ht as ParticleImagePortrait,ut as PixelateHoverCover,bt as ProjectGridIdeas,pt as ReelGalleryCovers,xt as __namedExportsOrder};