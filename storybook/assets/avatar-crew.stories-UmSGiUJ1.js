import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{E as t,G as n,K as r,n as i,r as a}from"./iframe-BkyBu1WO.js";import{s as o,t as s}from"./landing-chcliKqd.js";import{n as c,t as l}from"./avatar-crew-DUURNxwj.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),c(),u=t(),r(),{expect:d,fn:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m=a.meta({title:`Landing Page/Avatar Crew`,component:l,parameters:{layout:`centered`},args:{lead:s,friends:[{type:`star`,color:`#21bd78`},{type:`blob`,color:`#ffc83d`},{type:`drop`,color:`#8b7bff`},{type:`cloud`,color:`#ff6b4a`}]},decorators:[e=>(0,u.jsx)(`div`,{className:`w-[min(92vw,720px)] bg-background py-16 font-sans text-foreground`,children:(0,u.jsx)(e,{})})]}),h=m.story({play:async({canvas:e,canvasElement:t})=>{let n=e.getByRole(`img`,{name:/four friends/});await d(n.querySelectorAll(`canvas`)).toHaveLength(5);let r=[...t.querySelectorAll(`[data-crew-friend]`)];await d(r).toHaveLength(4),await p(()=>d(n).toHaveAttribute(`data-out`),{timeout:2e3}),await p(()=>d(r.every(e=>getComputedStyle(e).opacity===`1`&&getComputedStyle(e).scale===`1`)).toBe(!0),{timeout:4e3});let i=e=>{let t=e.getBoundingClientRect();return t.left+t.width/2},a=n.querySelectorAll(`canvas`)[2];await p(()=>{d(r.filter(e=>i(e)<i(a))).toHaveLength(2),d(r.filter(e=>i(e)>i(a))).toHaveLength(2)},{timeout:3e3})}}),g=m.story({args:{friends:void 0},play:async({canvasElement:e})=>{await p(()=>d(e.querySelectorAll(`[data-crew-friend]`)).toHaveLength(4),{timeout:3e3}),await d(e.querySelectorAll(`canvas`)).toHaveLength(5)}}),_=m.story({args:{cheer:1,onCrew:f()},play:async({canvas:e,canvasElement:t,args:n})=>{let r=e.getByRole(`img`,{name:/four friends/});await d(n.onCrew).toHaveBeenCalledWith(n.friends),await p(()=>d(r).toHaveAttribute(`data-leaping`),{timeout:2e3});let i=[...t.querySelectorAll(`[data-crew-friend]`)];await d(i.every(e=>getComputedStyle(e).animationName===`leap`)).toBe(!0);let a=e=>parseFloat(getComputedStyle(e).animationDelay),o=r.querySelectorAll(`canvas`)[2].parentElement;await d(a(o)).toBeLessThan(a(i[1])),await d(a(i[1])).toBeLessThan(a(i[2])),await d(a(i[2])).toBeLessThan(a(i[0])),await d(a(i[0])).toBeLessThan(a(i[3])),await p(()=>d(r).not.toHaveAttribute(`data-leaping`),{timeout:5e3}),await d(i.every(e=>getComputedStyle(e).animationName===`none`)).toBe(!0)}}),v=[`Default`,`PickedAtRandom`,`Cheered`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas, canvasElement }) => {
    const crew = canvas.getByRole('img', { name: /four friends/ });
    await expect(crew.querySelectorAll('canvas')).toHaveLength(5);
    const friends = [...canvasElement.querySelectorAll<HTMLElement>('[data-crew-friend]')];
    await expect(friends).toHaveLength(4);
    // They come out from behind the lead, one after another, to full size.
    await waitFor(() => expect(crew).toHaveAttribute('data-out'), { timeout: 2000 });
    await waitFor(() => expect(friends.every((friend) => getComputedStyle(friend).opacity === '1' && getComputedStyle(friend).scale === '1')).toBe(true), { timeout: 4000 });
    // Two stand on each side of the lead.
    const middle = (el: Element) => {
      const box = el.getBoundingClientRect();
      return box.left + box.width / 2;
    };
    const lead = crew.querySelectorAll('canvas')[2];
    await waitFor(
      () => {
        expect(friends.filter((friend) => middle(friend) < middle(lead))).toHaveLength(2);
        expect(friends.filter((friend) => middle(friend) > middle(lead))).toHaveLength(2);
      },
      { timeout: 3000 },
    );
  },
})`,...h.input.parameters?.docs?.source},description:{story:`The lead and its four friends, once they have popped out. One picture, with one name, for a screen reader.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { friends: undefined },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-crew-friend]')).toHaveLength(4), { timeout: 3000 });
    await expect(canvasElement.querySelectorAll('canvas')).toHaveLength(5);
  },
})`,...g.input.parameters?.docs?.source},description:{story:`With no friends given, four are picked at random: a shape and a colour each, no two alike.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { cheer: 1, onCrew: fn() },
  play: async ({ canvas, canvasElement, args }) => {
    const crew = canvas.getByRole('img', { name: /four friends/ });
    await expect(args.onCrew).toHaveBeenCalledWith(args.friends);
    await waitFor(() => expect(crew).toHaveAttribute('data-leaping'), { timeout: 2000 });
    const friends = [...canvasElement.querySelectorAll<HTMLElement>('[data-crew-friend]')];
    await expect(friends.every((friend) => getComputedStyle(friend).animationName === 'leap')).toBe(true);
    // The lead leaves the ground first, the outermost last.
    const delay = (el: Element) => parseFloat(getComputedStyle(el).animationDelay);
    const lead = crew.querySelectorAll('canvas')[2].parentElement!;
    await expect(delay(lead)).toBeLessThan(delay(friends[1]));
    await expect(delay(friends[1])).toBeLessThan(delay(friends[2]));
    await expect(delay(friends[2])).toBeLessThan(delay(friends[0]));
    await expect(delay(friends[0])).toBeLessThan(delay(friends[3]));
    // And it is over: they stand where they stood.
    await waitFor(() => expect(crew).not.toHaveAttribute('data-leaping'), { timeout: 5000 });
    await expect(friends.every((friend) => getComputedStyle(friend).animationName === 'none')).toBe(true);
  },
})`,..._.input.parameters?.docs?.source},description:{story:`Cheered: all five jump, the lead first and then outwards, each going higher than its everyday hop,
and then they are back in their places. (On the About page the cheer comes from the word "team" in
the headline.) The crew also says who the four are, so their colours can be used elsewhere.`,..._.input.parameters?.docs?.description}}}})))()}y();export{_ as Cheered,h as Default,g as PickedAtRandom,v as __namedExportsOrder};