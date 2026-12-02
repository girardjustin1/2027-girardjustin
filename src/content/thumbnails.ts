import arena from '@/assets/backdrops/eventpipe-arena.jpg';
import navy from '@/assets/backdrops/eventpipe-navy.jpg';
import interior from '@/assets/backdrops/interior-bokeh.jpg';
import water from '@/assets/backdrops/meraki-water.jpg';
import pinkTeal from '@/assets/backdrops/nimbus-pink-teal.jpg';
import riso from '@/assets/backdrops/riso-red-blue.jpg';
import green from '@/assets/backdrops/tenfore-green.jpg';
import craneDuoDark from '@/assets/mockups/crane-duo-dark.jpg';
import craneInHand from '@/assets/mockups/crane-in-hand.jpg';
import cranePhone from '@/assets/mockups/crane-phone-cutout.png';
import epIpadHand from '@/assets/mockups/ep-ipad-hand.png';
import epIpadKeyboard from '@/assets/mockups/ep-ipad-keyboard.jpg';
import epMacbook from '@/assets/mockups/ep-macbook.png';
import epPhone from '@/assets/mockups/ep-phone.png';
import epPhonesDuo from '@/assets/mockups/ep-phones-duo.png';
import merakiMacbook from '@/assets/mockups/meraki-macbook.png';
import nimbusMacbook from '@/assets/mockups/nimbus-macbook.png';
import nimbusStudioDisplay from '@/assets/mockups/nimbus-studio-display.jpg';
import rollinDuo from '@/assets/mockups/rollin-duo.jpg';
import rollinFlat from '@/assets/mockups/rollin-flat.jpg';
import rollinRed from '@/assets/mockups/rollin-red.jpg';
import tenforeIpadHands from '@/assets/mockups/tenfore-ipad-hands.png';
import eventpipeCover from '@/assets/projects/eventpipe.jpg';
import merakiCover from '@/assets/projects/meraki.jpg';
import nimbusCover from '@/assets/projects/nimbus.jpg';
import rollinCover from '@/assets/projects/rollin-asia.jpg';
import tenforeCover from '@/assets/projects/tenfore-golf.jpg';
import type { CsComposite } from '@/components/case-study/composite-figure';

/**
 * Home page thumbnail ideas, three to five per project.
 * Backdrops: Higgsfield (no UI, no text). Devices: ls.graphics renders of the real screens.
 * "Current" is the cover the home page uses today. `pick` marks the suggested one.
 */
export type ThumbnailOption = {
  /** File-safe id, also the name of the baked cover in src/assets/projects/v2/. */
  id: string;
  label: string;
  composite: CsComposite;
  pick?: boolean;
};

export type ThumbnailSet = { project: string; name: string; options: ThumbnailOption[] };

const A = '4 / 3';
const scene = (src: string): CsComposite => ({ backdrop: src, aspect: A });

export const THUMBNAIL_SETS: ThumbnailSet[] = [
  {
    project: 'nimbus',
    name: 'Nimbus',
    options: [
      {
        id: 'nimbus-laptop-gradient',
        label: 'Laptop on a soft gradient',
        pick: true,
        composite: {
          backdrop: pinkTeal,
          aspect: A,
          layers: [{ src: nimbusMacbook, alt: 'Nimbus Deal Activation setup on a laptop', width: 0.7, x: 0.5, y: 0.13 }],
        },
      },
      { id: 'nimbus-studio-display', label: 'Studio Display, low angle', composite: scene(nimbusStudioDisplay) },
      { id: 'nimbus-current', label: 'Current cover', composite: scene(nimbusCover) },
    ],
  },
  {
    project: 'tenfore-golf',
    name: 'TenFore Golf',
    options: [
      {
        id: 'tenfore-tablet-hands',
        label: 'Point of sale held in two hands',
        pick: true,
        composite: {
          backdrop: green,
          aspect: A,
          layers: [{ src: tenforeIpadHands, alt: 'Birdie point of sale on a tablet held in two hands', width: 0.86, x: 0.5, y: 0.2 }],
        },
      },
      {
        id: 'tenfore-phone-bleed',
        label: 'Phone running off the edge',
        composite: {
          backdrop: green,
          aspect: A,
          layers: [{ src: cranePhone, alt: 'Crane booking screen on a phone', width: 0.4, x: 0.5, y: 0.12 }],
        },
      },
      { id: 'tenfore-dark-duo', label: 'Dark phone pair', composite: scene(craneDuoDark) },
      { id: 'tenfore-in-hand', label: 'Phone in hand', composite: scene(craneInHand) },
      { id: 'tenfore-current', label: 'Current cover', composite: scene(tenforeCover) },
    ],
  },
  {
    project: 'eventpipe',
    name: 'EventPipe',
    options: [
      {
        id: 'eventpipe-laptop-phone',
        label: 'Laptop and phone on navy',
        pick: true,
        composite: {
          backdrop: navy,
          aspect: A,
          layers: [
            { src: epMacbook, alt: 'Design Requests overview on a laptop', width: 0.7, x: 0.42, y: 0.16 },
            { src: epPhone, alt: 'Presto hotel details on a phone', width: 0.19, x: 0.84, y: 0.22, rotate: 5 },
          ],
        },
      },
      {
        id: 'eventpipe-phones-arena',
        label: 'Phone pair in an arena',
        composite: {
          backdrop: arena,
          aspect: A,
          scrim: 0.15,
          layers: [{ src: epPhonesDuo, alt: 'Presto mobile landing and hotel details on two phones', width: 0.46, x: 0.5, y: 0.08 }],
        },
      },
      {
        id: 'eventpipe-tablet-interior',
        label: 'Tablet in hand, blurred interior',
        composite: {
          backdrop: interior,
          aspect: A,
          layers: [{ src: epIpadHand, alt: 'Presto Labs overview on a tablet in hand', width: 0.64, x: 0.52, y: 0.08 }],
        },
      },
      {
        id: 'eventpipe-tablet-texture',
        label: 'Cropped tablet on grain',
        composite: {
          backdrop: riso,
          aspect: A,
          layers: [{ src: epIpadHand, alt: 'Presto Labs overview on a tablet in hand', width: 0.86, x: 0.5, y: 0.06 }],
        },
      },
      { id: 'eventpipe-tablet-keyboard', label: 'Tablet with keyboard on white', composite: scene(epIpadKeyboard) },
      { id: 'eventpipe-current', label: 'Current cover', composite: scene(eventpipeCover) },
    ],
  },
  {
    project: 'meraki',
    name: 'Meraki Spa',
    options: [
      {
        id: 'meraki-laptop-water',
        label: 'Laptop over pool water',
        pick: true,
        composite: {
          backdrop: water,
          aspect: A,
          layers: [{ src: merakiMacbook, alt: 'Meraki growth plan on a laptop', width: 0.7, x: 0.5, y: 0.13 }],
        },
      },
      { id: 'meraki-current', label: 'Current cover', composite: scene(merakiCover) },
    ],
  },
  {
    project: 'rollin-asia',
    name: "Rollin' Asia",
    options: [
      { id: 'rollin-duo', label: 'Phone pair on cream', pick: true, composite: scene(rollinDuo) },
      { id: 'rollin-red', label: 'Low angle on red', composite: scene(rollinRed) },
      { id: 'rollin-flat', label: 'Lying flat', composite: scene(rollinFlat) },
      { id: 'rollin-current', label: 'Current cover', composite: scene(rollinCover) },
    ],
  },
];

export const THUMBNAIL_PICKS: ThumbnailOption[] = THUMBNAIL_SETS.map((s) => s.options.find((o) => o.pick) ?? s.options[0]);
