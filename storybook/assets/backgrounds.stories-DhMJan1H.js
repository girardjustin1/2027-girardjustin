import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-DVOkPUwT.js";import{C as o,S as s,_ as c,a as l,b as u,d,f,g as p,h as m,i as h,l as g,m as _,n as v,o as y,p as b,r as x,t as S,u as C,v as w,x as T,y as E}from"./backgrounds-Z1dHt3Dw.js";function D({label:e,children:t}){return(0,O.jsxs)(`div`,{className:`relative h-[600px] w-full overflow-hidden bg-background`,"data-testid":`lab-panel`,children:[(0,O.jsx)(`div`,{"aria-hidden":!0,className:`absolute inset-0`,children:t}),(0,O.jsxs)(`div`,{className:`pointer-events-none relative mx-auto flex h-full max-w-[1040px] flex-col justify-center px-6`,children:[(0,O.jsx)(`p`,{className:`font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase`,children:e}),(0,O.jsx)(`p`,{className:`mt-4 max-w-[18ch] font-heading text-4xl leading-[1.12] tracking-tight text-foreground/90 sm:text-6xl`,children:`I design products and build the design systems behind them.`})]})]})}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{n(),i(),o(),O=t(),r(),{expect:k}=__STORYBOOK_MODULE_TEST__,A=a.meta({title:`Effects Lab/Backgrounds`,parameters:{layout:`fullscreen`}}),j=(e,t,n)=>({control:{type:`range`,min:e,max:t,step:n}}),M={control:{type:`color`}},N=e=>({control:{type:`select`},options:e}),P=async({canvas:e})=>{await k(e.getByTestId(`lab-panel`)).toBeVisible()},F=A.story({args:h,argTypes:{speed:j(0,2,.05),density:j(.3,2,.05),particleSize:j(.5,3,.05),waveHeight:j(0,3,.05),choppiness:j(0,1,.05),wavelength:j(.5,3,.05),windAngle:j(-90,90,1),horizon:j(0,1,.01),fog:j(0,1,.05),glow:j(0,1,.05),foam:j(0,2,.05),backgroundColor:M},render:e=>(0,O.jsx)(D,{label:`Contour Tide`,children:(0,O.jsx)(b,{...e})}),play:P}),I=A.story({args:y,argTypes:{pattern:N([`noise`,`wave`,`rings`,`spiral`]),shape:N([`circle`,`ring`,`square`,`diamond`]),spacing:j(8,48,1),size:j(1,10,.5),jump:j(0,8,.5),speed:j(-1,1,.02),frequency:j(.01,.3,.01),turbulence:j(0,2,.05),tilt:j(0,80,1),perspective:j(.5,3,.05),centerY:j(-1,1,.05),opacity:j(0,1,.05),fade:j(0,1,.05),backgroundColor:M},render:e=>(0,O.jsx)(D,{label:`Dotted Waves`,children:(0,O.jsx)(m,{...e})}),play:P}),L=A.story({args:u,argTypes:{color:M,hotColor:M,backgroundColor:M,direction:N([`down`,`up`]),columnWidth:j(1,16,1),speed:j(0,2,.02),trail:j(1,16,.5),scatter:j(0,6,.1),waveAmplitude:j(0,2,.05),ambient:j(0,.5,.01),brightness:j(0,2,.05),opacity:j(0,1,.05)},render:e=>(0,O.jsx)(D,{label:`Pixel Rain`,children:(0,O.jsx)(c,{...e})}),play:P}),R=A.story({args:T,argTypes:{color:M,farColor:M,backgroundColor:M,count:j(10,300,5),speed:j(0,3,.05),minSize:j(.002,.06,.002),maxSize:j(.005,.15,.005),sway:j(0,.3,.01),depth:j(0,1,.05),glow:j(0,2,.05),gain:j(0,2,.05),opacity:j(0,1,.05)},render:e=>(0,O.jsx)(D,{label:`Rising Particles`,children:(0,O.jsx)(w,{...e})}),play:P}),z=A.story({args:s,argTypes:{color:M,accentColor:M,backgroundColor:M,speed:j(0,3,.05),spacing:j(.02,.12,.002),dotSize:j(0,.1,.002),dotGain:j(0,.3,.005),ambient:j(0,1,.02),intensity:j(0,1.5,.05),glow:j(0,.2,.005),opacity:j(0,1,.05)},render:e=>(0,O.jsx)(D,{label:`Thinking Dots`,children:(0,O.jsx)(E,{...e})}),play:P}),B=A.story({args:v,argTypes:{colorFrom:M,colorTo:M,backgroundColor:M,density:j(4,60,1),coverage:j(0,1,.05),dotSize:j(.2,3,.05),twinkle:j(0,1,.05),twinkleSpeed:j(0,3,.05),driftSpeed:j(0,.1,.002),driftAngle:j(0,360,5),brightness:j(0,2,.05),opacity:j(0,1,.05)},render:e=>(0,O.jsx)(D,{label:`Blinking Dots`,children:(0,O.jsx)(d,{...e})}),play:P}),V=A.story({args:x,argTypes:{backgroundColor:M,shape:N([`rect`,`square`,`dot`,`diamond`]),cellSize:j(4,20,1),coverage:j(0,1,.02),brightness:j(0,2,.05),twinkle:j(0,2,.05),signals:j(0,2,.05),points:j(0,48,1),labels:j(0,12,1),rays:j(0,1,.05),grid:j(0,1,.05),glow:j(0,2,.05),speed:j(0,2,.05)},render:e=>(0,O.jsx)(D,{label:`Circuit Flash`,children:(0,O.jsx)(f,{...e})}),play:P}),H=A.story({args:l,argTypes:{backgroundColor:M,plant:N([`ficus`,`olive`,`palm`,`fern`]),placement:N([`top-right`,`top-left`,`right`,`left`,`bottom-right`,`bottom-left`]),scale:j(.4,2,.05),density:j(.3,2,.05),softness:j(0,2,.05),shadowStrength:j(0,1.5,.05),wind:j(0,1.5,.05),windSpeed:j(0,2,.05),clouds:j(0,1,.05),grain:j(0,1,.05)},render:e=>(0,O.jsx)(D,{label:`Dappled Light`,children:(0,O.jsx)(_,{...e})}),play:P}),U=A.story({args:g,argTypes:{color:M,columnCount:j(8,160,1),speed:j(0,1.5,.02),stretch:j(.05,1,.01),trailLength:j(5,120,1),intensity:j(0,2,.05),thickness:j(.05,1,.01),rotation:j(0,360,5),quality:N([`low`,`medium`,`high`])},render:e=>(0,O.jsx)(D,{label:`Light Droplets`,children:(0,O.jsx)(p,{...e})}),play:P}),W=A.story({args:S,argTypes:{color:M,midColor:M,deepColor:M,backgroundColor:M,speed:j(0,3,.05),sheets:j(1,9,1),amplitude:j(0,.4,.01),thickness:j(.01,.2,.005),tail:j(0,.6,.01),position:j(-.5,.5,.01),slant:j(-.5,.5,.01),rays:j(0,1,.05),gain:j(0,3,.05),opacity:j(0,1,.05)},render:e=>(0,O.jsx)(D,{label:`Aurora Beam`,children:(0,O.jsx)(C,{...e})}),play:P}),G=[`ContourTide`,`DottedWaves`,`PixelRain`,`RisingParticles`,`ThinkingDots`,`BlinkingDots`,`CircuitFlash`,`DappledLight`,`LightDroplets`,`AuroraBeam`],F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: CONTOUR_TIDE_LIGHT,
  argTypes: {
    speed: range(0, 2, 0.05),
    density: range(0.3, 2, 0.05),
    particleSize: range(0.5, 3, 0.05),
    waveHeight: range(0, 3, 0.05),
    choppiness: range(0, 1, 0.05),
    wavelength: range(0.5, 3, 0.05),
    windAngle: range(-90, 90, 1),
    horizon: range(0, 1, 0.01),
    fog: range(0, 1, 0.05),
    glow: range(0, 1, 0.05),
    foam: range(0, 2, 0.05),
    backgroundColor: color,
  },
  render: (args) => (
    <Panel label="Contour Tide">
      <LabContourTide {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: DOTTED_WAVES_LIGHT,
  argTypes: {
    pattern: select(['noise', 'wave', 'rings', 'spiral']),
    shape: select(['circle', 'ring', 'square', 'diamond']),
    spacing: range(8, 48, 1),
    size: range(1, 10, 0.5),
    jump: range(0, 8, 0.5),
    speed: range(-1, 1, 0.02),
    frequency: range(0.01, 0.3, 0.01),
    turbulence: range(0, 2, 0.05),
    tilt: range(0, 80, 1),
    perspective: range(0.5, 3, 0.05),
    centerY: range(-1, 1, 0.05),
    opacity: range(0, 1, 0.05),
    fade: range(0, 1, 0.05),
    backgroundColor: color,
  },
  render: (args) => (
    <Panel label="Dotted Waves">
      <LabDottedWaves {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: PIXEL_RAIN_LIGHT,
  argTypes: {
    color,
    hotColor: color,
    backgroundColor: color,
    direction: select(['down', 'up']),
    columnWidth: range(1, 16, 1),
    speed: range(0, 2, 0.02),
    trail: range(1, 16, 0.5),
    scatter: range(0, 6, 0.1),
    waveAmplitude: range(0, 2, 0.05),
    ambient: range(0, 0.5, 0.01),
    brightness: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Pixel Rain">
      <LabPixelRain {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  args: RISING_PARTICLES_LIGHT,
  argTypes: {
    color,
    farColor: color,
    backgroundColor: color,
    count: range(10, 300, 5),
    speed: range(0, 3, 0.05),
    minSize: range(0.002, 0.06, 0.002),
    maxSize: range(0.005, 0.15, 0.005),
    sway: range(0, 0.3, 0.01),
    depth: range(0, 1, 0.05),
    glow: range(0, 2, 0.05),
    gain: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Rising Particles">
      <LabRisingParticles {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: THINKING_DOTS_LIGHT,
  argTypes: {
    color,
    accentColor: color,
    backgroundColor: color,
    speed: range(0, 3, 0.05),
    spacing: range(0.02, 0.12, 0.002),
    dotSize: range(0, 0.1, 0.002),
    dotGain: range(0, 0.3, 0.005),
    ambient: range(0, 1, 0.02),
    intensity: range(0, 1.5, 0.05),
    glow: range(0, 0.2, 0.005),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Thinking Dots">
      <LabThinkingDots {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: BLINKING_DOTS_LIGHT,
  argTypes: {
    colorFrom: color,
    colorTo: color,
    backgroundColor: color,
    density: range(4, 60, 1),
    coverage: range(0, 1, 0.05),
    dotSize: range(0.2, 3, 0.05),
    twinkle: range(0, 1, 0.05),
    twinkleSpeed: range(0, 3, 0.05),
    driftSpeed: range(0, 0.1, 0.002),
    driftAngle: range(0, 360, 5),
    brightness: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Blinking Dots">
      <LabBlinkingDots {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: CIRCUIT_FLASH_LIGHT,
  argTypes: {
    backgroundColor: color,
    shape: select(['rect', 'square', 'dot', 'diamond']),
    cellSize: range(4, 20, 1),
    coverage: range(0, 1, 0.02),
    brightness: range(0, 2, 0.05),
    twinkle: range(0, 2, 0.05),
    signals: range(0, 2, 0.05),
    points: range(0, 48, 1),
    labels: range(0, 12, 1),
    rays: range(0, 1, 0.05),
    grid: range(0, 1, 0.05),
    glow: range(0, 2, 0.05),
    speed: range(0, 2, 0.05),
  },
  render: (args) => (
    <Panel label="Circuit Flash">
      <LabCircuitFlash {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: DAPPLED_LIGHT_LIGHT,
  argTypes: {
    backgroundColor: color,
    plant: select(['ficus', 'olive', 'palm', 'fern']),
    placement: select(['top-right', 'top-left', 'right', 'left', 'bottom-right', 'bottom-left']),
    scale: range(0.4, 2, 0.05),
    density: range(0.3, 2, 0.05),
    softness: range(0, 2, 0.05),
    shadowStrength: range(0, 1.5, 0.05),
    wind: range(0, 1.5, 0.05),
    windSpeed: range(0, 2, 0.05),
    clouds: range(0, 1, 0.05),
    grain: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Dappled Light">
      <LabDappledLight {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  args: LIGHT_DROPLETS_LIGHT,
  argTypes: {
    color,
    columnCount: range(8, 160, 1),
    speed: range(0, 1.5, 0.02),
    stretch: range(0.05, 1, 0.01),
    trailLength: range(5, 120, 1),
    intensity: range(0, 2, 0.05),
    thickness: range(0.05, 1, 0.01),
    rotation: range(0, 360, 5),
    quality: select(['low', 'medium', 'high']),
  },
  render: (args) => (
    <Panel label="Light Droplets">
      <LabLightDroplets {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...U.input.parameters?.docs?.source}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  args: AURORA_BEAM_LIGHT,
  argTypes: {
    color,
    midColor: color,
    deepColor: color,
    backgroundColor: color,
    speed: range(0, 3, 0.05),
    sheets: range(1, 9, 1),
    amplitude: range(0, 0.4, 0.01),
    thickness: range(0.01, 0.2, 0.005),
    tail: range(0, 0.6, 0.01),
    position: range(-0.5, 0.5, 0.01),
    slant: range(-0.5, 0.5, 0.01),
    rays: range(0, 1, 0.05),
    gain: range(0, 3, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Aurora Beam">
      <LabAuroraBeam {...args} />
    </Panel>
  ),
  play: panelIsVisible,
})`,...W.input.parameters?.docs?.source}}}})))()}K();export{W as AuroraBeam,B as BlinkingDots,V as CircuitFlash,F as ContourTide,H as DappledLight,I as DottedWaves,U as LightDroplets,L as PixelRain,R as RisingParticles,z as ThinkingDots,G as __namedExportsOrder};